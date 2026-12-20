"""LHA-1.2 candidate v2 (not published): amendment R1b from the science review (research/lha-1.2-review.md).
Rules pre-registered in decisions/log.md (2026-12-20, "LHA-1.2 amendment R1b") before this ran.

B central; w = max(LOO_A, LOO_B) + 1 ppb x LP share; A/B/C envelope; low = min(A, max(0.85, rule low));
every layer NaN above 70 deg. Gate: mean interval score (alpha 0.1, nested LOO, 11 tests, Chang'e-5 once as
the span 3.74 to 11.2) not worse than LHA-1.1 under the same counting (and not worse than 16.60 on the old
12-test counting), and 9/9 calibration sites inside the published range.

Reads the LHA-1.1 inputs in data/work (never writes there); writes only data/candidate/lha-1.2-v2/.
Run: pipeline/.venv/bin/python -m pipeline candidate2 [fine]
"""
import json
import numpy as np
from osgeo import gdal
from . import calibrate as cb, he3_model as m, inventory
from . import candidate_lha12 as v1
from .config import DATA, WORK
from .layers import he3

OUT = DATA / "candidate" / "lha-1.2-v2"
VERSION = "LHA-1.2-candidate-v2"
CE5_SPAN = (3.74, 11.2)                 # Li 2023, Zhang 2024
FLOOR = 0.85                            # assumption (rule 3 of 2026-12-20)
FLOOR_BOTH_CE5 = round(1.4 * 2.53 / np.mean(CE5_SPAN), 2)   # 0.47: Chang'e-5 mean from both studies
LHA11_SCORE_12 = 16.60

# variant: (central, width, floor, low contains A)
VARIANTS = {"LHA-1.1": ("A", "central", 0.0, False),
            "v2 R1b": ("B", "max", FLOOR, True),
            "v2 R1b, floor 0.47": ("B", "max", FLOOR_BOTH_CE5, True),
            "v1 (B, w = LOO_B)": ("B", "central", FLOOR, False)}


def band(fits, t, fn, lp, variant):
    central, width, floor, contain_a = variant
    a = fits["A"].predict(t, fn)
    stack = np.stack(np.broadcast_arrays(a, fits["B"].predict(t, fn), m.model_b(m.DING, t)))
    loo = max(fits["A"].loo, fits["B"].loo) if width == "max" else fits[central].loo
    w = loo + m.LOW_TI_EXTRA * lp
    lo = np.maximum(floor, stack.min(axis=0) - w)
    if contain_a:
        lo = np.minimum(a, lo)
    return fits[central].predict(t, fn), lo, stack.max(axis=0) + w


def score(lo, hi, y_lo, y_hi, alpha=v1.ALPHA, contain=False):
    """Interval score against a measured point or span: penalty on the distance from the band to the span
    (contain=True: band must contain the whole span)."""
    below, above = (y_lo, y_hi) if contain else (y_hi, y_lo)
    return (hi - lo) + (2 / alpha) * (max(0.0, lo - below) + max(0.0, above - hi))


def tests(sites, counting):
    out = [(s, s["measured"], s["measured"]) for s in sites if s["name"] != "Chang'e-5"]
    ce5 = next(s for s in sites if s["name"] == "Chang'e-5")
    if counting == 11:
        out.insert(9, (dict(ce5, name="Chang'e-5 (span)"), *CE5_SPAN))
    else:
        out[9:9] = [(ce5, CE5_SPAN[0], CE5_SPAN[0]), (dict(ce5, name="Chang'e-5 (Zhang 2024)"), *CE5_SPAN[1:] * 2)]
    return out


def evaluate(sites, variant, counting, f_ref):
    cal = [s for s in sites if s["fit"]]
    rows = []
    for s, y_lo, y_hi in tests(sites, counting):
        train = [c for c in cal if c["name"] != s["name"]] if s["fit"] else cal
        fits = {k: v1.Fit(k, train, f_ref) for k in "AB"}
        c, lo, hi = (float(x) for x in band(fits, s["tMap"], s["fn"], s["lp"], variant))
        rows.append({"site": s["name"], "measured": [y_lo, y_hi] if y_lo != y_hi else y_lo,
                     "central": round(c, 2), "low": round(lo, 2), "high": round(hi, 2),
                     "inside": bool(lo <= y_hi and hi >= y_lo),
                     "intervalScore": round(score(lo, hi, y_lo, y_hi), 2),
                     "intervalScoreAlpha1/3": round(score(lo, hi, y_lo, y_hi, alpha=1 / 3), 2),
                     "intervalScoreContainSpan": round(score(lo, hi, y_lo, y_hi, contain=True), 2)})
    n = len(rows)
    col = lambda k: [r[k] for r in rows]
    return {"rows": rows, "coverage": f"{sum(col('inside'))}/{n}",
            "coverageCalibrationLoo": f"{sum(col('inside')[:9])}/9",
            "coverageIndependent": f"{sum(col('inside')[9:])}/{n - 9}",
            "meanIntervalScore": round(float(np.mean(col("intervalScore"))), 2),
            "medianIntervalScore": round(float(np.median(col("intervalScore"))), 2),
            "meanIntervalScoreAlpha1/3": round(float(np.mean(col("intervalScoreAlpha1/3"))), 2),
            "meanIntervalScoreContainSpan": round(float(np.mean(col("intervalScoreContainSpan"))), 2),
            "meanWidth": round(float(np.mean([r["high"] - r["low"] for r in rows])), 2)}


def run():
    OUT.mkdir(parents=True, exist_ok=True)
    lat = (90 - (np.arange(180 * he3.PPD) + 0.5) / he3.PPD)[:, None]
    lon = (-180 + (np.arange(360 * he3.PPD) + 0.5) / he3.PPD)[None, :]
    t, lp_w, quality = he3.tio2_composite({"tio2": WORK / "tio2_64.tif"}, lat)
    sites = v1.site_table(t, lp_w)
    cal = [s for s in sites if s["fit"]]
    f_ref = float(np.mean([s["fn"] for s in cal[:6]]))
    fits = {k: v1.Fit(k, cal, f_ref) for k in "AB"}
    ev = {f"{k} / {n} tests": evaluate(sites, v, n, f_ref) for k, v in VARIANTS.items() for n in (11, 12)}

    fn = m.fluence(lat, lon)
    polar = np.broadcast_to(np.abs(lat) > m.UNCONSTRAINED_ABOVE_LAT, t.shape)
    mask = lambda a: np.where(polar, np.nan, np.broadcast_to(a, t.shape))
    c, lo, hi = band(fits, t, fn, lp_w, VARIANTS["v2 R1b"])
    alt_a = fits["A"].predict(t, fn)
    layers = {k: mask(a) for k, a in {"he3": c, "he3_low": lo, "he3_high": hi, "he3_alt_a": alt_a}.items()}
    quality = mask(quality.astype(np.float64))

    old = {k: gdal.Open(str(p)).ReadAsArray().astype(np.float64) for k, p in he3.PATHS.items() if k != "he3_quality"}
    tons, kg = v1.tonnes_all(layers, lat)
    tons11, _ = v1.tonnes_all(old, lat)
    # floor disclosure: low total without the floor, and with the 0.47 alternative
    low_alt = {f"floor {f}": mask(band(fits, t, fn, lp_w, ("B", "max", f, True))[1]) for f in (0.0, FLOOR_BOTH_CE5)}
    tons_low, _ = v1.tonnes_all({"he3": layers["he3"], **low_alt}, lat)
    low_t = tons["he3_low"]["below70"]
    nofloor = tons_low["floor 0.0"]["below70"]
    at_floor = np.isclose(layers["he3_low"], FLOOR) & ~polar
    area = np.broadcast_to(kg, t.shape)
    # intercept sensitivity of the central total (slope fixed), over the leave-one-out refits
    a_loo = [v1.Fit("B", [x for x in cal if x["name"] != s["name"]], f_ref).coef[0] for s in cal]
    icpt = [round(tons["he3"]["below70"] + (a - fits["B"].coef[0]) * inventory.tonnes(mask(1.0), kg))
            for a in (min(a_loo), max(a_loo))]
    # B/A by latitude band (quality note 45-70 deg)
    bands_ = {}
    for s_, n_ in ((0, 30), (30, 45), (45, 60), (60, 70)):
        sel = np.broadcast_to((np.abs(lat) >= s_) & (np.abs(lat) < n_), t.shape) & np.isfinite(alt_a)
        wgt = area[sel]
        bands_[f"{s_}-{n_}"] = {"areaMeanBoverA": round(float(np.sum((c / alt_a)[sel] * wgt) / wgt.sum()), 2),
                                "altABelowLowShare": round(float(np.sum((alt_a < lo)[sel] * wgt) / wgt.sum()), 3)}

    for k, a in {**layers, "he3_quality": quality}.items():
        v1.write_tif(OUT / f"{k}_16.tif", a, he3.PPD)
        q, g = v1.to_grid(a)
        (OUT / f"{k}.i16").write_bytes(q.tobytes())
        v1.write_tif(OUT / f"{k}.tif", g, 4)

    site_out = []
    for s in sites:
        r = {"name": s["name"], "measured": s["measured"], "fit": s["fit"]}
        for key, arr in (("central", layers["he3"]), ("low", layers["he3_low"]), ("high", layers["he3_high"]),
                         ("altA", layers["he3_alt_a"])):
            r[key] = round(cb.sample(arr, he3.PPD, s["lat"], s["lon"]), 2)
        r["inside"] = bool(r["low"] <= s["measured"] <= r["high"])
        site_out.append(r)
    cal_in = sum(r["inside"] for r in site_out if r["fit"])
    s11 = {k: ev[f"{k} / 11 tests"]["meanIntervalScore"] for k in ("LHA-1.1", "v2 R1b")}
    s12 = ev["v2 R1b / 12 tests"]["meanIntervalScore"]
    gate = {"intervalScore11": s11, "intervalScore12": {"LHA-1.1": ev["LHA-1.1 / 12 tests"]["meanIntervalScore"],
                                                         "v2 R1b": s12},
            "calibrationSitesInside": f"{cal_in}/9",
            "pass": bool(s11["v2 R1b"] <= s11["LHA-1.1"] and s12 <= LHA11_SCORE_12 and cal_in == 9)}
    res = {
        "id": VERSION, "status": "candidate, not published", "date": "2026-12-20", "rule": "R1b", "rangeRule": "R1b", "fRef": round(f_ref, 4),
        "central": "B", "alternative": "A", "floorPpb": FLOOR, "floorIsAssumption": True,
        "floorAlternativeBothCe5Ppb": FLOOR_BOTH_CE5,
        "widthPpb": round(max(f.loo for f in fits.values()), 3),
        "fits": {k: {"coef": [round(float(x), 4) for x in f.coef], "looRmse": round(f.loo, 3)}
                 for k, f in fits.items()},
        "gate": gate, "evaluation": ev, "sites": site_out,
        "tonnesTop3mBelow70": {"candidateV2": {k: v["below70"] for k, v in tons.items()},
                               "lha11": {k: v["below70"] for k, v in tons11.items()},
                               "lha11WholeMoon": {k: v["all"] for k, v in tons11.items()},
                               "interceptSensitivityCentral": icpt},
        "floorDisclosure": {"lowTotal": low_t, "lowTotalWithoutFloor": nofloor,
                            "floorShareOfLowTotal": round(1 - nofloor / low_t, 3),
                            "lowAreaAtFloorShareBelow70": round(float(area[at_floor].sum() / area[~polar].sum()), 3),
                            "lowTotalFloor047": tons_low[f"floor {FLOOR_BOTH_CE5}"]["below70"],
                            "note": "Chang'e-6 (a test site) is one of the floor's inputs"},
        "latitudeBands": bands_,
        "polarMask": f"every layer NaN above {m.UNCONSTRAINED_ABOVE_LAT} deg",
        "files": sorted(p.name for p in OUT.glob("*") if p.suffix in (".tif", ".i16")),
    }
    (OUT / "candidate.json").write_text(json.dumps(res, indent=2) + "\n")
    print(json.dumps({k: res[k] for k in ("gate", "tonnesTop3mBelow70", "floorDisclosure", "latitudeBands")},
                     indent=1))
    for k, v in ev.items():
        print(k, v["coverage"], v["meanIntervalScore"], v["medianIntervalScore"], v["meanIntervalScoreAlpha1/3"],
              v["meanIntervalScoreContainSpan"], v["meanWidth"])


def fine():
    res = json.loads((OUT / "candidate.json").read_text())
    v1.fine(out=OUT, width=res["widthPpb"], contain_a=True, version=VERSION)
