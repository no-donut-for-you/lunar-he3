"""LHA-1.2 candidate (not published): B central, A declared alternative, range with the TiO2 input
error, data-based floor. Rules pre-registered in decisions/log.md (2026-12-20) before this ran.

Reads the LHA-1.1 inputs in data/work (never writes there); writes only data/candidate/lha-1.2/.
Run: pipeline/.venv/bin/python -m pipeline candidate
"""
import json
import numpy as np
from osgeo import gdal
from . import calibrate as cb, he3_model as m, inventory
from .config import DATA, GRID_NODATA, MOON_LL, WORK
from .layers import he3

LHA11 = WORK / "lha11"            # LHA-1.1 rasters and calibration, kept when LHA-1.2 was promoted (2026-12-20)
LHA11_PATHS = {k: LHA11 / f"{k}_16.tif" for k in ("he3", "he3_low", "he3_high")}
LHA11_FINE = {k: LHA11 / f"{k}_76.tif" for k in ("he3_fine", "he3_fine_high")}


def lha11_calibration():
    return json.loads((LHA11 / "he3_calibration.json").read_text())


OUT = DATA / "candidate" / "lha-1.2"
VERSION = "LHA-1.2-candidate"
Z90 = 1.645                       # nominal 90% two-sided
ALPHA = 0.1                       # interval score (Gneiting and Raftery 2007)

# Bulk-soil TiO2 (wt%) at the 9 calibration sites: Lunar Sourcebook (Heiken, Vaniman and French 1991),
# ch. 7 (Taylor et al.), Table 7.15 "average soils at lunar landing sites", site-average columns
# (11 = soil 10002; 15, 16, 17 = all-soil averages; L16, L20, L24 = Russian data). Opened 2026-12-20:
# https://www.lpi.usra.edu/publications/books/lunar_sourcebook/pdf/Chapter07.pdf
SAMPLE_TIO2 = {"Apollo 11": 7.8, "Apollo 12": 3.0, "Apollo 14": 1.7, "Apollo 15": 1.4, "Apollo 16": 0.54,
               "Apollo 17": 4.2, "Luna 16": 3.4, "Luna 20": 0.55, "Luna 24": 1.3}
SAMPLE_TIO2_SOURCE = ("Lunar Sourcebook (1991) Table 7.15, site-average soils; Apollo 17 mare soils alone "
                      "(17a) are 8.4 wt%, tested as a sensitivity")
# Floor (pre-registered): lowest site value x lowest (lowest analysis / site mean) ratio
FLOOR_PARTS = {"lowestSite": ("Apollo 16", 1.4),
               "ratios": {"Chang'e-5 Li 2023": (2.53, 3.74), "Chang'e-6 Zhang 2026": (2.69, 4.42),
                          "Apollo 11 soil 10084": (9.22, 11.8)}}


def floor_value(measured):
    r = min(lo / mean for lo, mean in FLOOR_PARTS["ratios"].values())
    f = round(FLOOR_PARTS["lowestSite"][1] * r, 2)
    return f if f < min(measured) else 0.0


# ---------- site table ----------
def site_table(t, lp_w):
    rows = []
    for name, lat, lon, y in cb.SITES:
        rows.append({"name": name, "lat": lat, "lon": lon, "measured": y, "tSample": SAMPLE_TIO2[name],
                     "fit": True})
    for s in cb.INDEPENDENT:
        rows.append({"name": s["name"], "lat": s["lat"], "lon": s["lon"], "measured": s["measured"],
                     "tSample": s["sampleTio2"], "fit": False})
    for r in rows:
        r["tMap"] = cb.sample(t, he3.PPD, r["lat"], r["lon"])
        r["lp"] = cb.sample(lp_w, he3.PPD, r["lat"], r["lon"])
        r["fn"] = float(m.fluence(r["lat"], r["lon"]))
    return rows


def lstsq(x, y):
    return np.linalg.lstsq(x, y, rcond=None)[0]


def loo_rmse(x, y):
    e = [x[i] @ lstsq(np.delete(x, i, 0), np.delete(y, i)) - y[i] for i in range(len(y))]
    return float(np.sqrt(np.mean(np.square(e))))


class Fit:
    """A or B fitted on a subset of calibration sites (map TiO2), with everything the range rules need."""

    def __init__(self, kind, sites, f_ref):
        self.kind, self.f_ref = kind, f_ref
        y = np.array([s["measured"] for s in sites])
        self.coef = lstsq(self.design(sites, "tMap"), y)
        self.loo = loo_rmse(self.design(sites, "tMap"), y)
        self.loo_true = loo_rmse(self.design(sites, "tSample"), y)    # s_e: model error with true TiO2
        self.dbar = float(np.mean([s["tMap"] - s["tSample"] for s in sites]))
        pred = self.design(sites, "tMap") @ self.coef
        self.rmse = float(np.sqrt(np.mean((pred - y) ** 2)))
        self.r2 = float(1 - np.sum((pred - y) ** 2) / np.sum((y - y.mean()) ** 2))

    def scale(self, fn):
        return fn / self.f_ref if self.kind == "A" else np.ones_like(fn)

    def design(self, sites, key):
        t = np.array([s[key] for s in sites])
        w = self.scale(np.array([s["fn"] for s in sites]))
        return np.column_stack([w, t * w])

    def predict(self, t, fn):
        w = self.scale(np.asarray(fn, dtype=np.float64))
        return (self.coef[0] + self.coef[1] * t) * w

    def slope(self, fn):
        return self.coef[1] * self.scale(np.asarray(fn, dtype=np.float64))


def sd_tio2(all_sites, dbar):
    return float(np.sqrt(np.mean([(s["tMap"] - s["tSample"] - dbar) ** 2 for s in all_sites])))


def bands(rule, central, fits, t, fn, lp, sd_t, floor):
    """(central, low, high) for rule 'R1' (LHA-1.1 envelope) or 'R2' (TiO2 error, nominal 90%)."""
    c = fits[central].predict(t, fn)
    if rule == "R1":
        stack = np.stack(np.broadcast_arrays(fits["A"].predict(t, fn), fits["B"].predict(t, fn),
                                             m.model_b(m.DING, t)))
        w = fits[central].loo + m.LOW_TI_EXTRA * lp
        lo, hi = stack.min(axis=0) - w, stack.max(axis=0) + w
    else:
        f = fits[central]
        s = np.sqrt(f.loo_true ** 2 + (f.slope(fn) * sd_t) ** 2) + m.LOW_TI_EXTRA * lp
        lo, hi = c - Z90 * s, c + Z90 * s
    return c, np.maximum(floor, lo), hi


def interval_score(lo, hi, y):
    return (hi - lo) + (2 / ALPHA) * (max(0.0, lo - y) + max(0.0, y - hi))


# ---------- evaluation (nested leave-one-out for the 9, full fit for the independents) ----------
def tests(sites):
    out = [(s, s["measured"]) for s in sites]
    ce5 = next(s for s in sites if s["name"] == "Chang'e-5")
    out.insert(10, (dict(ce5, name="Chang'e-5 (Zhang 2024)"), 11.2))
    return out


def evaluate(sites, variant, floor):
    central, rule, floor_on = variant
    cal = [s for s in sites if s["fit"]]
    f_ref = float(np.mean([s["fn"] for s in cal[:6]]))
    rows = []
    for s, y in tests(sites):
        train = [c for c in cal if c["name"] != s["name"]] if s["fit"] else cal
        fits = {k: Fit(k, train, f_ref) for k in "AB"}
        sd_t = sd_tio2([x for x in sites if x["name"] != s["name"]], fits[central].dbar)
        c, lo, hi = (float(v) for v in bands(rule, central, fits, s["tMap"], s["fn"], s["lp"], sd_t,
                                             floor if floor_on else 0.0))
        rows.append({"site": s["name"], "measured": y, "central": round(c, 2), "low": round(lo, 2),
                     "high": round(hi, 2), "inside": bool(lo <= y <= hi),
                     "intervalScore": round(interval_score(lo, hi, y), 2)})
    n_in = sum(r["inside"] for r in rows)
    return {"rows": rows, "coverage": f"{n_in}/{len(rows)}",
            "coverageCalibrationLoo": f"{sum(r['inside'] for r in rows[:9])}/9",
            "coverageIndependent": f"{sum(r['inside'] for r in rows[9:])}/3",
            "meanIntervalScore": round(float(np.mean([r["intervalScore"] for r in rows])), 2),
            "meanWidth": round(float(np.mean([r["high"] - r["low"] for r in rows])), 2)}


# ---------- grids ----------
def write_tif(path, a, ppd):
    ds = gdal.GetDriverByName("GTiff").Create(str(path), a.shape[1], a.shape[0], 1, gdal.GDT_Float32,
                                              ["COMPRESS=DEFLATE", "PREDICTOR=3", "TILED=YES"])
    ds.SetGeoTransform((-180, 1 / ppd, 0, 90, 0, -1 / ppd))
    ds.SetProjection(_srs())
    ds.GetRasterBand(1).SetNoDataValue(float("nan"))
    ds.GetRasterBand(1).WriteArray(a.astype(np.float32))
    ds = None


def _srs():
    from osgeo import osr
    s = osr.SpatialReference()
    s.ImportFromProj4(MOON_LL)
    return s.ExportToWkt()


def to_grid(a, k=4):
    """16 ppd -> 0.25 deg by block mean, as Int16 x 0.01 like data/grids."""
    g = np.nanmean(a.reshape(a.shape[0] // k, k, a.shape[1] // k, k), axis=(1, 3))
    q = np.where(np.isfinite(g), np.round(g / 0.01), GRID_NODATA)
    return np.clip(q, -32767, 32767).astype("<i2"), g


def tonnes_all(layers, lat):
    gt = (-180, 1 / he3.PPD, 0, 90, 0, -1 / he3.PPD)
    h = layers["he3"].shape[0]
    edges = gt[3] + np.arange(h + 1) * gt[5]
    area = (inventory.MOON_RADIUS_M ** 2 * np.radians(gt[1])
            * np.abs(np.sin(np.radians(edges[:-1])) - np.sin(np.radians(edges[1:]))))[:, None]
    kg = 1e-9 * inventory.DENSITY_KG_M3 * inventory.DEPTH_M * area
    polar = np.abs(lat) > m.UNCONSTRAINED_ABOVE_LAT
    return {k: {"all": inventory.tonnes(v, kg), "below70": inventory.tonnes(v, kg, ~polar)}
            for k, v in layers.items()}, kg


def run():
    OUT.mkdir(parents=True, exist_ok=True)
    lat = (90 - (np.arange(180 * he3.PPD) + 0.5) / he3.PPD)[:, None]
    lon = (-180 + (np.arange(360 * he3.PPD) + 0.5) / he3.PPD)[None, :]
    t, lp_w, quality = he3.tio2_composite({"tio2": WORK / "tio2_64.tif"}, lat)
    sites = site_table(t, lp_w)
    cal = [s for s in sites if s["fit"]]
    f_ref = float(np.mean([s["fn"] for s in cal[:6]]))
    fits = {k: Fit(k, cal, f_ref) for k in "AB"}
    floor = floor_value([s["measured"] for s in sites] + [11.2])
    sd_t = {k: sd_tio2(sites, fits[k].dbar) for k in "AB"}

    variants = {"LHA-1.1 (A, R1, floor 0)": ("A", "R1", False), "B, R1, floor": ("B", "R1", True),
                "B, R2, floor": ("B", "R2", True), "A, R2, floor": ("A", "R2", True),
                "A, R1, floor": ("A", "R1", True)}
    ev = {k: evaluate(sites, v, floor) for k, v in variants.items()}
    # pre-registered choices
    ind = {k: float(np.mean([abs(r["central"] - r["measured"]) for r in ev[f"{k}, R2, floor"]["rows"][9:]]))
           for k in "AB"}
    keep_a = fits["A"].loo <= fits["B"].loo - 0.1 or ind["A"] <= ind["B"] - 1.0
    central = "A" if keep_a else "B"
    rule = "R2" if ev["B, R2, floor"]["meanIntervalScore"] <= ev["B, R1, floor"]["meanIntervalScore"] else "R1"

    fn = m.fluence(lat, lon)
    c, lo, hi = bands(rule, central, fits, t, fn, lp_w, sd_t[central], floor)
    alt = "B" if central == "A" else "A"
    layers = {"he3": c, "he3_low": lo, "he3_high": hi, "he3_alt_" + alt.lower(): fits[alt].predict(t, fn)}
    # LHA-1.1 grids for the comparison of totals
    cal11 = lha11_calibration()
    old = {k: gdal.Open(str(p)).ReadAsArray().astype(np.float64) for k, p in LHA11_PATHS.items()}
    tons, kg = tonnes_all(layers, lat)
    tons11, _ = tonnes_all(old, lat)
    # alternative-A totals with its own band (same rule)
    ca, la, ha = bands(rule, "A", fits, t, fn, lp_w, sd_t["A"], floor)
    tonsA, _ = tonnes_all({"he3": ca, "he3_low": la, "he3_high": ha}, lat)
    # TiO2 sensitivity: Apollo 17 mare-soil value instead of the site average
    alt17 = [dict(s, tSample=8.4) if s["name"] == "Apollo 17" else s for s in sites]
    sens17 = evaluate(alt17, ("B", "R2", True), floor)
    # intercept sensitivity of the central total (slope fixed), over the leave-one-out refits
    a_loo = [Fit(central, [x for x in cal if x["name"] != s["name"]], f_ref).coef[0] for s in cal]
    per_a = inventory.tonnes(np.broadcast_to(fits[central].scale(fn), c.shape), kg)
    icpt = [round(tons["he3"]["all"] + (a - fits[central].coef[0]) * per_a) for a in (min(a_loo), max(a_loo))]

    for k, a in {**layers, "he3_quality": quality}.items():
        write_tif(OUT / f"{k}_16.tif", a, he3.PPD)
        q, g = to_grid(a)
        (OUT / f"{k}.i16").write_bytes(q.tobytes())
        write_tif(OUT / f"{k}.tif", g, 4)

    site_out = []
    for s in sites:
        r = {k: (round(v, 3) if isinstance(v, float) else v) for k, v in s.items()}
        for key, arr in (("central", c), ("low", lo), ("high", hi), ("alt", layers["he3_alt_" + alt.lower()])):
            r[key] = round(cb.sample(arr, he3.PPD, s["lat"], s["lon"]), 2)
        r["inside"] = bool(r["low"] <= s["measured"] <= r["high"])
        site_out.append(r)
    res = {
        "id": VERSION, "status": "candidate, not published", "date": "2026-12-20",
        "central": central, "alternative": alt, "rangeRule": rule, "floorPpb": floor,
        "floorParts": FLOOR_PARTS, "z": Z90,
        "fits": {k: {"coef": [round(float(v), 4) for v in f.coef], "r2": round(f.r2, 3), "rmse": round(f.rmse, 3),
                     "looRmse": round(f.loo, 3), "looRmseSampleTio2": round(f.loo_true, 3),
                     "meanDeltaTio2Calibration": round(f.dbar, 3), "sdTio2": round(sd_t[k], 3)}
                 for k, f in fits.items()},
        "fRef": round(f_ref, 4), "independentMaeR2": {k: round(v, 2) for k, v in ind.items()},
        "sampleTio2Source": SAMPLE_TIO2_SOURCE, "sites": site_out, "evaluation": ev,
        "sensitivityApollo17Mare": {k: sens17[k] for k in ("coverage", "meanIntervalScore", "meanWidth")},
        "tonnesTop3m": {"candidate": tons, "candidateAltA": tonsA, "lha11": tons11,
                        "interceptSensitivity": icpt},
        "medianPpb": {name: round(float(np.nanmedian(np.concatenate(
            [c[np.ix_((lat[:, 0] >= s_) & (lat[:, 0] <= n_), (lon[0] >= w_) & (lon[0] <= e_))].ravel()
             for s_, n_, w_, e_ in boxes]))), 2) for name, boxes in inventory.REGIONS.items()},
        "lha11Fit": {k: cal11[k] for k in ("A", "B")},
        "files": sorted(p.name for p in OUT.glob("*") if p.suffix in (".tif", ".i16")),
        "grid": "i16: 1440 x 720 Int16 LE, value = raw x 0.01, nodata -32768, same indexing as data/grids",
    }
    (OUT / "candidate.json").write_text(json.dumps(res, indent=2) + "\n")
    print(json.dumps({k: res[k] for k in ("central", "rangeRule", "floorPpb", "fits", "independentMaeR2",
                                          "tonnesTop3m", "medianPpb")}, indent=1))
    for k, v in ev.items():
        print(k, v["coverage"], v["coverageCalibrationLoo"], v["coverageIndependent"], v["meanIntervalScore"],
              v["meanWidth"])


# ---------- fine nearside (400 m) ----------
def fine(out=OUT, width=None, contain_a=False, version=VERSION):
    """Candidate rule on the he3_fine box without new inputs: T and the Lunar Prospector share are
    recovered exactly from the LHA-1.1 fine rasters (A is invertible in T; high - max(A, B, C) - w = L).
    width: band widening in ppb (default: LOO RMSE of the central); contain_a: low = min(A, low) (R1b)."""
    from . import he3_fine as hf
    res = json.loads((out / "candidate.json").read_text())
    cal11 = lha11_calibration()
    a11, b11, w11 = cal11["A"]["coef"], cal11["B"]["coef"], cal11["rangeWidenPpb"]
    central, rule, floor = res["central"], res["rangeRule"], res["floorPpb"]
    fit = {k: res["fits"][k]["coef"] for k in "AB"}
    w = res["fits"][central]["looRmse"] if width is None else width
    assert rule in ("R1", "R1b"), "fine candidate implements the adopted rule R1 only"
    dst = out / "fine"
    dst.mkdir(exist_ok=True)
    src = {k: gdal.Open(str(LHA11_FINE[k])) for k in ("he3_fine", "he3_fine_high")}
    ref = src["he3_fine"]
    names = ("he3_fine", "he3_fine_low", "he3_fine_high", "he3_fine_alt_a")
    outs = {}
    for n in names:
        d = gdal.GetDriverByName("GTiff").Create(str(dst / f"{n}.tif"), ref.RasterXSize, ref.RasterYSize, 1,
                                                 gdal.GDT_Float32, ["COMPRESS=DEFLATE", "PREDICTOR=3", "TILED=YES",
                                                                    "BIGTIFF=IF_SAFER"])
        d.SetGeoTransform(ref.GetGeoTransform())
        d.SetProjection(ref.GetProjection())
        d.GetRasterBand(1).SetNoDataValue(float("nan"))
        outs[n] = d
    wpx, hpx = ref.RasterXSize, ref.RasterYSize
    lon = (hf.BOX[0] + (np.arange(wpx) + 0.5) / hf.PPD)[None, :]
    sums = {n: [0.0, 0] for n in names}
    for y0 in range(0, hpx, hf.ROWS):
        n_ = min(hf.ROWS, hpx - y0)
        a_old = src["he3_fine"].GetRasterBand(1).ReadAsArray(0, y0, wpx, n_).astype(np.float64)
        h_old = src["he3_fine_high"].GetRasterBand(1).ReadAsArray(0, y0, wpx, n_).astype(np.float64)
        lat = (hf.BOX[3] - (y0 + np.arange(n_) + 0.5) / hf.PPD)[:, None]
        fn = m.fluence(lat, lon)
        t = np.maximum((a_old * cal11["fRef"] / fn - a11[0]) / a11[1], 0.3)
        env11 = np.maximum.reduce([a_old, m.model_b(b11, t), m.model_b(m.DING, t)])
        lp = np.clip(h_old - env11 - w11, 0, 1)
        a_new = (fit["A"][0] + fit["A"][1] * t) * fn / res["fRef"]
        b_new = fit["B"][0] + fit["B"][1] * t
        c_new = m.model_b(m.DING, t)
        stack = np.stack([a_new, b_new, c_new])
        cen = b_new if central == "B" else a_new
        low = np.maximum(floor, stack.min(0) - w - lp)
        vals = {"he3_fine": cen, "he3_fine_low": np.minimum(a_new, low) if contain_a else low,
                "he3_fine_high": stack.max(0) + w + lp, "he3_fine_alt_a": a_new}
        for k, v in vals.items():
            keep = np.isfinite(a_old) & (np.abs(lat) <= m.UNCONSTRAINED_ABOVE_LAT)
            v = np.where(keep, np.round(v, 2), np.nan).astype(np.float32)
            outs[k].GetRasterBand(1).WriteArray(v, 0, y0)
            sums[k][0] += float(np.nansum(v)); sums[k][1] += int(np.isfinite(v).sum())
    outs = None
    meta = {"id": version + " fine", "box": hf.BOX, "ppd": hf.PPD,
            "method": "T and LP share inverted from data/work/he3_fine*_76.tif (LHA-1.1), candidate rule applied",
            "meanPpb": {k: round(s / c, 3) for k, (s, c) in sums.items()},
            "caveat": "same candidate model on 400 m TiO2; the uncertainty is not smaller"}
    (dst / "fine.json").write_text(json.dumps(meta, indent=2) + "\n")
    print(json.dumps(meta, indent=1))
