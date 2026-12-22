"""Dataset 1.3.2 of LHA-1.3: the cut (rule and totals in pipeline/cut_rule.py). It only leaves values out: no refit, no
new number. It starts from the published files of dataset 1.3.1, so anyone can repeat it.

    pipeline/.venv/bin/python -m pipeline.promote_lha13_cut check     what goes and the new totals, read-only (default)
    pipeline/.venv/bin/python -m pipeline.promote_lha13_cut layers    0.25 deg: COGs, grids, tiles z0-3, images, manifest
    pipeline/.venv/bin/python -m pipeline.promote_lha13_cut fine      400 m box: COGs, tiles z4-6, manifest
    pipeline/.venv/bin/python -m pipeline.promote_lha13_cut release   data/release/lha-1.3.2/ (earlier releases verified)
    pipeline/.venv/bin/python -m pipeline.promote_lha13_cut verify    every value that stays is the one of 1.3.1
"""
import json
import sys
from concurrent.futures import ThreadPoolExecutor
import numpy as np
from osgeo import gdal
from . import build, catalog, fine_check, he3_fine, he3_model, inventory, promote_lha13 as P, release
from .config import COG, GRID_NODATA, GRIDS, WORK
from .cut_rule import KEYS, LAT4, MAX_LAT, STEP_PPB, WIN_DEG, recounted, rule4
from .gdalutil import colorize, new_like, tiles
from .ramps import gdaldem_file

DATASET, CFF_VERSION, DATE, BEFORE = "lha-1.3.2", "1.3.2", "2026-12-22", "lha-1.3.1"
SRC, OUT = P.REL / BEFORE, P.REL / DATASET
VALUE = {k: WORK / f"{k}_lha132_4.tif" for k in P.LAYERS}
FINE_VALUE = {k: WORK / f"{k}_lha132_76.tif" for k in P.FINE}
FILL = (f"where the two maps do not both have data (MI orbit gaps) the R1 TiO2 ensemble with its own sigma, shifted by the "
        f"local MI step at the gap edges; left out where it reads more than {STEP_PPB:g} ppb of helium-3 above every MI "
        f"cell within {WIN_DEG} deg")
NOTES = {"he3": f"Central = 1.207 + 0.998 TiO2 (between-site relation), TiO2 = mean of the Kaguya MI maps. Values above 18 "
                f"ppb are extrapolation. No data above {MAX_LAT} deg latitude, where the MI maps end, nor in the filled gap "
                "cells of pipeline/cut_rule.py; see he3_quality",
         "he3_quality": "Code per cell: 0 = mean of the Kaguya MI TiO2 maps (both maps on at least half the cell), 1 = TiO2 "
                        "ensemble fill in the MI orbit gaps; no data where there is no He-3 value"}
QUALITY = {0: P.QUALITY[0], 1: "TiO2 from the R1 TiO2 ensemble in the MI orbit gaps, shifted by the local MI step at the gap "
                               "edges (pipeline/mi_fill.py)",
           "nodata": f"above {MAX_LAT} deg latitude, and filled gap cells that read more than {STEP_PPB:g} ppb above every MI "
                     f"cell within {WIN_DEG} deg (pipeline/cut_rule.py): no estimate"}


def ids():
    """In memory only: the shared build and release helpers read these names."""
    P.DATE, P.CFF_VERSION, P.DATASET, P.DOCS = DATE, CFF_VERSION, DATASET, release.DOCS / DATASET
    P.KEEP = (*[k for k in P.KEEP if k != BEFORE], BEFORE)
    for k, note in NOTES.items():
        P.LAYER_META[k] = {**P.LAYER_META[k], "note": note}
    P.set_live_ids()
    he3_model.UNCONSTRAINED_ABOVE_LAT = MAX_LAT
    for k in P.LAYERS:
        catalog.LAYERS[k]["mask_above_lat"] = MAX_LAT


def src4(k):
    return P.read(SRC / f"{k}.tif")


def before():
    """The manifest of dataset 1.3.1."""
    return json.loads((SRC / "grids" / "manifest.json").read_text())


def with_fill(text):
    """The TiO2 text of dataset 1.3.1 with the fill of this one."""
    return text.split("; elsewhere")[0].rstrip(", ") + "; " + FILL


def masks():
    he3, q = src4("he3"), src4("he3_quality")
    return (he3, q, *rule4(he3, q))


def record(he3, gone):
    """The candidate record with totals on the cells that stay."""
    t, sig = P.read(P.CAND / "tio2_input.tif"), P.read(P.CAND / "tio2_sigma.tif")
    assert np.array_equal(np.isfinite(t), np.isfinite(he3))
    return recounted(P.cand(), (t, np.where(gone, np.nan, t)), sig)


def previous_same_cells(keep):
    """LHA-1.2 on the cells that stay, from its own frozen release grids."""
    grid = lambda k: np.fromfile(P.REL / "lha-1.2" / "grids" / f"{k}.i16", "<i2").reshape(720, 1440)
    return {k: inventory.tonnes(np.where(keep & (grid(k) != GRID_NODATA), grid(k) * 0.01, np.nan), P.kg_per_ppb()) for k in KEYS}


def cut_meta(he3, q, polar, high, around):
    kg, below = P.kg_per_ppb(), np.abs(LAT4) <= MAX_LAT
    return {"dataset": CFF_VERSION, "maxLat": MAX_LAT, "stepPpb": STEP_PPB, "windowDeg": WIN_DEG,
            "polarCells": int(polar.sum()), "polarTonnes": inventory.tonnes(he3, kg, polar),
            "gapCells": int(high.sum()), "gapTonnes": inventory.tonnes(he3, kg, high),
            "filledCellsBefore": int((below & (q == 1)).sum()), "highestLeftOutPpb": round(float(he3[high].max()), 2),
            "highestAroundPpb": float(np.ceil(around[high].max() * 10) / 10),
            "centralTonnesBefore": before()["layers"]["he3"]["inventory"]["tonnesTop3m"]["central"]}


def check():
    he3, q, polar, high, around = masks()
    b = np.abs(LAT4) * np.ones(he3.shape)
    print("| latitude, N and S | filled cells | left out | highest left out | highest MI value |\n|---|---|---|---|---|")
    for lo, hi in ((0, 40), (40, 50), (50, 55), (55, 60), (60, 62.5), (62.5, 65)):
        s = (b >= lo) & (b < hi)
        top = f"{he3[s & high].max():.1f} ppb" if (s & high).any() else ""
        print(f"| {lo:g} to {hi:g} | {(s & (q == 1)).sum():,} | {(s & high).sum():,} | {top} | {he3[s & (q == 0)].max():.1f} ppb |")
    print(json.dumps(cut_meta(he3, q, polar, high, around)))
    r = record(he3, polar | high)
    keep = np.isfinite(he3) & ~polar & ~high
    print(json.dumps(r["tonnesTop3mBelow70"][P.INPUT]), json.dumps(previous_same_cells(keep)), sep="\n")


def layers():
    he3, q, polar, high, around = masks()
    gone = polar | high
    r = record(he3, gone)
    ids()
    live = json.loads(P.MANIFEST.read_text())
    ref, a = gdal.Open(str(P.CAND / "he3.tif")), {}
    for k in P.LAYERS:
        a[k] = np.where(gone, np.nan, src4(k))
        d = new_like(VALUE[k], ref)
        d.GetRasterBand(1).WriteArray(a[k].astype(np.float32))
        d = None
    for k in P.LAYERS:
        old, new = live["layers"][k], build.publish_base(k, {"value": VALUE[k], "display": None})
        live["layers"][k] = {**old, **new, "credit": old["credit"], "source": old["source"], "he3UnconstrainedAboveLat": MAX_LAT}
    h = live["layers"]["he3"]
    h["legend"]["overflowAbove"] = he3_model.OVERFLOW_ABOVE
    prev = r["tonnesTop3mBelow70"].pop("LHA-1.2")
    r["tonnesTop3mBelow70"]["LHA-1.2"] = previous_same_cells(np.isfinite(a["he3"]))
    h["inventory"] = {**P.inventory13(r, a), "previousScope": "LHA-1.2 on the same cells", "previousAsPublishedBelow70": prev}
    m = live["he3Model"]
    m.update({"tio2": with_fill(before()["he3Model"]["tio2"]), "quality": QUALITY, "unconstrainedAboveLat": MAX_LAT,
              "polarMask": f"every He-3 layer (central, low, high, alt, sigma, quality) is no data poleward of {MAX_LAT} deg",
              "cut": cut_meta(he3, q, polar, high, around)})
    live.update({"generated": DATE, "dataset": CFF_VERSION, "he3UnconstrainedAboveLat": MAX_LAT})
    P.MANIFEST.write_text(json.dumps(live, indent=2) + "\n")
    print(json.dumps(h["inventory"]["tonnesTop3m"]), json.dumps(m["cut"]))


def fine_values():
    """The 400 m rasters without the pixels the rule leaves out: filled pixels above the same 0.25 deg MI limit, and the
    filled pixels of every 0.25 deg cell that is left out."""
    _, _, _, high, around = masks()
    src = {k: gdal.Open(str(SRC / "fine" / f"{k}.tif")) for k in P.FINE}
    w, h, n = src["he3_fine"].RasterXSize, src["he3_fine"].RasterYSize, 760
    out = {k: new_like(FINE_VALUE[k], src["he3_fine"], nodata=255 if k == "he3_fine_quality" else float("nan")) for k in P.FINE}
    west, _, _, north = P.BOX
    col = (west + 180) * 4 + np.arange(w) // (P.PPD // 4)
    count, sums = {"filled": 0, "leftOut": 0, "highestLeftOutPpb": 0.0}, {k: [0.0, 0] for k in P.FINE if k != "he3_fine_quality"}
    for y0 in range(0, h, n):
        row = (90 - north) * 4 + np.arange(y0, min(y0 + n, h)) // (P.PPD // 4)
        a = {k: d.GetRasterBand(1).ReadAsArray(0, y0, w, len(row)) for k, d in src.items()}
        v, filled = a["he3_fine"], a["he3_fine_quality"] == 1
        gone = filled & (high[row][:, col] | ~(v <= around[row][:, col] + STEP_PPB))
        count["filled"] += int(filled.sum())
        count["leftOut"] += int(gone.sum())
        count["highestLeftOutPpb"] = max(count["highestLeftOutPpb"], round(float(v[gone].max()), 2) if gone.any() else 0.0)
        for k, x in a.items():
            x = np.where(gone, 255 if k == "he3_fine_quality" else np.nan, x).astype(np.float32)
            out[k].GetRasterBand(1).WriteArray(x, 0, y0)
            if k in sums:
                sums[k][0] += float(np.nansum(x, dtype=np.float64))
                sums[k][1] += int(np.isfinite(x).sum())
        print("fine rows", y0, int(gone.sum()), flush=True)
    return count, {k: round(s / c, 3) for k, (s, c) in sums.items()}


def agreement():
    """The 400 m map averaged back to 0.25 deg against the global map, as in the R1 review (share within 0.5 ppb)."""
    d = fine_check.block_mean(FINE_VALUE["he3_fine"], P.PPD // 4) - fine_check.grid("he3", P.BOX)
    d = d[np.isfinite(d)]
    return {"meanDiff": round(float(d.mean()), 3), "share|d|<0.5": round(float((np.abs(d) < 0.5).mean()), 4)}


def fine():
    ids()
    live = json.loads(P.MANIFEST.read_text())
    if live.get("dataset") != CFF_VERSION:
        raise SystemExit("run `layers` first (the fine check compares with the 0.25 deg grids)")
    count, mean = fine_values()
    meta = catalog.LAYERS["he3"]
    with ThreadPoolExecutor(3) as pool:
        cogs = [pool.submit(he3_fine.cog, k, FINE_VALUE[k]) for k in P.FINE]
        rgba = colorize(FINE_VALUE["he3_fine"], gdaldem_file("he3", meta["ramp"], meta["vmin"], meta["vmax"]), WORK / "he3_fine_rgba.tif")
        dest = tiles(rgba, "he3_fine", P.ZOOMS[1], zmin=P.ZOOMS[0])
        cogs = [c.result() for c in cogs]
    files, f = list(dest.rglob("*.webp")), live["he3_fine"]
    f["sizes"] = {"cogMB": he3_fine.mb(cogs), "tilesMB": he3_fine.mb(files), "tiles": len(files)}
    f["tiles"]["countByZoom"] = {z: len(list((dest / str(z)).rglob("*.webp"))) for z in range(P.ZOOMS[0], P.ZOOMS[1] + 1)}
    f["inputs"]["tio2"] = with_fill(before()["he3_fine"]["inputs"]["tio2"])
    f["quality"] = "he3_fine_quality: 0 = Kaguya MI mean, 1 = TiO2 ensemble in the MI orbit gaps, no data = left out"
    f["meanPpb"], f["cut"] = mean, count
    f["consistency"] = {**fine_check.compare({k: FINE_VALUE[k] for k in ("he3_fine", "he3_fine_low", "he3_fine_high")}, P.BOX, P.PPD),
                        "candidate": agreement(), "note": f["consistency"]["note"]}
    P.MANIFEST.write_text(json.dumps(live, indent=2) + "\n")
    print(json.dumps({"cut": count, "mean": mean, "sizes": f["sizes"], "check": f["consistency"]["candidate"]}))


def release_():
    ids()
    manifest = json.loads(P.MANIFEST.read_text())
    if manifest.get("dataset") != CFF_VERSION or "cut" not in manifest["he3_fine"]:
        raise SystemExit("run `layers` and `fine` first")
    kept = {k: P.tree_sums(P.REL / k) for k in P.KEEP}
    assert OUT.parent == P.REL and OUT.name == DATASET and OUT.name not in P.KEEP
    release.files_into(OUT, P.PUBLIC, P.FINE, f"Same model as he3 ({P.VERSION}), on the Kaguya MI TiO2 mean at about 400 m; 60 S "
                                             "to 60 N, 90 W to 90 E; the uncertainty is not smaller than at 0.25 deg")
    P.sites_csv13(manifest, OUT / "sites.csv")
    old = before()["layers"]["he3"]["inventory"]["tonnesTop3m"]
    c, g = manifest["he3Model"]["cut"], manifest["he3_fine"]["cut"]
    c = {**c, "filledKept": c["filledCellsBefore"] - c["gapCells"], "stepPpb": f"{c['stepPpb']:g}"}
    P.docs13(manifest, OUT, P.cand(), {**{f"old_{k}": f"{v:,}" for k, v in old.items()},
                                       **{f"cut_{k}": v if isinstance(v, str) else f"{v:,}" for k, v in c.items()},
                                       **{f"fine_{k}": f"{v:,}" for k, v in g.items()}})
    release.finish(OUT)
    assert kept == {k: P.tree_sums(P.REL / k) for k in P.KEEP}, "an earlier release changed"
    print("earlier releases unchanged:", {k: len(v) for k, v in kept.items()}, "files")


def same_or_empty(new, old, empty_code=None):
    """Values left out, after proving that every other pixel is equal and that nothing appeared. GeoTIFF rasters, by strips.
    empty_code: the number the old file holds where it has no value."""
    n, o, gone = gdal.Open(str(new)), gdal.Open(str(old)), 0
    assert (n.RasterXSize, n.RasterYSize, n.GetGeoTransform()) == (o.RasterXSize, o.RasterYSize, o.GetGeoTransform())
    for y in range(0, n.RasterYSize, 760):
        rows = min(760, n.RasterYSize - y)
        a, b = (d.GetRasterBand(1).ReadAsArray(0, y, d.RasterXSize, rows) for d in (n, o))
        b = b if empty_code is None else np.where(b == empty_code, np.nan, b)
        out = np.isnan(a) & ~np.isnan(b)
        assert np.array_equal(a[~out], b[~out], equal_nan=True), f"{new}: a value changed"
        gone += int(out.sum())
    return gone


def verify():
    """Release 1.3.2 against release 1.3.1."""
    he3, q, polar, high, _ = masks()
    for k in P.PUBLIC:
        new, old = OUT / f"{k}.tif", SRC / f"{k}.tif"
        if k in P.LAYERS:
            assert same_or_empty(new, old) == int((polar | high).sum()), k
            assert not np.isfinite(P.read(new)[polar | high]).any()
            g = [np.fromfile(p / "grids" / f"{k}.i16", "<i2").reshape(720, 1440) for p in (OUT, SRC)]
            assert np.array_equal(g[0], np.where(polar | high, GRID_NODATA, g[1])), f"{k}: grid"
        else:
            assert release.sha256(new) == release.sha256(old), f"{k}: file changed"
            assert release.sha256(OUT / "grids" / f"{k}.i16") == release.sha256(SRC / "grids" / f"{k}.i16"), f"{k}: grid changed"
    # Dataset 1.3.1 held the number 255 in the empty pixels of the 400 m quality file; release.cog writes them as no data.
    left = {k: same_or_empty(OUT / "fine" / f"{k}.tif", SRC / "fine" / f"{k}.tif", 255 if k == "he3_fine_quality" else None)
            for k in P.FINE}
    assert len(set(left.values())) == 1, left
    print("0.25 deg: cells left out", int((polar | high).sum()), "- of them measured by MI:", int((q[high] == 0).sum()))
    print("400 m: pixels left out", left["he3_fine"], "- every other value, layer and grid is identical to", BEFORE)


if __name__ == "__main__":
    {"check": check, "layers": layers, "fine": fine, "release": release_, "verify": verify}[sys.argv[1] if len(sys.argv) > 1 else "check"]()
