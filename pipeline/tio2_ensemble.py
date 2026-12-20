"""Station-calibrated TiO2 ensemble (rules pre-registered in decisions/log.md, 2026-12-20, "TiO2 ensemble").

Run: pipeline/.venv/bin/python -m pipeline tio2 [fetch|products|all]
- fetch:    downloads (tio2_fetch.py)
- products: build each product's src / 0.25 deg / 1/76 deg rasters (tio2_products.py)
- all:      sample products at the stations, per-product linear correction, nested leave-one-site-out (LOSO)
            weights and sigma, scores incl. Chang'e-5 / Chang'e-6 (never fitted) -> data/tio2/ensemble.json
            then data/tio2/ensemble_tio2{,_sigma}.tif (0.25 deg) and, if rule 8 allows, *_76.tif (nearside box)
"""
import csv
import json
import math
import numpy as np
from osgeo import gdal
from . import calibrate, tio2_products as tp
from .candidate_lha12 import SAMPLE_TIO2, SAMPLE_TIO2_SOURCE
from .config import DATA, MOON_RADIUS_M, WORK

gdal.UseExceptions()
OUT = DATA / "tio2"
STATIONS = DATA / "calibration" / "stations.csv"
SITE_KM = 50.0                 # stations closer than this form one landing site (rule 2)
MIN_SITES = 6                  # a product needs this many fitting sites to enter the ensemble (rule 4)
R_MIN_KM = 3.0                 # disc radius floor (rule 3)
HELD_OUT = [{"site": "Chang'e-5", "lat": 43.06, "lon": -51.92, "tio2": 5.00,
             "source": "Li, C. et al. (2022) Natl Sci. Rev. 9, nwab188, Table 1 (XRF bulk soil)"},
            {"site": "Chang'e-6", "lat": -41.6, "lon": -153.98, "tio2": 2.7,
             "source": "Li, C. et al. (2024) Natl Sci. Rev. 11, nwae328, Table 2 (two scooped soils)"}]


def km(lat1, lon1, lat2, lon2):
    p1, p2, dl = map(math.radians, (lat1, lat2, lon2 - lon1))
    c = math.sin(p1) * math.sin(p2) + math.cos(p1) * math.cos(p2) * math.cos(dl)
    return MOON_RADIUS_M / 1000 * math.acos(max(-1.0, min(1.0, c)))


def load_stations():
    """Fitting set: data/calibration/stations.csv if present, else the 9 site averages. Stations within
    SITE_KM of Chang'e-5/6 are dropped; stations within SITE_KM of each other share a site (single linkage)."""
    rows = []
    if STATIONS.exists():
        with open(STATIONS) as f:
            for r in csv.DictReader(f):
                if r.get("held_out", "no").strip().lower() in ("yes", "true", "1"):
                    continue
                try:
                    lat, lon, t = float(r["lat"]), float(r["lon"]), float(r["sample_tio2"])
                except (KeyError, TypeError, ValueError):
                    continue
                rows.append({"lat": lat, "lon": (lon + 180) % 360 - 180, "tio2": t, "label": r.get("site", ""),
                             "station": r.get("station", ""),
                             "posKm": float(r.get("position_uncertainty_km") or 0)})
        source = str(STATIONS.relative_to(DATA.parent))
    if not rows:
        rows = [{"lat": la, "lon": lo, "tio2": SAMPLE_TIO2[n], "label": n, "station": "site average"}
                for n, la, lo, _ in calibrate.SITES]
        source = SAMPLE_TIO2_SOURCE
    rows = [r for r in rows if all(km(r["lat"], r["lon"], h["lat"], h["lon"]) > SITE_KM for h in HELD_OUT)]
    group = list(range(len(rows)))                       # union-find, single linkage
    def root(i):
        while group[i] != i:
            i = group[i]
        return i
    for i in range(len(rows)):
        for j in range(i):
            same = rows[i]["label"] and rows[i]["label"] == rows[j]["label"]
            if same or km(rows[i]["lat"], rows[i]["lon"], rows[j]["lat"], rows[j]["lon"]) <= SITE_KM:
                group[root(i)] = root(j)
    names = {}
    for i, r in enumerate(rows):
        g = root(i)
        names.setdefault(g, rows[g]["label"] or f"site {len(names) + 1}")
        r["site"] = names[g]
    return rows, source


# --- sampling --------------------------------------------------------------------------------------

def sample_disc(path, lat, lon, r_km):
    """Mean of valid pixels whose centres lie within r_km of the point (small-disc approximation)."""
    ds = gdal.Open(str(path))
    gt = ds.GetGeoTransform()
    dlat = r_km / (MOON_RADIUS_M / 1000 * math.pi / 180)
    dlon = dlat / max(math.cos(math.radians(lat)), 0.05)
    c0, c1 = int((lon - dlon - gt[0]) / gt[1]), int((lon + dlon - gt[0]) / gt[1]) + 1
    r0, r1 = int((lat + dlat - gt[3]) / gt[5]), int((lat - dlat - gt[3]) / gt[5]) + 1
    c0, r0 = max(c0, 0), max(r0, 0)
    c1, r1 = min(c1, ds.RasterXSize), min(r1, ds.RasterYSize)
    if c1 <= c0 or r1 <= r0:
        return float("nan")
    a = ds.GetRasterBand(1).ReadAsArray(c0, r0, c1 - c0, r1 - r0).astype(np.float64)
    nd = ds.GetRasterBand(1).GetNoDataValue()
    if nd is not None and not math.isnan(nd):
        a[a == nd] = np.nan
    la = gt[3] + (np.arange(r0, r1) + 0.5) * gt[5]
    lo = gt[0] + (np.arange(c0, c1) + 0.5) * gt[1]
    d = np.hypot((la[:, None] - lat) / dlat, (lo[None, :] - lon) / dlon)
    v = a[d <= 1]
    v = v[np.isfinite(v)]
    return float(v.mean()) if v.size else float("nan")


def sample_bilinear(path, lat, lon):
    ds = gdal.Open(str(path))
    gt = ds.GetGeoTransform()
    x, y = (lon - gt[0]) / gt[1] - 0.5, (lat - gt[3]) / gt[5] - 0.5
    x0, y0 = int(math.floor(x)), int(math.floor(y))
    if x0 < 0 or y0 < 0 or x0 + 2 > ds.RasterXSize or y0 + 2 > ds.RasterYSize:
        return float("nan")
    a = ds.GetRasterBand(1).ReadAsArray(x0, y0, 2, 2).astype(np.float64)
    fx, fy = x - x0, y - y0
    w = np.array([[(1 - fx) * (1 - fy), fx * (1 - fy)], [(1 - fx) * fy, fx * fy]])
    ok = np.isfinite(a)
    return float((a * w)[ok].sum() / w[ok].sum()) if ok.any() else float("nan")


def pixel_km(path):
    gt = gdal.Open(str(path)).GetGeoTransform()
    return abs(gt[5]) * MOON_RADIUS_M / 1000 * math.pi / 180


def station_values(products, pts, scale):
    """{product: array of values at pts}; scale 'native' = disc on src (rule 3), 'g4' = bilinear on 0.25 deg."""
    out = {}
    for k, p in products.items():
        if scale == "g4":
            out[k] = np.array([sample_bilinear(p["g4"], s["lat"], s["lon"]) for s in pts])
        elif p.get("point"):
            out[k] = np.array([sample_bilinear(p["src"], s["lat"], s["lon"]) for s in pts])
        else:
            r = max(R_MIN_KM, 1.5 * pixel_km(p["src"]))
            out[k] = np.array([sample_disc(p["src"], s["lat"], s["lon"], max(r, s.get("posKm", 0)))
                               for s in pts])
    return out


def blend_values(pts):
    """The LHA-1.2 TiO2 input (WAC + Lunar Prospector blend, 16 ppd, 3 x 3 cell mean) at the points."""
    from .layers import he3
    lat = (90 - (np.arange(180 * he3.PPD) + 0.5) / he3.PPD)[:, None]
    t, _, _ = he3.tio2_composite({"tio2": WORK / "tio2_64.tif"}, lat)
    return np.array([calibrate.sample(t, he3.PPD, s["lat"], s["lon"]) for s in pts]), t


# --- fitting ---------------------------------------------------------------------------------------

def fit_line(x, y):
    ok = np.isfinite(x) & np.isfinite(y)
    if ok.sum() < 3 or np.ptp(x[ok]) == 0:
        return None
    return np.polyfit(x[ok], y[ok], 1)        # slope, intercept


def ensemble_point(vals, coefs, weights):
    """Weighted mean of corrected product values (one point); also the weighted variance between them."""
    num = den = 0.0
    parts = []
    for k, w in weights.items():
        v = vals.get(k, np.nan)
        if coefs.get(k) is None or not np.isfinite(v):
            continue
        c = max(0.0, float(np.polyval(coefs[k], v)))
        num += w * c
        den += w
        parts.append((w, c))
    if den == 0:
        return float("nan"), float("nan")
    m = num / den
    return m, sum(w * (c - m) ** 2 for w, c in parts) / den


def fold_model(V, y, sites, keep, names):
    """Corrections, inverse-LOSO-MSE weights and s0 from the sites in keep only (one outer fold)."""
    coefs = {k: fit_line(V[k][keep], y[keep]) for k in names}
    kept_sites = sorted(set(sites[keep]))
    loo = {k: np.full(len(y), np.nan) for k in names}
    for s in kept_sites:
        inner = keep & (sites != s)
        test = keep & (sites == s)
        for k in names:
            c = fit_line(V[k][inner], y[inner])
            if c is not None:
                loo[k][test] = np.polyval(c, V[k][test]).clip(0)
    weights, mse = {}, {}
    for k in names:
        ok = keep & np.isfinite(loo[k])
        n_sites = len(set(sites[ok]))
        if coefs[k] is None or n_sites < MIN_SITES:
            continue
        mse[k] = float(np.mean((loo[k][ok] - y[ok]) ** 2))
        weights[k] = 1.0 / max(mse[k], 1e-3)
    # s0 from inner LOSO ensemble residuals: mean(r^2 / (s0^2 + v)) = 1
    r2, var = [], []
    for i in np.where(keep)[0]:
        m, v = ensemble_point({k: loo[k][i] for k in names}, {k: np.array([1.0, 0.0]) for k in names}, weights)
        if np.isfinite(m):
            r2.append((m - y[i]) ** 2)
            var.append(v)
    s0 = solve_s0(np.array(r2), np.array(var))
    return {"coefs": coefs, "weights": weights, "mse": mse, "s0": s0}


def solve_s0(r2, var):
    if len(r2) == 0:
        return float("nan")
    f = lambda s: np.mean(r2 / (s * s + var + 1e-9)) - 1
    if f(0.0) <= 0:
        return 0.0
    lo, hi = 0.0, 50.0
    for _ in range(80):
        mid = (lo + hi) / 2
        lo, hi = (mid, hi) if f(mid) > 0 else (lo, mid)
    return hi


def evaluate(V, y, sites, names, held_vals, held_y):
    """Nested LOSO for every product (raw and corrected) and the ensemble; held-out tests with the full fit."""
    n = len(y)
    pred = {k: np.full(n, np.nan) for k in names}
    ens, ens_sd = np.full(n, np.nan), np.full(n, np.nan)
    for s in sorted(set(sites)):
        keep, test = sites != s, sites == s
        fm = fold_model(V, y, sites, keep, names)
        for k in names:
            c = fit_line(V[k][keep], y[keep])
            if c is not None:
                pred[k][test] = np.polyval(c, V[k][test]).clip(0)
        for i in np.where(test)[0]:
            m, v = ensemble_point({k: V[k][i] for k in names}, fm["coefs"], fm["weights"])
            ens[i], ens_sd[i] = m, math.sqrt(fm["s0"] ** 2 + v) if np.isfinite(m) else np.nan
    full = fold_model(V, y, sites, np.ones(n, bool), names)

    def score(p, t):
        ok = np.isfinite(p)
        e = p[ok] - t[ok]
        if not ok.any():
            return {"n": 0, "sites": 0, "rmse": None, "bias": None, "siteRmse": None}
        es = [float(np.mean(e[sites[ok] == g])) for g in sorted(set(sites[ok]))]   # each site counted once
        return {"n": int(ok.sum()), "sites": len(es), "rmse": round(float(np.sqrt(np.mean(e ** 2))), 3),
                "bias": round(float(e.mean()), 3), "siteRmse": round(float(np.sqrt(np.mean(np.square(es)))), 3)}

    res = {"products": {}, "ensemble": {}}
    for k in names:
        res["products"][k] = {"raw": score(V[k], y), "looCorrected": score(pred[k], y),
                              "coef": None if full["coefs"][k] is None else [round(float(c), 4) for c in full["coefs"][k]],
                              "weight": round(full["weights"].get(k, 0.0) / max(sum(full["weights"].values()), 1e-9), 3),
                              "held": {}}
    z = (ens - y) / ens_sd
    ok = np.isfinite(z)
    res["ensemble"] = {"loo": score(ens, y), "s0": round(full["s0"], 3),
                       "cover1": f"{int((np.abs(z[ok]) <= 1).sum())}/{int(ok.sum())}",
                       "cover1645": f"{int((np.abs(z[ok]) <= 1.645).sum())}/{int(ok.sum())}",
                       "perSite": {s: {"obs": round(float(y[sites == s].mean()), 2),
                                       "loo": round(float(np.nanmean(ens[sites == s])), 2),
                                       "sigma": round(float(np.nanmean(ens_sd[sites == s])), 2)} for s in sorted(set(sites))},
                       "held": {}}
    for j, h in enumerate(HELD_OUT):
        vals = {k: held_vals[k][j] for k in names}
        for k in names:
            c = full["coefs"][k]
            res["products"][k]["held"][h["site"]] = {
                "raw": round(float(vals[k]), 2) if np.isfinite(vals[k]) else None,
                "corrected": round(float(max(0, np.polyval(c, vals[k]))), 2) if c is not None and np.isfinite(vals[k]) else None}
        m, v = ensemble_point(vals, full["coefs"], full["weights"])
        sd = math.sqrt(full["s0"] ** 2 + v) if np.isfinite(m) else float("nan")
        res["ensemble"]["held"][h["site"]] = {"obs": held_y[j], "pred": round(m, 2), "err": round(m - held_y[j], 2),
                                              "sigma": round(sd, 2), "z": round((m - held_y[j]) / sd, 2) if sd else None}
    return res, full


def fit(scale="native", only=None):
    products = tp.build()
    if only:
        products = {k: v for k, v in products.items() if k in only}
    pts, source = load_stations()
    names = list(products)
    V = station_values(products, pts, scale)
    y = np.array([p["tio2"] for p in pts])
    sites = np.array([p["site"] for p in pts])
    held_V = station_values(products, HELD_OUT, scale)
    res, full = evaluate(V, y, sites, names, held_V, [h["tio2"] for h in HELD_OUT])
    b, _ = blend_values(pts)
    hb, _ = blend_values(HELD_OUT)
    V2 = {"lha12_blend": b}
    r2, _ = evaluate(V2, y, sites, ["lha12_blend"], {"lha12_blend": hb}, [h["tio2"] for h in HELD_OUT])
    res["reference"] = r2["products"]["lha12_blend"]
    res.update({"scale": scale, "stationSource": source, "nStations": len(pts), "nSites": len(set(sites)),
                "heldOut": HELD_OUT, "stations": [dict(p, **{k: (round(float(V[k][i]), 2) if np.isfinite(V[k][i]) else None)
                                                             for k in names}) for i, p in enumerate(pts)]})
    return res, full, products


# --- grids -----------------------------------------------------------------------------------------

def write_grid(products, full, key, path_mean, path_sd, rows=760):
    names = [k for k in full["weights"] if key in products[k]]
    if not names:
        return None
    ref = gdal.Open(str(products[names[0]][key]))
    w, h = ref.RasterXSize, ref.RasterYSize
    drv = gdal.GetDriverByName("GTiff")
    dsts = []
    for p in (path_mean, path_sd):
        d = drv.Create(str(p), w, h, 1, gdal.GDT_Float32, ["TILED=YES", "COMPRESS=DEFLATE", "PREDICTOR=3", "BIGTIFF=IF_SAFER"])
        d.SetGeoTransform(ref.GetGeoTransform())
        d.SetProjection(ref.GetProjection())
        d.GetRasterBand(1).SetNoDataValue(float("nan"))
        dsts.append(d)
    srcs = {k: gdal.Open(str(products[k][key])) for k in names}
    for y0 in range(0, h, rows):
        n = min(rows, h - y0)
        num = np.zeros((n, w)); den = np.zeros((n, w)); sq = np.zeros((n, w))
        cs = {}
        for k in names:
            a = srcs[k].GetRasterBand(1).ReadAsArray(0, y0, w, n).astype(np.float64)
            c = np.clip(np.polyval(full["coefs"][k], a), 0, None)
            ok = np.isfinite(c)
            cs[k] = (c, ok)
            num[ok] += full["weights"][k] * c[ok]
            den[ok] += full["weights"][k]
        with np.errstate(invalid="ignore", divide="ignore"):
            m = num / den
            for k in names:
                c, ok = cs[k]
                sq[ok] += full["weights"][k] * (c[ok] - m[ok]) ** 2
            sd = np.sqrt(full["s0"] ** 2 + sq / den)
        m[den == 0] = np.nan
        sd[den == 0] = np.nan
        dsts[0].GetRasterBand(1).WriteArray(m.astype(np.float32), 0, y0)
        dsts[1].GetRasterBand(1).WriteArray(sd.astype(np.float32), 0, y0)
    dsts = None
    return path_mean, path_sd


def run(step="all"):
    OUT.mkdir(parents=True, exist_ok=True)
    if step == "fetch":
        from . import tio2_fetch
        tio2_fetch.run()
        return
    if step == "products":
        tp.build()
        return
    res, fulls = {}, {}
    fine_names = [k for k, v in tp.build().items() if "g76" in v]
    for scale, only in (("native", None), ("g4", None), ("fine", fine_names)):
        r, full, products = fit("g4" if scale == "g4" else "native", only)
        res[scale], fulls[scale] = r, full
        print(scale, json.dumps(r["ensemble"]["loo"]), json.dumps(r["ensemble"]["held"]), flush=True)
    res["fineRule"] = {"fineLooRmse": res["fine"]["ensemble"]["loo"]["rmse"],
                       "coarseLooRmse": res["g4"]["ensemble"]["loo"]["rmse"]}
    res["fineRule"]["written"] = res["fineRule"]["fineLooRmse"] <= res["fineRule"]["coarseLooRmse"]
    (OUT / "ensemble.json").write_text(json.dumps(res, indent=1, default=float))
    if step in ("all", "grids"):
        products = tp.build()
        write_grid(products, fulls["g4"], "g4", OUT / "ensemble_tio2.tif", OUT / "ensemble_tio2_sigma.tif")
        if res["fineRule"]["written"]:      # rule 8
            write_grid(products, fulls["fine"], "g76", OUT / "ensemble_tio2_76.tif", OUT / "ensemble_tio2_sigma_76.tif")
