"""Promote LHA-1.3 (candidate data/candidate/lha-1.3-r1, input C-MI) to the live atlas data and release lha-1.3.

PREPARED, NOT RUN. Decision: research/lha-1.3-review.md, "R1 decision" (commit da828fe); disclosures in
research/lha-1.3-candidate.md section 0 and research/lha-1.3-release-notes.md. It does what the LHA-1.2 promotion
(commit 4d51842) did with `pipeline layers he3*`, `pipeline fine` and `pipeline release`, but from the candidate
rasters (no refit here: every value comes from data/candidate/lha-1.3-r1/):

    pipeline/.venv/bin/python -m pipeline.promote_lha13 check     read-only preconditions and plan (default)
    pipeline/.venv/bin/python -m pipeline.promote_lha13 layers    0.25 deg: data/cog/he3*.tif, data/grids/he3*.i16,
                                                                  tiles/he3 z0-3, images, manifest (model keys too)
    pipeline/.venv/bin/python -m pipeline.promote_lha13 fine      1/76 deg box: data/cog/he3_fine*.tif,
                                                                  tiles/he3_fine z4-6, manifest he3_fine
    pipeline/.venv/bin/python -m pipeline.promote_lha13 release   data/release/lha-1.3.1/ (earlier releases verified)

Dataset 1.3.1 (decisions/log.md, 2026-12-20, "LHA-1.3 data 1.3.1: MI orbit gaps"): same model and scores; the C-MI
TiO2 grid uses the joint MI coverage and the shifted ensemble fill of pipeline/mi_fill.py. `layers` then runs on top
of the live LHA-1.3 manifest, with the LHA-1.2 manifest saved before the first promotion as the previous model.

Run the steps in this order, one at a time (each refuses to start while another gdal or pipeline job runs).
Layer names stay those of LHA-1.2, so the atlas keeps working: he3 = between-site central, he3_alt_a = the
declared alternative (REML random intercept), he3_quality = TiO2 source (0 = Kaguya MI mean, 1 = ensemble fill at
65-70 deg); new he3_sigma. Every He-3 layer is no data above 70 deg. After `layers`, build.py, he3_fine.py and
release.py see the live model LHA-1.3 and no longer rebuild the He-3 layers or an LHA-1.2 release from these grids.
Not done here: web/ (RELEASE = 'lha-1.3' in web/src/components/data/release.ts, method page, validation table)
and content/.
"""
import json
import shutil
import subprocess
import sys
from string import Template
import numpy as np
from osgeo import gdal
from . import build, catalog, fine_check, he3_model, inventory, release
from . import candidate_lha13 as C
from .config import COG, DATA, GRIDS, WORK
from .gdalutil import colorize, new_like, tiles
from .ramps import gdaldem_file

gdal.UseExceptions()
VERSION, DATE, CFF_VERSION = "LHA-1.3", "2026-12-20", "1.3.1"   # DATE: set to the promotion day before running
DATASET = "lha-1.3.1"                       # release folder; lha-1.3 (dataset 1.3.0) stays byte-identical
CAND = DATA / "candidate" / "lha-1.3-r1"
PROD = DATA / "tio2" / "products"
REL = DATA / "release"
OUT = REL / DATASET
KEEP = ("lha-1.1", "lha-1.2", "lha-1.3")
LHA12_MANIFEST = WORK / "manifest_lha12_before_promotion.json"
MI_JOINT = CAND / "tio2" / "mi_joint_4.tif"
MANIFEST = GRIDS / "manifest.json"
DOCS = release.DOCS / DATASET
INPUT = "C-MI"
CE6 = "Chang'e-6"
BOX, PPD, ZOOMS = (-90, -60, 90, 60), 76, (4, 6)
LAYERS = ("he3", "he3_low", "he3_high", "he3_alt_a", "he3_quality", "he3_sigma")
VALUE = {k: WORK / f"{k}_lha13_4.tif" for k in LAYERS}
FINE = {"he3_fine": ("Helium-3 central, near-side detail (about 400 m)", "ppb"),
        "he3_fine_low": ("Helium-3 low end of the range, near-side detail", "ppb"),
        "he3_fine_high": ("Helium-3 high end of the range, near-side detail", "ppb"),
        "he3_fine_sigma": ("Helium-3 one-sigma uncertainty, near-side detail", "ppb"),
        "he3_fine_quality": ("TiO2 source code, near-side detail (0 = Kaguya MI mean, 1 = TiO2 ensemble fill)", "code")}
FINE_VALUE = {k: CAND / "fine" / f"{k}.tif" for k in FINE if k != "he3_fine_quality"}
FINE_VALUE["he3_fine_quality"] = WORK / "he3_fine_quality_lha13_76.tif"
PUBLIC = release.PUBLIC + ["he3_sigma"]
HEAVY = ("gdal", "pipeline.", "-m pipeline")
TRUTH_SOURCE = {
    "T*v2": "mean of station means of the cleaned bulk surface and trench soils (data/calibration/samples.csv; "
            "decisions/log.md, LHA-1.3 amendment R1, rules 1 and 2)",
    "Luna 20": "Eugster et al. (1975) Proc. LSC 6, 1989-2007, L2010 bulk, one aliquot",
    "Slyuta": "Slyuta, Abdrakhimov and Galimov (2007) LPSC XXXVIII abstract 2175 (no other bulk value available)"}
QUALITY = {0: "TiO2 from the mean of the Kaguya MI maps (Yang et al. 2023, Zhang et al. 2023)",
           1: "TiO2 from the R1 TiO2 ensemble where the two MI maps do not both have data: 65 to 70 deg, and the MI "
              "orbit gaps, where it is shifted by the local MI step at the gap edges (pipeline/mi_fill.py)",
           "nodata": "above 70 deg latitude: no estimate (model unconstrained)"}
HIGHLAND = "TiO2 input below 2 wt% (a low-titanium proxy for highlands; it also takes in the lowest-Ti mare)"
LAYER_META = {
    "he3": dict(title="Helium-3 surface concentration (LHA-1.3, central)",
                note="Central = 1.207 + 0.998 TiO2 (between-site relation), TiO2 = mean of the Kaguya MI maps. Values "
                     "above 18 ppb are extrapolation; no data above 70 deg latitude, where no sample constrains the "
                     "model; see he3_quality"),
    "he3_low": dict(title="Helium-3, low bound",
                    note="max(0.85, central - 1.645 s); 0.85 ppb floor = lowest Apollo station mean (Apollo 16 "
                         "Station 11); see he3_sigma"),
    "he3_high": dict(title="Helium-3, high bound", note="central + 1.645 s; see he3_sigma"),
    "he3_alt_a": dict(title="Helium-3, declared alternative (REML random-intercept relation)",
                      note="2.286 + 0.691 TiO2 on the same TiO2: the within-site relation, top of the range of "
                           "central totals; it also widens the range (s_struct)"),
    "he3_quality": dict(title="He-3 TiO2 input source",
                        note="Code per cell: 0 = mean of the Kaguya MI TiO2 maps (both maps on at least half the "
                             "cell), 1 = TiO2 ensemble fill (65 to 70 deg and MI orbit gaps); no data above 70 deg"),
}


# ---------------------------------------------------------------- inputs and checks
def cand():
    return json.loads((CAND / "candidate.json").read_text())


def heavy_jobs():
    ps = subprocess.run(["ps", "-axo", "pid=,command="], capture_output=True, text=True).stdout.splitlines()
    return [l.strip() for l in ps if any(h in l for h in HEAVY) and "promote_lha13" not in l]


def tree_sums(d):
    return {str(p.relative_to(d)): release.sha256(p) for p in sorted(d.rglob("*")) if p.is_file()}


def check(strict=True):
    """Every precondition; read-only. Returns the candidate."""
    r = cand()
    errs = []
    if r.get("chosenInput") != INPUT:
        errs.append(f"chosen input is {r.get('chosenInput')}, not {INPUT}")
    for m in ("g4", "fine"):
        if not r["gate"][m]["verdict"].startswith("pass"):
            errs.append(f"gate {m}: {r['gate'][m]['verdict']}")
    s = r.get("sensitivityNoShortyGlass")
    if not s or not s["passesAll"]:
        errs.append("no-Shorty-glass release check missing or failed (research/lha-1.3-review.md, required change 1)")
    for p in [CAND / f"{k}.tif" for k in ("he3", "he3_low", "he3_high", "he3_sigma", "tio2_input")] + [MI_JOINT] + \
             list(FINE_VALUE.values())[:4] + [PROD / f"{k}_{x}.tif" for k in C.MI for x in (4, 76)]:
        if not p.exists():
            errs.append(f"missing {p}")
    for k in KEEP:
        if not (REL / k / "SHA256SUMS").exists():
            errs.append(f"release {k} missing")
    live = json.loads(MANIFEST.read_text()).get("model")
    if live not in ("LHA-1.2", VERSION):
        errs.append(f"live model is {live}")
    jobs = heavy_jobs()
    if jobs:
        errs.append("heavy job running: " + "; ".join(jobs[:3]))
    if not errs:
        lat = (90 - (np.arange(720) + 0.5) / 4)[:, None]
        for k in ("he3", "he3_low", "he3_high", "he3_sigma"):
            a = read(CAND / f"{k}.tif")
            if np.isfinite(a[np.broadcast_to(np.abs(lat) > he3_model.UNCONSTRAINED_ABOVE_LAT, a.shape)]).any():
                errs.append(f"{k}: values above 70 deg")
    print(f"live model {live}; candidate {r['id']} input {r['chosenInput']}; gates "
          f"{[r['gate'][m]['verdict'] for m in ('g4', 'fine')]}; no-Shorty pass {s and s['passesAll']}")
    print("steps: layers -> fine -> release; writes data/cog/he3*, data/grids/he3*.i16 + manifest.json, "
          "data/tiles/he3, data/tiles/he3_fine, data/images/he3_*, data/release/lha-1.3")
    if errs:
        print("NOT READY:\n- " + "\n- ".join(errs))
        if strict:
            raise SystemExit(1)
    else:
        print("ready")
    return r


def read(p):
    return gdal.Open(str(p)).ReadAsArray().astype(np.float64)


def set_live_ids():
    """In-memory only: the generic build and release helpers tag files with he3_model.VERSION and read LAYERS."""
    he3_model.VERSION, he3_model.DATE = VERSION, DATE
    for k, v in LAYER_META.items():
        catalog.LAYERS[k].update(v)


# ---------------------------------------------------------------- 0.25 deg layers
def write_values(r):
    t = read(CAND / "tio2_input.tif")
    ar, br = r["relationsFull"]["reml"]["beta"]
    mi = read(MI_JOINT)                         # joint MI mean (pipeline/mi_fill.py); NaN = ensemble fill
    he3 = read(CAND / "he3.tif")
    keep = np.isfinite(he3)
    arrays = {"he3": he3, "he3_low": read(CAND / "he3_low.tif"), "he3_high": read(CAND / "he3_high.tif"),
              "he3_sigma": read(CAND / "he3_sigma.tif"),
              "he3_alt_a": np.where(keep, ar + br * t, np.nan),
              "he3_quality": np.where(keep, np.where(np.isfinite(mi), 0.0, 1.0), np.nan)}
    ref = gdal.Open(str(CAND / "he3.tif"))
    for k, a in arrays.items():
        d = new_like(VALUE[k], ref)
        d.GetRasterBand(1).WriteArray(a.astype(np.float32))
        d = None
    return arrays


def kg_per_ppb():
    return np.broadcast_to(C.kg_grid(720, 4), (720, 1440))   # the candidate's own cell weights


def inventory13(r, a):
    """Totals from the promoted layers; must equal the candidate's (same cells, same weights)."""
    kg = kg_per_ppb()
    t = {k: inventory.tonnes(a[k], kg) for k in ("he3_low", "he3", "he3_high", "he3_alt_a")}
    ct = r["tonnesTop3mBelow70"][INPUT]
    for k in ("he3_low", "he3", "he3_high"):
        assert abs(t[k] - ct["between"][k]) <= 2, (k, t[k], ct["between"][k])
    valid = np.isfinite(a["he3"])
    low_ti = valid & (read(CAND / "tio2_input.tif") < 2.0)
    lat, lon = 90 - (np.arange(720) + 0.5) / 4, -180 + (np.arange(1440) + 0.5) / 4
    med = {n: round(float(np.nanmedian(np.concatenate([a["he3"][np.ix_((lat >= s) & (lat <= nn), (lon >= w) & (lon <= e))]
                                                         .ravel() for s, nn, w, e in boxes]))), 2)
           for n, boxes in inventory.REGIONS.items()}
    at_floor = valid & np.isclose(a["he3_low"], np.nanmin(a["he3_low"]), atol=1e-4)
    sh = r["sensitivityNoShortyGlass"]["tonnesChosen"]
    return {"scope": f"Moon below {he3_model.UNCONSTRAINED_ABOVE_LAT} deg latitude (no estimate above)",
            "tonnesTop3m": {"low": t["he3_low"], "central": t["he3"], "high": t["he3_high"]},
            "altATonnesTop3m": t["he3_alt_a"], "altA": "REML random-intercept relation (layer he3_alt_a)",
            "centralRangeOverRelations": ct["centralRangeOverRelations"],
            "centralRangeRelations": ["between-site", "REML random intercept", "site-level OLS"],
            "byRelation": {k: ct[k] for k in ("between", "reml", "pooled", "siteOls")},
            "leaveOneSiteOutCentralRange": ct["leaveOneSiteOutCentralRange"],
            "boundsNote": "low and high are sums of cell bounds, not quantiles of the total",
            "shareHighland": round(inventory.tonnes(a["he3"], kg, low_ti) / t["he3"], 3), "highlandDefinition": HIGHLAND,
            "floor": {"floorPpb": r["floorPpb"], "station": r["floorStation"], "isAssumption": False,
                      "lowWithoutFloorTonnes": ct["lowWithoutFloor"],
                      "floorShareOfLow": round(1 - ct["lowWithoutFloor"] / t["he3_low"], 3),
                      "lowAreaAtFloorShare": round(float(kg[at_floor].sum() / kg[valid].sum()), 3)},
            "noShortyGlass": {"central": sh["between"]["he3"], "centralRangeOverRelations": sh["centralRangeOverRelations"]},
            "overflow": {"aboveCentralPpb": he3_model.OVERFLOW_ABOVE,
                         "shareOfArea": round(float(kg[valid & (a["he3"] > he3_model.OVERFLOW_ABOVE)].sum() /
                                                    kg[valid].sum()), 6)},
            "depthM": inventory.DEPTH_M, "densityKgM3": inventory.DENSITY_KG_M3, "medianPpb": med,
            "previous": r["tonnesTop3mBelow70"]["LHA-1.2"]}


def validation13(r, old):
    """Per-site rows on the new truth (T*v2): the product at the truth stations, the LOSO band, LHA-1.2 on both truths."""
    tv, sig, slyuta = r["truth"]["T*v2"], r["truth"]["sigmaTruth"], r["truth"]["old"]
    ins, pred = r["products"]["g4"]["inSample"][INPUT], r["products"]["g4"]["pred"][INPUT]
    loo = {x["site"]: x for x in r["products"]["g4"]["scores"][INPUT]["rows"]}
    rows = []
    for v in old:
        n = v["name"]
        p = ins.get(n) or pred[n]
        out = {k: v[k] for k in ("name", "lat", "lon", "independent") if k in v}
        out.update({k: v[k] for k in ("measuredLow", "measuredHigh", "source", "measuredHighSource") if k in v})
        out.update({"tio2Map": round(p["t"], 2), "modelled": round(p["c"], 2), "low": round(p["lo"], 2),
                    "high": round(p["hi"], 2), "sigma": round(p["s"], 2), "altA": round(p["cReml"], 2),
                    "footprint": "mean over the stations that enter the truth (Luna, Chang'e: the lander)",
                    "lha12": {"modelled": v["modelled"], "low": v["low"], "high": v["high"],
                              "residualOldTruth": v.get("residual")}})
        if n in tv:
            m = round(tv[n], 2)
            src = TRUTH_SOURCE["Luna 20"] if n == "Luna 20" else TRUTH_SOURCE["Slyuta"] if n in ("Luna 16", "Luna 24") \
                else v.get("source") if n.startswith("Chang'e") else TRUTH_SOURCE["T*v2"]
            out.update({"measured": m, "sigmaTruth": round(sig[n], 2), "measuredOld": slyuta.get(n, v.get("measured")),
                        "truthVersion": "T*v2", "measuredSource": src,
                        "inside": bool(p["lo"] <= tv[n] <= p["hi"]), "residual": round(p["c"] - tv[n], 2)})
            out["lha12"]["residualNewTruth"] = round(v["modelled"] - tv[n], 2)
        else:   # Chang'e-5: two published values that disagree, not scored
            out.update({"measured": v["measured"], "truthVersion": "published span, not scored",
                        "insideMeasuredRange": bool(v["measuredLow"] <= p["c"] <= v["measuredHigh"])})
        if n in loo:
            x = loo[n]
            out["loo"] = {"central": x["central"], "low": x["productLow"], "high": x["productHigh"],
                          "scoringLow": x["low"], "scoringHigh": x["high"], "insideScoring": x["inside"],
                          "insideBand": bool(x["productLow"] <= x["truth"] <= x["productHigh"]), "is": x["is"]}
        rows.append(out)
    return rows


def validation_loo13(r, old_loo):
    """New scores (T*v2, sigma_truth) next to the LHA-1.2 entries, kept as published (Slyuta truth)."""
    S = lambda m, k: r["products"][m]["scores"][k]
    ns = lambda m, k: r["products"][m]["sensitivity"]["noSigmaTruth"][k]
    new = {"method13": "leave one site out over 9 sites plus Chang'e-6 (10 tests), truth T*v2, scoring intervals "
                       "widened by sigma_truth; IS9Sites drops Chang'e-6; Chang'e-5 as its span, not gated",
           "truth13": "T*v2"}
    for label, m, k in ((f"{VERSION} / 10 tests", "g4", INPUT), (f"{VERSION} fine / 10 tests", "fine", INPUT),
                        ("LHA-1.2 / 10 tests on T*v2", "g4", "LHA-1.2"),
                        ("LHA-1.2 form refit / 10 tests on T*v2", "g4", "LHA-1.2 form refit on T*v2")):
        new[label] = dict(S(m, k), coverageNoSigmaTruth=ns(m, k)["coverage"])
    new["marginOverRefit"] = {m: r["gate"][m]["marginOverRefit"] for m in ("g4", "fine")}
    new["alternatives"] = {f"{k} / {m}": {x: S(m, k)[x] for x in ("losoRmse", "meanIS10", "meanIS9Sites", "coverage")}
                           for m in ("g4", "fine") for k in r["products"][m]["scores"] if k.startswith(INPUT + ",")}
    new["noShortyGlass"] = r["sensitivityNoShortyGlass"]["scores"]["g4"]
    return {**old_loo, **new}


def model_meta(r, live):
    b, rm = r["relationsFull"]["between"], r["relationsFull"]["reml"]
    return {
        "id": VERSION, "date": DATE,
        "central": f"between-site: C0 = {b['beta'][0]:.3f} + {b['beta'][1]:.3f} T",
        "alternatives": {"REML": f"C0 = {rm['beta'][0]:.3f} + {rm['beta'][1]:.3f} T (layer he3_alt_a)",
                         "pooledOLS": "C0 = {:.3f} + {:.3f} T".format(*r["relationsFull"]["pooled"]["beta"]),
                         "siteOLS": "C0 = {:.3f} + {:.3f} T".format(*r["relationsFull"]["siteOls"]["beta"])},
        "bounds": f"low = max({r['floorPpb']}, c - 1.645 s), high = c + 1.645 s, s^2 = tau^2 + Var(a + b T) + "
                  "b^2 sigma_T^2 + s_struct^2, s_struct = |c_REML - c| / 1.645 (layer he3_sigma)",
        "tau2": b["tau2"], "floorPpb": r["floorPpb"], "floorIsAssumption": False, "floorStation": r["floorStation"],
        "fit": {**r["relationsFull"], "truth": "T*v2", "rules": r["rules"]},
        "tio2": "mean of Yang et al. (2023, figshare 24081438) and Zhang et al. (2023, Zenodo 7264329) Kaguya MI "
                f"TiO2, as published; sigma_T {r['tio2']['miSigmaG4']:.2f} wt% (0.25 deg), "
                f"{r['tio2']['miSigmaFine']:.2f} wt% (400 m box), where both maps have data; elsewhere (65-70 deg, MI orbit "
                "gaps) the R1 TiO2 ensemble with its own sigma, in the gaps shifted by the local MI step at the gap edges",
        "tio2Caveat": "Both MI maps were trained by their producers on Apollo and Luna soils (Zhang 2023 also on "
                      "Chang'e-5): the leave-one-site-out scores are not out of sample for TiO2; Chang'e-6 is the "
                      "only clean TiO2 test",
        "quality": QUALITY, "unconstrainedAboveLat": he3_model.UNCONSTRAINED_ABOVE_LAT,
        "polarMask": f"every He-3 layer (central, low, high, alt, sigma, quality, fine) is no data poleward of "
                     f"{he3_model.UNCONSTRAINED_ABOVE_LAT} deg",
        "overflowAbove": he3_model.OVERFLOW_ABOVE,
        "signOff": "research/lha-1.3-release-notes.md part C",
        "previous": previous(live),
        "credit": "Helunar LHA-1.3, calibrated on bulk-soil means of Apollo soils (T*v2) with Kaguya MI TiO2 "
                  "(Yang et al. 2023; Zhang et al. 2023)",
    }


def previous(live):
    """LHA-1.2 frozen as published, in the shape of he3_model.PREVIOUS (the site's versions table)."""
    h = live["layers"]["he3"]
    inv, loo = h["inventory"], h["validationLoo"]
    sites = {v["name"]: v["modelled"] for v in h["validation"] if v["name"] in ("Apollo 11", "Chang'e-5", "Chang'e-6")}
    ev = loo["LHA-1.2 / 11 tests"]
    return {"id": "LHA-1.2", "date": live.get("modelDate"), "release": "downloads/lha-1.2/", "central": "B (TiO2 only)",
            "rangeWidenPpb": h.get("rangeWidenPpb"), "looRmseCentral": h["fit"]["B"].get("looRmse"),
            "floorPpb": live["he3Model"].get("floorPpb"), "polarMask": "all He-3 layers above 70 deg",
            "tonnesTop3mBelow70": inv["tonnesTop3m"], "medianPpb": inv["medianPpb"],
            "shareHighland": inv["shareHighland"],
            "interceptSensitivity": inv["interceptSensitivity"]["tonnesTop3m"], "sites": sites,
            "coverage": {"calibrationLoo": ev.get("coverageCalibrationLoo"), "independent11": ev.get("coverageIndependent")},
            "intervalScore": {"11 tests": ev.get("meanIntervalScore")}, "truth": "Slyuta et al. (2007)"}


def layers():
    r = check()
    live = json.loads(MANIFEST.read_text())
    if live.get("model") == "LHA-1.2":
        shutil.copy2(MANIFEST, LHA12_MANIFEST)  # the way back: copy it over manifest.json
    elif live.get("model") != VERSION or not LHA12_MANIFEST.exists():
        raise SystemExit("layers runs on top of the live LHA-1.2 manifest, or again on LHA-1.3 (dataset update)")
    old = json.loads(LHA12_MANIFEST.read_text())
    set_live_ids()
    a = write_values(r)
    entries = {}
    for name in LAYERS:
        e = build.publish_base(name, {"value": VALUE[name], "display": None}, with_tiles=True)
        e.update({"model": VERSION, "he3UnconstrainedAboveLat": he3_model.UNCONSTRAINED_ABOVE_LAT,
                  "credit": "Helunar LHA-1.3", "source": {"title": f"Helunar He-3 model {VERSION}",
                                                          "credit": "Helunar LHA-1.3"}})
        entries[name] = e
    h = entries["he3"]
    h["legend"]["overflowAbove"] = he3_model.OVERFLOW_ABOVE
    h["fit"] = model_meta(r, old)["fit"]
    h["validation"] = validation13(r, old["layers"]["he3"]["validation"])
    h["validationLoo"] = validation_loo13(r, old["layers"]["he3"]["validationLoo"])
    h["inventory"] = inventory13(r, a)
    order = list(catalog.LAYERS)
    merged = {**live["layers"], **entries}
    live["layers"] = {k: merged[k] for k in order if k in merged}
    live.update({"model": VERSION, "modelDate": DATE, "dataset": CFF_VERSION, "previousModel": previous(old),
                 "he3Model": model_meta(r, old)})
    MANIFEST.write_text(json.dumps(live, indent=2) + "\n")
    print(json.dumps(h["inventory"]["tonnesTop3m"]), "written", MANIFEST)


# ---------------------------------------------------------------- fine box
def fine_quality():
    ys, zs = (gdal.Open(str(PROD / f"{k}_76.tif")) for k in C.MI)
    ref = gdal.Open(str(FINE_VALUE["he3_fine"]))
    w, h = ref.RasterXSize, ref.RasterYSize
    d = new_like(FINE_VALUE["he3_fine_quality"], ref)
    for y0 in range(0, h, 760):
        n = min(760, h - y0)
        rd = lambda ds: ds.GetRasterBand(1).ReadAsArray(0, y0, w, n).astype(np.float32)
        mi = np.isfinite(rd(ys)) & np.isfinite(rd(zs))      # joint MI coverage, as in pipeline/mi_fill.py
        d.GetRasterBand(1).WriteArray(np.where(np.isfinite(rd(ref)), np.where(mi, 0, 1), 255).astype(np.float32), 0, y0)
    d.GetRasterBand(1).SetNoDataValue(255)      # he3_fine.cog writes quality as Byte with nodata 255
    d = None


def fine():
    r = check()
    live = json.loads(MANIFEST.read_text())
    if live.get("model") != VERSION:
        raise SystemExit("run `layers` first (the fine check compares with the promoted 0.25 deg grids)")
    set_live_ids()
    from . import he3_fine
    fine_quality()
    cogs = {k: he3_fine.cog(k, FINE_VALUE[k]) for k in FINE}
    stale = COG / "he3_fine_alt_a.tif"          # LHA-1.2 only; LHA-1.3 has no fine alternative layer
    if stale.exists():
        stale.unlink()
    meta = catalog.LAYERS["he3"]
    rgba = colorize(FINE_VALUE["he3_fine"], gdaldem_file("he3", meta["ramp"], meta["vmin"], meta["vmax"]),
                    WORK / "he3_fine_rgba.tif")
    dest = tiles(rgba, "he3_fine", ZOOMS[1], zmin=ZOOMS[0])
    tile_files = list(dest.rglob("*.webp"))
    check_ = fine_check.compare({k: FINE_VALUE[k] for k in ("he3_fine", "he3_fine_low", "he3_fine_high")}, BOX, PPD)
    fj = json.loads((CAND / "fine" / "fine.json").read_text())
    w, s, e, n = BOX
    live["he3_fine"] = {
        "id": "he3_fine", "model": VERSION,
        "caveat": f"same model as {VERSION} on the 400 m Kaguya MI TiO2 mean; the uncertainty is not smaller",
        "title": f"Helium-3, near-side box at 400 m ({VERSION}, finer TiO2 input)", "units": "ppb",
        "resolution": {"ppd": PPD, "pixelDeg": round(1 / PPD, 8), "pixelMEquator": 399.0,
                       "width": (e - w) * PPD, "height": (n - s) * PPD},
        "extent": {"west": w, "south": s, "east": e, "north": n},
        "cog": {k: f"cog/{p.name}" for k, p in cogs.items()},
        "tiles": {"url": "tiles/he3_fine/{z}/{x}/{y}.webp", "minimumLevel": ZOOMS[0], "maximumLevel": ZOOMS[1],
                  "rectangle": {"west": w, "south": s, "east": e, "north": n},
                  "use": "draw over tiles/he3 (z0-3), only inside the rectangle; same colours",
                  "countByZoom": {z: len(list((dest / str(z)).rglob("*.webp"))) for z in range(ZOOMS[0], ZOOMS[1] + 1)}},
        "sizes": {"cogMB": he3_fine.mb(list(cogs.values())), "tilesMB": he3_fine.mb(tile_files), "tiles": len(tile_files)},
        "inputs": {"tio2": f"mean of the Yang 2023 and Zhang 2023 MI TiO2 at 1/76 deg; sigma_T "
                           f"{r['tio2']['miSigmaFine']:.2f} wt%, where both maps have data; elsewhere the R1 "
                           "ensemble, in the MI orbit gaps shifted by the local MI step at the gap edges",
                   "calibration": live["he3Model"]["central"] + ", from the full R1 fit, not refitted"},
        "quality": "he3_fine_quality: 0 = Kaguya MI mean, 1 = TiO2 ensemble",
        "limits": ["the low/high range is the model's; a 400 m pixel does not have a 400 m-scale error",
                   "the Chang'e-6 check of the 0.25 deg model applies unchanged", "values above 18 ppb are extrapolation"],
        "meanPpb": fj["meanPpb"], "consistency": {**check_, "candidate": fj["checkVsGlobal"],
                                                  "note": "LHA-1.2 tolerance kept for comparison; the R1 review "
                                                          "accepted 99.3% of cells within 0.5 ppb"},
        "doc": "research/lha-1.3-candidate.md"}
    MANIFEST.write_text(json.dumps(live, indent=2) + "\n")
    print(json.dumps(live["he3_fine"]["sizes"]), json.dumps(check_["he3"]["all"]))


# ---------------------------------------------------------------- release lha-1.3
def sites_csv13(manifest, out):
    import csv
    cols = ["site", "lat", "lon", "role", "truth_ppb", "truth_sigma_ppb", "truth_source", "old_value_ppb",
            "tio2_input_wt_pct", "map_central_ppb", "map_low_ppb", "map_high_ppb", "map_alt_ppb", "map_cell_he3_ppb",
            "loo_central_ppb", "loo_low_ppb", "loo_high_ppb", "loo_scoring_low_ppb", "loo_scoring_high_ppb",
            "result", "lha12_map_ppb", "lha12_error_new_truth_ppb", "lha12_error_old_truth_ppb"]
    with open(out, "w", newline="") as fh:
        w = csv.writer(fh)
        w.writerow(cols)
        for v in manifest["layers"]["he3"]["validation"]:
            lo = v.get("loo", {})
            scored = v["truthVersion"] == "T*v2"
            result = ("inside" if lo.get("insideScoring") else "outside") + " (leave one site out, scoring interval)" \
                if scored and lo else "not scored (two published values disagree)"
            w.writerow([v["name"], v["lat"], v["lon"], "independent check" if v["independent"] else "calibration",
                        v["measured"], v.get("sigmaTruth", ""), v.get("measuredSource", v.get("source", "")),
                        v.get("measuredOld", ""), v["tio2Map"], v["modelled"], v["low"], v["high"], v["altA"],
                        f"{release.cell(out.parent / 'he3.tif', v['lat'], v['lon']):.2f}",
                        lo.get("central", ""), lo.get("low", ""), lo.get("high", ""), lo.get("scoringLow", ""),
                        lo.get("scoringHigh", ""), result, v["lha12"]["modelled"],
                        v["lha12"].get("residualNewTruth", ""), v["lha12"].get("residualOldTruth", "")])


def docs13(manifest, out, r, extra=None):
    """README, citation and change log of a release; extra adds names for the templates of a later dataset."""
    h, m = manifest["layers"]["he3"], manifest["he3Model"]
    inv, ev = h["inventory"], h["validationLoo"]
    g, fn, l12, rf = (ev[k] for k in (f"{VERSION} / 10 tests", f"{VERSION} fine / 10 tests",
                                      "LHA-1.2 / 10 tests on T*v2", "LHA-1.2 form refit / 10 tests on T*v2"))
    kt = lambda x: f"{x:,}"
    t, rng, lso = inv["tonnesTop3m"], inv["centralRangeOverRelations"], inv["leaveOneSiteOutCentralRange"]
    tv, old, sig = r["truth"]["T*v2"], r["truth"]["old"], r["truth"]["sigmaTruth"]
    truth_rows = "\n".join(f"| {s} | {old[s]} | {tv[s]:.2f} | {sig[s]:.2f} |" for s in tv)
    values = dict(
        version=VERSION, date=DATE, cff_version=CFF_VERSION,
        central="{:.3f} + {:.3f} TiO2".format(*r["relationsFull"]["between"]["beta"]),
        alt="{:.3f} + {:.3f} TiO2".format(*r["relationsFull"]["reml"]["beta"]),
        bounds=m["bounds"], tio2=m["tio2"], tio2_caveat=m["tio2Caveat"],
        files="\n".join(release.files_table(PUBLIC, FINE)), sources="\n".join(release.sources_table(PUBLIC, m)),
        tonnes_low=kt(t["low"]), tonnes=kt(t["central"]), tonnes_high=kt(t["high"]), range_lo=kt(rng[0]),
        range_hi=kt(rng[1]), loso_b=f"{kt(lso['between'][0])} to {kt(lso['between'][1])}",
        loso_r=f"{kt(lso['reml'][0])} to {kt(lso['reml'][1])}", low_nofloor=kt(inv["floor"]["lowWithoutFloorTonnes"]),
        floor=r["floorPpb"], prev_low=kt(inv["previous"]["he3_low"]), prev=kt(inv["previous"]["he3"]),
        prev_high=kt(inv["previous"]["he3_high"]), is10=f"{g['meanIS10']:.2f}", is9=f"{g['meanIS9Sites']:.2f}",
        is_fine=f"{fn['meanIS10']:.2f}", is9_fine=f"{fn['meanIS9Sites']:.2f}", is_l12=f"{l12['meanIS10']:.2f}",
        is9_l12=f"{l12['meanIS9Sites']:.2f}", is_rf=f"{rf['meanIS10']:.2f}", is9_rf=f"{rf['meanIS9Sites']:.2f}",
        margin=f"{ev['marginOverRefit']['g4']['IS10']:.2f}", rmse=f"{g['losoRmse']:.2f}", rmse_l12=f"{l12['losoRmse']:.2f}",
        rmse_rf=f"{rf['losoRmse']:.2f}", cov=g["coverage"], cov_ns=g["coverageNoSigmaTruth"],
        cov_fine_ns=fn["coverageNoSigmaTruth"], ce6=f"{g['ce6']['central']:.2f}",
        ce6_band=f"[{g['ce6']['productLow']:.2f}, {g['ce6']['productHigh']:.2f}]",
        ce6_score=f"[{g['ce6']['low']:.2f}, {g['ce6']['high']:.2f}]", ce6_sig=f"{sig[CE6]:.2f}",
        ce6_l12=f"{l12['ce6']['central']:.2f} [{l12['ce6']['productLow']:.2f}, {l12['ce6']['productHigh']:.2f}]",
        ce5=f"{g['ce5']['central']:.2f}", truth_rows=truth_rows,
        shorty=f"{kt(inv['noShortyGlass']['central'])} t (range over relations "
               f"{kt(inv['noShortyGlass']['centralRangeOverRelations'][0])} to "
               f"{kt(inv['noShortyGlass']['centralRangeOverRelations'][1])} t)",
        shorty_is=f"{r['sensitivityNoShortyGlass']['scores']['g4'][INPUT]['meanIS10']:.2f}",
        a11_cell=f"{release.cell(out / 'he3.tif', 0.674, 23.473):.2f}", maxlat=he3_model.UNCONSTRAINED_ABOVE_LAT,
        medians=", ".join(f"{k} {v} ppb" for k, v in inv["medianPpb"].items()),
        fine_mean=manifest["he3_fine"]["meanPpb"]["he3_fine"], **(extra or {}))
    for doc in ("README.md", "CITATION.cff"):
        (out / doc).write_text(Template((DOCS / doc).read_text()).substitute(values))
    history = (REL / KEEP[-1] / "CHANGELOG.md").read_text().split("\n", 1)[1].lstrip("\n")
    entry = Template((DOCS / "CHANGELOG_entry.md").read_text()).substitute(values)
    (out / "CHANGELOG.md").write_text(f"# Changelog\n\n{entry.rstrip()}\n\n{history}")


def release_():
    r = check()
    manifest = json.loads(MANIFEST.read_text())
    if manifest.get("model") != VERSION or manifest.get("he3_fine", {}).get("model") != VERSION:
        raise SystemExit("run `layers` and `fine` first")
    set_live_ids()
    before = {k: tree_sums(REL / k) for k in KEEP}
    assert OUT.parent == REL and OUT.name == DATASET and OUT.name not in KEEP
    release.files_into(OUT, PUBLIC, FINE, f"Same model as he3 ({VERSION}), on the Kaguya MI TiO2 mean at about 400 m; "
                                         "60 S to 60 N, 90 W to 90 E; the uncertainty is not smaller than at 0.25 deg")
    sites_csv13(manifest, OUT / "sites.csv")
    docs13(manifest, OUT, r)
    release.finish(OUT)
    after = {k: tree_sums(REL / k) for k in KEEP}
    assert before == after, "an earlier release changed"
    print("earlier releases unchanged:", {k: len(v) for k, v in after.items()}, "files")


if __name__ == "__main__":
    step = sys.argv[1] if len(sys.argv) > 1 else "check"
    {"check": lambda: check(strict=False), "layers": layers, "fine": fine, "release": release_}[step]()
