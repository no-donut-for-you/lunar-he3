"""Data release: 0.25 deg Float32 GeoTIFFs, Int16 grids, docs, checksums and one zip."""
import hashlib
import json
import shutil
import zipfile
from string import Template
from pathlib import Path
from osgeo import gdal
from . import he3_model
from .catalog import HE3, LAYERS
from .config import DATA, GRIDS, WORK
from .sources import SOURCES

gdal.UseExceptions()
PUBLIC = ["he3", "he3_low", "he3_high", "he3_alt_a", "he3_quality", "tio2", "feo", "omat", "elevation", "slope",
          "temp_max", "temp_min", "illumination", "psr"]
DOCS = Path(__file__).parent / "release_docs"
CRS = "IAU_2015:30100"
# Release id and date of this package. A documentation-only release keeps the model id (he3_model.VERSION),
# the folder lha-<model> and byte-identical GeoTIFFs and grids; only README, CHANGELOG, CITATION.cff and sums change.
RELEASE = "LHA-1.2"
CFF_VERSION = "1.2.0"
DATE = "2026-12-20"
MODEL_DATE = he3_model.DATE
LICENCE = {"wac": "NASA PDS, public domain", "lola": "NASA PDS, public domain",
           "tio2": "NASA PDS, public domain", "lp": "NASA PDS, public domain",
           "illum": "NASA PDS (LOLA extras), public domain",
           "diviner": "derived from NASA PDS data by the Diviner team, free use with credit",
           "mi": "JAXA SELENE data: free use incl. commercial with credit (c) JAXA/SELENE; "
                 "derived maps distributed by USGS Astrogeology",
           HE3: "CC BY 4.0 (this release)"}


def geotiff(name, out):
    meta = LAYERS[name]
    ds = gdal.Translate(str(out), str(WORK / f"{name}_grid.tif"), outputSRS=CRS, outputType=gdal.GDT_Float32,
                        creationOptions=["COMPRESS=DEFLATE", "PREDICTOR=3", "TILED=YES"])
    band = ds.GetRasterBand(1)
    band.SetNoDataValue(float("nan"))
    band.SetDescription(meta["title"])
    band.SetUnitType(meta["units"])
    band.SetMetadata({"units": meta["units"], "layer": name, "note": meta.get("note") or ""})
    ds.SetMetadata({"TIFFTAG_SOFTWARE": f"Helunar pipeline {he3_model.VERSION}",
                    "model": he3_model.VERSION, "licence": LICENCE[meta["source"]]})
    ds = None


def fmt_fit(f):
    return f"R2 {f['r2']}, RMSE {f['rmse']} ppb" + (f", leave-one-out RMSE {f['looRmse']} ppb" if "looRmse" in f else "")


def cell(tif, lat, lon):
    """Value of the single 0.25 deg cell containing a point."""
    ds = gdal.Open(str(tif))
    a = ds.GetRasterBand(1).ReadAsArray()
    return float(a[int((90 - lat) / 0.25), int((lon + 180) / 0.25)])


def docs(manifest, out):
    he3 = manifest["layers"]["he3"]
    model, fit = manifest["he3Model"], he3["fit"]
    used = {}
    for name in PUBLIC:
        used.setdefault(LAYERS[name]["source"], []).append(name)
    sources = []
    for key, names in used.items():
        s = SOURCES.get(key, {"title": model["central"], "credit": model["credit"], "citation": "this release"})
        sources.append(f"| {', '.join(names)} | {s['title']} | {s['credit']}; {s.get('citation', '')} | {LICENCE[key]} |")
    lp = SOURCES["lp"]
    sources.append(f"| (He-3 TiO2 input below the WAC detection limit) | {lp['title']} | {lp['credit']}; "
                   f"{lp['citation']} | {LICENCE['lp']} |")
    files = [f"| `{n}.tif` | {LAYERS[n]['title']} ({LAYERS[n]['units']}) |" for n in PUBLIC]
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
    out = DATA / "release" / f"lha-{he3_model.VERSION.split('-')[1].lower()}"
    # Only this release's own folder is ever replaced; earlier releases (lha-1.1, ...) stay byte-identical.
    assert out.parent == DATA / "release" and out.name == f"lha-{RELEASE.split('-')[1].lower()}", out
    if out.exists():
        shutil.rmtree(out)
    (out / "grids").mkdir(parents=True)
    for name in PUBLIC:
        geotiff(name, out / f"{name}.tif")
        shutil.copy2(GRIDS / f"{name}.i16", out / "grids")
    shutil.copy2(GRIDS / "manifest.json", out / "grids")
    docs(json.loads((GRIDS / "manifest.json").read_text()), out)
    files = sorted(p for p in out.rglob("*") if p.is_file())
    sums = [f"{hashlib.sha256(p.read_bytes()).hexdigest()}  {p.relative_to(out)}" for p in files]
    (out / "SHA256SUMS").write_text("\n".join(sums) + "\n")
    zpath = out / f"helunar-{out.name}.zip"
    with zipfile.ZipFile(zpath, "w", zipfile.ZIP_DEFLATED) as z:
        for p in sorted(p for p in out.rglob("*") if p.is_file() and p != zpath):
            z.write(p, f"{out.name}/{p.relative_to(out)}")
    print(f"{zpath} {hashlib.sha256(zpath.read_bytes()).hexdigest()}")
