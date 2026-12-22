"""Data release: 0.25 deg Float32 Cloud Optimized GeoTIFFs, the fine near-side COGs, Int16 grids, sites.csv, docs,
checksums and one zip (the fine COGs stay outside the zip for their size)."""
import csv
import hashlib
import json
import shutil
import zipfile
from string import Template
from pathlib import Path
from osgeo import gdal
from . import he3_model
from .catalog import HE3, LAYERS
from .config import COG, DATA, GRIDS, WORK
from .sources import SOURCES

gdal.UseExceptions()
PUBLIC = ["he3", "he3_low", "he3_high", "he3_alt_a", "he3_quality", "tio2", "feo", "omat", "elevation", "slope",
          "temp_max", "temp_min", "illumination", "psr", "rocks", "workable10", "workable5", "slope_median",
          "regolith", "regolith_nearest"]
# The 400 m near-side He-3 (he3_fine.py), served as its own COGs in fine/ and kept out of the zip.
FINE = {"he3_fine": ("Helium-3 central, near-side detail (about 400 m)", "ppb"),
        "he3_fine_low": ("Helium-3 low end of the range, near-side detail", "ppb"),
        "he3_fine_high": ("Helium-3 high end of the range, near-side detail", "ppb"),
        "he3_fine_quality": ("TiO2 source code, near-side detail (0 = WAC, 1 = Lunar Prospector)", "code")}
DOCS = Path(__file__).parent / "release_docs"
CRS = "IAU_2015:30100"
# Release id and date of this package. A documentation-only release keeps the model id (he3_model.VERSION),
# the folder lha-<model> and byte-identical GeoTIFFs and grids; only README, CHANGELOG, CITATION.cff and sums change.
RELEASE = "LHA-1.2"
CFF_VERSION = "1.2.1"
DATE = "2026-12-20"
MODEL_DATE = he3_model.DATE
LICENCE = {"wac": "NASA PDS, public domain", "lola": "NASA PDS, public domain",
           "tio2": "NASA PDS, public domain", "lp": "NASA PDS, public domain",
           "illum": "NASA PDS (LOLA extras), public domain",
           "diviner": "derived from NASA PDS data by the Diviner team, free use with credit",
           "mi": "JAXA SELENE data: free use incl. commercial with credit (c) JAXA/SELENE; "
                 "derived maps distributed by USGS Astrogeology",
           "rocks": "NASA PDS, public domain", "lola128": "NASA PDS, public domain",
           "regolith": "derived from the Rajsic et al. (2026) tables, GPL-3.0; cite the paper",
           HE3: "CC BY 4.0 (this release)"}
COG_OPTS = ["COMPRESS=DEFLATE", "PREDICTOR=YES", "BLOCKSIZE=256", "OVERVIEWS=AUTO", "BIGTIFF=IF_SAFER"]


def cog(src, out, name, title, units, note, licence):
    """Float32 Cloud Optimized GeoTIFF on the Moon sphere, with title, units and licence in its tags."""
    vrt = f"/vsimem/{name}.vrt"
    ds = gdal.Translate(vrt, str(src), format="VRT", outputSRS=CRS, outputType=gdal.GDT_Float32)
    source = gdal.Open(str(src))
    code = source.GetRasterBand(1).GetNoDataValue()
    if code is not None and code == code:   # a Byte source with a no-data code (he3_fine_quality, 255): code to NaN
        gt, size = ds.GetGeoTransform(), (ds.RasterXSize, ds.RasterYSize)
        ds = gdal.Warp("", ds, format="MEM", srcNodata=code, dstNodata=float("nan"), width=size[0], height=size[1],
                       outputBounds=(gt[0], gt[3] + size[1] * gt[5], gt[0] + size[0] * gt[1], gt[3]))
    band = ds.GetRasterBand(1)
    band.SetNoDataValue(float("nan"))
    band.SetDescription(title)
    band.SetUnitType(units)
    band.SetMetadata({"units": units, "layer": name, "note": note})
    ds.SetMetadata({"TIFFTAG_SOFTWARE": f"Helunar pipeline {he3_model.VERSION}", "model": he3_model.VERSION,
                    "licence": licence})
    gdal.Translate(str(out), ds, format="COG", creationOptions=COG_OPTS)
    ds = None
    gdal.Unlink(vrt)


def geotiff(name, out):
    meta = LAYERS[name]
    cog(WORK / f"{name}_grid.tif", out, name, meta["title"], meta["units"], meta.get("note") or "",
        LICENCE[meta["source"]])


def sites_csv(manifest, out):
    """One row per measured site: published values with sources, the map at the point and its own 0.25 deg cell,
    the nested leave-one-out prediction and the result, counted as on the site (Chang'e-5 once, not scored)."""
    he3 = manifest["layers"]["he3"]
    loo = {r["site"].split(" (")[0]: r for r in he3["validationLoo"][f"{he3_model.VERSION} / 11 tests"]["rows"]}
    slyuta = "Slyuta, Abdrakhimov and Galimov (2007) LPSC XXXVIII abstract 2175 (most representative value)"
    cols = ["site", "lat", "lon", "role", "measured_ppb", "measured_source", "measured_2_ppb", "measured_2_source",
            "tio2_map_wt_pct", "map_point_central_ppb", "map_point_low_ppb", "map_point_high_ppb", "map_alt_a_ppb",
            "map_cell_he3_ppb", "loo_central_ppb", "loo_low_ppb", "loo_high_ppb", "result"]
    with open(out, "w", newline="") as fh:
        w = csv.writer(fh)
        w.writerow(cols)
        for v in he3["validation"]:
            r = loo.get(v["name"])
            two = v.get("measuredHigh") not in (None, v["measured"])
            result = "not scored (two published values disagree)" if two else (
                "inside" if r and r["inside"] else "outside") + (" (leave-one-out)" if not v["independent"] else "")
            pick = (lambda k: r[k]) if r and not v["independent"] else (lambda k: v["modelled" if k == "central" else k])
            w.writerow([v["name"], v["lat"], v["lon"], "independent check" if v["independent"] else "calibration",
                        v["measured"], v.get("source") or slyuta, v["measuredHigh"] if two else "",
                        v.get("measuredHighSource", "") if two else "", v["tio2Map"], v["modelled"], v["low"], v["high"],
                        v["altA"], f"{cell(out.parent / 'he3.tif', v['lat'], v['lon']):.2f}",
                        pick("central"), pick("low"), pick("high"), result])


def fmt_fit(f):
    return f"R2 {f['r2']}, RMSE {f['rmse']} ppb" + (f", leave-one-out RMSE {f['looRmse']} ppb" if "looRmse" in f else "")


def cell(tif, lat, lon):
    """Value of the single 0.25 deg cell containing a point."""
    ds = gdal.Open(str(tif))
    a = ds.GetRasterBand(1).ReadAsArray()
    return float(a[int((90 - lat) / 0.25), int((lon + 180) / 0.25)])


def sources_table(public, model):
    used = {}
    for name in public:
        used.setdefault(LAYERS[name]["source"], []).append(name)
    rows = []
    for key, names in used.items():
        s = SOURCES.get(key, {"title": model["central"], "credit": model["credit"], "citation": "this release"})
        rows.append(f"| {', '.join(names)} | {s['title']} | {s['credit']}; {s.get('citation', '')} | {LICENCE[key]} |")
    return rows


def files_table(public, fine):
    rows = [f"| `{n}.tif` | {LAYERS[n]['title']} ({LAYERS[n]['units']}) |" for n in public]
    return rows + [f"| `fine/{n}.tif` | {title} ({units}); not in the zip |" for n, (title, units) in fine.items()]


def docs(manifest, out):
    he3 = manifest["layers"]["he3"]
    model, fit = manifest["he3Model"], he3["fit"]
    sources = sources_table(PUBLIC, model)
    lp = SOURCES["lp"]
    sources.append(f"| (He-3 TiO2 input below the WAC detection limit) | {lp['title']} | {lp['credit']}; "
                   f"{lp['citation']} | {LICENCE['lp']} |")
    files = files_table(PUBLIC, FINE)
    inv = he3["inventory"]
    t, sens = inv["tonnesTop3m"], inv["interceptSensitivity"]
    sites = {v["name"]: v for v in he3["validation"] if v["independent"]}
    sites_all = {v["name"]: v for v in he3["validation"]}
    ce5, ce6 = sites["Chang'e-5"], sites["Chang'e-6"]
    cf = lambda v: (f"{v['counterfactual']['modelled']} ppb ({v['counterfactual']['ratio']}x, "
                    f"{round(100 * v['counterfactual']['shareOfMissFromTio2'])}% of the miss)")
    loo = he3["validationLoo"]
    ev, ev11 = loo["LHA-1.2 / 11 tests"], loo["LHA-1.1 / 11 tests"]
    ev12, ev12_11 = loo["LHA-1.2 / 12 tests"], loo["LHA-1.1 / 12 tests"]
    fl = inv["floor"]
    cal_in = sum(v["inside"] for v in he3["validation"] if not v["independent"])
    values = dict(
        version=he3_model.VERSION, release=RELEASE, cff_version=CFF_VERSION, date=DATE, model_date=MODEL_DATE,
        files="\n".join(files), sources="\n".join(sources),
        central=model["central"].split(": ", 1)[1], alt_a=model["alternatives"]["A_fluence"],
        alt_c=model["alternatives"]["C_ding2023"], widen=he3["rangeWidenPpb"],
        fit_a=fmt_fit(fit["A"]), fit_b=fmt_fit(fit["B"]), fit_c=fmt_fit(fit["C_ding2023"]),
        tonnes=f"{t['central']:,}", tonnes_low=f"{t['low']:,}", tonnes_high=f"{t['high']:,}",
        tonnes_alt_a=f"{inv['altATonnesTop3m']:,}",
        floor=fl["floorPpb"], floor_alt=fl["alternative"]["floorPpb"], low_alt=f"{fl['alternative']['lowTonnesTop3m']:,}",
        low_nofloor=f"{fl['lowWithoutFloorTonnes']:,}", floor_share=f"{100 * fl['floorShareOfLow']:.0f}%",
        floor_area=f"{100 * fl['lowAreaAtFloorShare']:.0f}%",
        share_highland=f"{100 * inv['shareHighland']:.0f}%",
        sens_low=f"{sens['tonnesTop3m'][0]:,}", sens_high=f"{sens['tonnesTop3m'][1]:,}",
        a_lo=sens["interceptLooRange"][0], a_hi=sens["interceptLooRange"][1],
        cal_in=f"{cal_in} of 9", loo_cal=ev["coverageCalibrationLoo"].replace("/", " of "),
        loo_ind=ev["coverageIndependent"].replace("/", " of "), loo_all=ev["coverage"].replace("/", " of "),
        score=f"{ev['meanIntervalScore']:.2f}", score11=f"{ev11['meanIntervalScore']:.2f}",
        score12=f"{ev12['meanIntervalScore']:.2f}", score12_11=f"{ev12_11['meanIntervalScore']:.2f}",
        ind12=ev12["coverageIndependent"].replace("/", " of "),
        ce5_low=ce5["measuredLow"], ce5_high=ce5["measuredHigh"], ce5_map=round(ce5["modelled"], 1),
        ce6=ce6["measured"], ce6_map=round(ce6["modelled"], 1), ce6_ratio=round(ce6["modelled"] / ce6["measured"], 1),
        ce6_low=ce6["low"], ce6_high=ce6["high"],
        a11_map=sites_all["Apollo 11"]["modelled"], a11_high=sites_all["Apollo 11"]["high"],
        a11_cell=f"{cell(out / 'he3.tif', 0.674, 23.473):.2f}",
        ce5_cf=cf(ce5), ce6_cf=cf(ce6), tailf=f"{he3_model.F_TAIL:.3f}", shield=f"{he3_model.SHIELD:.2f}",
        nearside=f"{float(he3_model.fluence(0, 0)):.2f}", maxlat=he3_model.UNCONSTRAINED_ABOVE_LAT,
        medians=", ".join(f"{k} {v} ppb" for k, v in inv["medianPpb"].items()))
    for doc in ("README.md", "CHANGELOG.md", "CITATION.cff"):
        (out / doc).write_text(Template((DOCS / doc).read_text()).substitute(values))


def run():
    manifest = json.loads((GRIDS / "manifest.json").read_text())
    if manifest.get("model") != he3_model.VERSION:
        raise SystemExit(f"live model is {manifest.get('model')}, this release code builds {he3_model.VERSION}; "
                         "an earlier release is never rebuilt from newer grids (see pipeline/promote_lha13.py)")
    out = DATA / "release" / f"lha-{he3_model.VERSION.split('-')[1].lower()}"
    # Only this release's own folder is ever replaced; earlier releases (lha-1.1, ...) stay byte-identical.
    assert out.parent == DATA / "release" and out.name == f"lha-{RELEASE.split('-')[1].lower()}", out
    files_into(out, PUBLIC, FINE, "Same model as he3, on WAC TiO2 at about 400 m; 60 S to 60 N, 90 W to 90 E; the "
                                  "uncertainty is not smaller than at 0.25 deg")
    sites_csv(manifest, out / "sites.csv")
    docs(manifest, out)
    finish(out)


def files_into(out, public, fine, fine_note):
    """(Re)create a release folder with the 0.25 deg COGs, Int16 grids, fine COGs and the manifest."""
    if out.exists():
        shutil.rmtree(out)
    (out / "grids").mkdir(parents=True)
    for name in public:
        geotiff(name, out / f"{name}.tif")
        shutil.copy2(GRIDS / f"{name}.i16", out / "grids")
    (out / "fine").mkdir()
    for name, (title, units) in fine.items():
        cog(COG / f"{name}.tif", out / "fine" / f"{name}.tif", name, title, units, fine_note, LICENCE[HE3])
    shutil.copy2(GRIDS / "manifest.json", out / "grids")


def finish(out):
    """SHA256SUMS over every file, then one zip without the fine COGs."""
    files = sorted(p for p in out.rglob("*") if p.is_file())
    sums = [f"{sha256(p)}  {p.relative_to(out)}" for p in files]
    (out / "SHA256SUMS").write_text("\n".join(sums) + "\n")
    zpath = out / f"helunar-{out.name}.zip"
    with zipfile.ZipFile(zpath, "w", zipfile.ZIP_DEFLATED) as z:
        for p in sorted(p for p in out.rglob("*") if p.is_file() and p != zpath and p.parent.name != "fine"):
            z.write(p, f"{out.name}/{p.relative_to(out)}")
    print(f"{zpath} {sha256(zpath)}")


def sha256(p):
    h = hashlib.sha256()
    with open(p, "rb") as fh:
        for block in iter(lambda: fh.read(1 << 20), b""):
            h.update(block)
    return h.hexdigest()
