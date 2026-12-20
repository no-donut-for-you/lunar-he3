"""LHA-1.3 amendment R1 (not published). Rules: decisions/log.md, 2026-12-20, "LHA-1.3 amendment R1", committed
alone (a403970) before this ran. Implements research/lha-1.3-review.md items 1 to 17.

- Truth T*v2: cleaned rows, analysis weights at single-station sites, Luna 20 = Eugster 1975 bulk, Bern rows,
  sigma_truth per site; Hubner lab-offset and Apollo 11 = 10084 only as sensitivities.
- He-3 central = between-site (Mundlak) relation; REML random intercept as a structural term in the range.
- TiO2 ensemble rebuilt with WAC 1.0 = no data, s0 with sites counted once, Clementine disc enlarged by its offset.
- Gate on the product published: g4 values at all sites (global grid, inventory) and fine values (nearside box),
  against LHA-1.2 and the LHA-1.2 form refitted on T*v2.
Release check (research/lha-1.3-review.md, "R1 decision", required change 1): the whole gate is rerun with the
Shorty glass (Apollo 17 orange soil 74220, and the 74001/74002 core, already out as cores) removed from the He-3 fit
set (earlier rules 3 and 4); it lands in candidate.json `sensitivityNoShortyGlass` and must pass (a), (b), (c).
Writes only data/candidate/lha-1.3-r1/. Run: pipeline/.venv/bin/python -m pipeline.candidate_lha13_r1 [fine]
"""
import csv
import json
import math
import re
import sys
import numpy as np
from osgeo import gdal
from . import calibrate as cb, he3_model as m, inventory, mi_fill as mf, tio2_products as tp
from . import candidate_lha12 as v1, candidate_lha12_v2 as v2, candidate_lha13 as C, tio2_ensemble as te
from .calibration_analysis import read, fnum
from .config import DATA, WORK
from .layers import he3

gdal.UseExceptions()
OUT = DATA / "candidate" / "lha-1.3-r1"
TOUT = OUT / "tio2"
PROD = DATA / "tio2" / "products"
CAL = DATA / "calibration"
VERSION = "LHA-1.3-R1-candidate"
Z = C.Z
APOLLO, SITES9 = C.APOLLO, C.SITES9
SLYUTA = C.SLYUTA
CE5_SPAN = C.CE5_SPAN
TESTS = SITES9 + ["Chang'e-6", "Chang'e-5"]
DROP_AVG = re.compile(r"average of runs|not an independent analysis", re.I)
DROP_LAB = re.compile(r"no discrimination correction", re.I)
HUBNER = "Hubner, Kirsten and Kiko 1975"
PX76_KM = te.MOON_RADIUS_M / 1000 * math.pi / 180 / 76
RNG_SEED = 20261220
NO_SHORTY = ("74220", "74001", "74002")   # Apollo 17 Shorty orange/black glass: soil 74220 and the 74001/2 core
FIT_EXCLUDE = ()                          # samples left out of the He-3 fit set (sensitivity runs only)
BOX = (-90, -60, 90, 60)                  # nearside box, west south east north


# ---------------------------------------------------------------- truth T*v2 (R1 items 1 to 7)
def rows_r1():
    keep, dropped = [], []
    for r in read(CAL / "samples.csv"):
        h = fnum(r["he3_ppb"])
        if r["is_bulk"] != "yes" or h is None or r["material"] not in ("soil", "core", "trench"):
            continue
        why = "average row" if DROP_AVG.search(r["notes"]) else "lab flag" if DROP_LAB.search(r["notes"]) else None
        if why:
            dropped.append({"row": r["row_id"], "sample": r["sample_id"], "site": r["mission"], "he3": h,
                            "paper": r["paper"][:60], "reason": why})
        else:
            keep.append(r)
    return keep, dropped


def samples_r1(rows, hubner_factor=1.0):
    by = {}
    for r in rows:
        h = fnum(r["he3_ppb"]) / (hubner_factor if r["paper"].startswith(HUBNER) else 1.0)
        proxy = "proxy" in r["chem_source"]
        section = (r["depth_cm"] or f"split {r['split']}") if r["material"] == "core" else ""
        key = (r["mission"], r["soil_id"] or r["sample_id"], section)
        d = by.setdefault(key, dict(site=r["mission"], sample=key[1], station=r["station"], material=r["material"],
                                    tio2=None if proxy else fnum(r["tio2_wt"]), he3=[], papers=[]))
        d["he3"].append(h)
        d["papers"].append(r["paper"])
    for d in by.values():
        d["n"] = len(d["he3"])
        d["he3_all"] = d["he3"]
        d["he3"] = float(np.mean(d["he3"]))
    return list(by.values())


def surface(samples, sites):
    return [x for x in samples if x["site"] in sites and x["material"] in ("soil", "trench")]


def truth_r1(samples, a11_only=False, weight_all=False):
    st = {r["station_key"]: r for r in read(CAL / "stations.csv")}
    by = {}
    for x in surface(samples, APOLLO + ["Luna 20"]):
        if a11_only and x["site"] == "Apollo 11" and x["sample"] != "10084":
            continue
        by.setdefault((x["site"], x["station"]), []).append(x)
    n_st = {s: len({k for k in by if k[0] == s}) for s in APOLLO + ["Luna 20"]}
    station_val, n_an = {}, {}
    for k, xs in by.items():
        w = np.array([x["n"] for x in xs], float) if (n_st[k[0]] == 1 or weight_all) else np.ones(len(xs))
        station_val[k] = float(np.sum(w * [x["he3"] for x in xs]) / w.sum())
        n_an[k[0]] = n_an.get(k[0], 0) + sum(x["n"] for x in xs)
    tv, pts = {}, {}
    for s in SITES9 + ["Chang'e-5", "Chang'e-6"]:
        keys = sorted(k for k in station_val if k[0] == s)
        if keys:
            tv[s] = float(np.mean([station_val[k] for k in keys]))
            pts[s] = [point(st, s, k[1]) for k in keys]
        else:
            if s in SLYUTA:
                tv[s] = SLYUTA[s]
            pts[s] = [point(st, s, "lander")]
            n_st[s] = 1
            n_an.setdefault(s, 1)
    ce6 = [x for x in samples if x["site"] == "Chang'e-6"]
    tv["Chang'e-6"] = float(np.mean([x["he3"] for x in ce6]))
    n_an["Chang'e-6"] = sum(x["n"] for x in ce6)
    station_val = {k: v for k, v in station_val.items() if k[0] in APOLLO}
    return tv, pts, station_val, n_st, n_an


def point(st, site, station):
    r = st[f"{site}|{station}"]
    return {"site": site, "station": station, "lat": float(r["lat"]), "lon": float(r["lon"]),
            "posKm": float(r.get("position_uncertainty_km") or 0)}


def sigma_truth(samples, tv, n_st, n_an):
    """sigma_truth = T x max(cv_ws / sqrt(n stations), cv_rep / sqrt(n analyses)); also the absolute form."""
    by = {}
    for x in surface(samples, APOLLO):
        by.setdefault((x["site"], x["station"]), []).append(x["he3"])
    num = den = num_a = 0.0
    for v in by.values():
        if len(v) >= 2:
            mu = np.mean(v)
            num += float(np.sum(((np.array(v) - mu) / mu) ** 2))
            num_a += float(np.sum((np.array(v) - mu) ** 2))
            den += len(v) - 1
    cv_ws, sd_ws = math.sqrt(num / den), math.sqrt(num_a / den)
    cvs = [np.std(x["he3_all"], ddof=1) / np.mean(x["he3_all"]) for x in samples if x["n"] >= 2]
    cv_rep = float(np.median(cvs))
    rel, ab = {}, {}
    for s in SITES9 + ["Chang'e-6"]:
        ns, na = n_st.get(s, 1), n_an.get(s, 1)
        rel[s] = tv[s] * max(cv_ws / math.sqrt(ns), cv_rep / math.sqrt(na))
        ab[s] = max(sd_ws / math.sqrt(ns), 1.27 / math.sqrt(na))
    return rel, ab, {"cvWithinStation": round(cv_ws, 4), "sdWithinStation": round(sd_ws, 3),
                     "cvReplicateMedian": round(cv_rep, 4), "nReplicateSamples": len(cvs)}


def hubner_ratio(samples):
    out = []
    for x in samples:
        if x["site"] != "Apollo 17":
            continue
        hb = [h for h, p in zip(x["he3_all"], x["papers"]) if p.startswith(HUBNER)]
        ot = [h for h, p in zip(x["he3_all"], x["papers"]) if not p.startswith(HUBNER)]
        if hb and ot:
            out.append({"sample": x["sample"], "hubner": round(float(np.mean(hb)), 3),
                        "others": round(float(np.mean(ot)), 3), "ratio": round(float(np.mean(hb) / np.mean(ot)), 3)})
    return (float(np.median([o["ratio"] for o in out])) if out else None), out


# ---------------------------------------------------------------- He-3 relations (R1 items 8 to 10)
def fit_samples(samples, sites):
    s = [x for x in surface(samples, sites) if x["tio2"] is not None and x["sample"] not in FIT_EXCLUDE]
    return (s, np.array([x["he3"] for x in s]), np.array([x["tio2"] for x in s]), np.array([x["site"] for x in s]))


def between_tau2(y, T, g, a, b, floor_tau2):
    us = sorted(set(g))
    hb = np.array([y[g == u].mean() for u in us])
    tb = np.array([T[g == u].mean() for u in us])
    r = hb - (a + b * tb)
    return max(floor_tau2, float(np.sum(r ** 2) / (len(us) - 2)))


def rel_between(s, y, T, g):
    tm = np.array([T[g == x].mean() for x in g])
    r = C.reml(np.c_[np.ones(len(y)), T - tm, tm], y, g)
    b = r["beta"]
    return {"beta": np.array([b[0], b[2]]), "cov": r["cov"][np.ix_([0, 2], [0, 2])], "bWithin": float(b[1]),
            "tau2": between_tau2(y, T, g, b[0], b[2], r["tau2"]), "tau2Reml": r["tau2"], "sigma2": r["sigma2"]}


def rel_reml(s, y, T, g):
    r = C.reml(np.c_[np.ones(len(y)), T], y, g)
    return {"beta": r["beta"], "cov": r["cov"], "tau2": r["tau2"], "sigma2": r["sigma2"]}


def rel_pooled(s, y, T, g):
    X = np.c_[np.ones(len(y)), T]
    b = np.linalg.lstsq(X, y, rcond=None)[0]
    s2 = float(np.sum((y - X @ b) ** 2) / (len(y) - 2))
    return {"beta": b, "cov": s2 * np.linalg.inv(X.T @ X), "tau2": between_tau2(y, T, g, b[0], b[1], 0.0), "sigma2": s2}


def rel_site_ols(truth, sites):
    x = np.array([v1.SAMPLE_TIO2[s] for s in sites])
    y = np.array([truth[s] for s in sites])
    X = np.c_[np.ones(len(y)), x]
    b = np.linalg.lstsq(X, y, rcond=None)[0]
    s2 = float(np.sum((y - X @ b) ** 2) / (len(y) - 2))
    return {"beta": b, "cov": s2 * np.linalg.inv(X.T @ X), "tau2": s2, "sigma2": s2}


RELATIONS = ("between", "reml", "pooled", "siteOls")


def relations(samples, truth, sites):
    ap = [s for s in sites if s in APOLLO]
    args = fit_samples(samples, ap)
    return {"between": rel_between(*args), "reml": rel_reml(*args), "pooled": rel_pooled(*args),
            "siteOls": rel_site_ols(truth, ap)}


# ---------------------------------------------------------------- TiO2 ensemble R1 (items 11 to 14)
def masked_wac():
    """WAC values within 1e-3 of 1.0 wt% set to no data: 64 ppd src, its 0.25 deg average, the 76 ppd box."""
    TOUT.mkdir(parents=True, exist_ok=True)
    out = {"src": TOUT / "wac_src_r1.tif", "g76": TOUT / "wac_76_r1.tif"}
    for src, dst in ((WORK / "tio2_64.tif", out["src"]), (PROD / "wac_76.tif", out["g76"])):
        if dst.exists():
            continue
        s = gdal.Open(str(src))
        w, h = s.RasterXSize, s.RasterYSize
        d = gdal.GetDriverByName("GTiff").Create(str(dst), w, h, 1, gdal.GDT_Float32,
                                                 ["TILED=YES", "COMPRESS=DEFLATE", "PREDICTOR=3", "BIGTIFF=IF_SAFER"])
        d.SetGeoTransform(s.GetGeoTransform())
        d.SetProjection(s.GetProjection())
        d.GetRasterBand(1).SetNoDataValue(float("nan"))
        for y0 in range(0, h, 1024):
            n = min(1024, h - y0)
            a = s.GetRasterBand(1).ReadAsArray(0, y0, w, n).astype(np.float32)
            a[np.abs(a - 1.0) <= 1e-3] = np.nan
            d.GetRasterBand(1).WriteArray(a, 0, y0)
        d = None
    out["g4"] = tp.warp(out["src"], TOUT / "wac_4_r1.tif", 4)
    return out


def wac_censored_share():
    """Share of valid WAC TiO2 pixels at the 1.0 wt% censoring value: global 64 ppd source and the 76 ppd box."""
    out = {}
    for key, src in (("global64ppd", WORK / "tio2_64.tif"), ("nearsideBox76ppd", PROD / "wac_76.tif")):
        d = gdal.Open(str(src))
        gt, w, h = d.GetGeoTransform(), d.RasterXSize, d.RasterYSize
        c0 = max(0, int((BOX[0] - gt[0]) / gt[1])) if key.startswith("nearside") else 0
        c1 = min(w, int((BOX[2] - gt[0]) / gt[1])) if key.startswith("nearside") else w
        r0 = max(0, int((gt[3] - BOX[3]) / -gt[5])) if key.startswith("nearside") else 0
        r1 = min(h, int((gt[3] - BOX[1]) / -gt[5])) if key.startswith("nearside") else h
        n_ok = n_one = 0
        for y0 in range(r0, r1, 1024):
            a = d.GetRasterBand(1).ReadAsArray(c0, y0, c1 - c0, min(1024, r1 - y0)).astype(np.float32)
            ok = np.isfinite(a) & (a >= 0) & (a <= 40)
            n_ok += int(ok.sum())
            n_one += int((ok & (np.abs(a - 1.0) <= 1e-3)).sum())
        out[key] = round(n_one / n_ok, 4)
    return out


def products_r1():
    w = masked_wac()
    P = {"wac": w, "lp": {"g4": PROD / "lp_4.tif"}}
    for k in ("clementine", "yang2023", "zhang2023"):
        P[k] = {"src": PROD / f"{k}_src.tif", "g4": PROD / f"{k}_4.tif", "g76": PROD / f"{k}_76.tif"}
    P["diviner_cf"] = {"g4": PROD / "diviner_cf_4.tif"}
    return P


def _win(path, lat, lon, half=2.5):
    d = gdal.Open(str(path))
    gt = d.GetGeoTransform()
    n = int(2 * half / gt[1])
    c0, r0 = int((lon - half - gt[0]) / gt[1]), int((gt[3] - (lat + half)) / -gt[5])
    return d.GetRasterBand(1).ReadAsArray(c0, r0, n, n).astype(float)


def _shift(a, b, up=10):
    ok = np.isfinite(a) & np.isfinite(b)
    a = np.where(ok, a - np.nanmean(a[ok]), 0)
    b = np.where(ok, b - np.nanmean(b[ok]), 0)
    hw = np.outer(np.hanning(a.shape[0]), np.hanning(a.shape[1]))
    R = np.fft.fft2(np.hypot(*np.gradient(a)) * hw) * np.conj(np.fft.fft2(np.hypot(*np.gradient(b)) * hw))
    R /= np.abs(R) + 1e-12
    n = a.shape[0]
    N, h = n * up, n // 2
    Rp = np.zeros((N, N), complex)
    Rp[:h, :h], Rp[:h, -h:], Rp[-h:, :h], Rp[-h:, -h:] = R[:h, :h], R[:h, -h:], R[-h:, :h], R[-h:, -h:]
    c = np.abs(np.fft.ifft2(Rp))
    i, j = np.unravel_index(c.argmax(), c.shape)
    return (i if i < N / 2 else i - N) / up, (j if j < N / 2 else j - N) / up, float(c.max() / c.mean())


def clementine_offsets(stations):
    out = {}
    for s in SITES9:
        st = [p for p in stations if p["site"] == s]
        la, lo = float(np.mean([p["lat"] for p in st])), float(np.mean([p["lon"] for p in st]))
        dy, dx, q = _shift(_win(PROD / "wac_76.tif", la, lo), _win(PROD / "clementine_76.tif", la, lo))
        out[s] = {"dyKm": round(dy * PX76_KM, 3), "dxKm": round(dx * PX76_KM, 3),
                  "offsetKm": round(float(np.hypot(dy, dx) * PX76_KM), 3), "peakQuality": round(q, 1)}
    return out


def sample_points(P, pts, offsets):
    """fine: disc on src (Clementine radius enlarged by its site offset); g4: bilinear on 0.25 deg."""
    for p in pts:
        p["fine"], p["g4"] = {}, {}
        for k in C.FINE_NAMES:
            src = P[k]["src"]
            r = max(te.R_MIN_KM, 1.5 * te.pixel_km(src), p.get("posKm", 0))
            if k == "clementine":
                r = max(r, offsets.get(p["site"], {}).get("offsetKm", 0))
            p["fine"][k] = te.sample_disc(src, p["lat"], p["lon"], r)
        for k in C.G4_NAMES:
            p["g4"][k] = te.sample_bilinear(P[k]["g4"], p["lat"], p["lon"])


def solve_s0_sites(r2, var, sites):
    if len(r2) == 0:
        return float("nan")
    w = np.array([1.0 / np.sum(sites == s) for s in sites]) / len(set(sites))
    f = lambda s: float(np.sum(w * r2 / (s * s + var + 1e-9))) - 1
    if f(0.0) <= 0:
        return 0.0
    lo, hi = 0.0, 50.0
    for _ in range(80):
        mid = (lo + hi) / 2
        lo, hi = (mid, hi) if f(mid) > 0 else (lo, mid)
    return hi


def fold_model(V, y, sites, keep, names):
    """te.fold_model with s0 from sites counted once (R1 item 12)."""
    fm = te.fold_model(V, y, sites, keep, names)
    loo = {k: np.full(len(y), np.nan) for k in names}
    for s in sorted(set(sites[keep])):
        inner, test = keep & (sites != s), keep & (sites == s)
        for k in names:
            c = te.fit_line(V[k][inner], y[inner])
            if c is not None:
                loo[k][test] = np.polyval(c, V[k][test]).clip(0)
    r2, var, ss = [], [], []
    for i in np.where(keep)[0]:
        mm, v = te.ensemble_point({k: loo[k][i] for k in names}, {k: np.array([1.0, 0.0]) for k in names},
                                  fm["weights"])
        if np.isfinite(mm):
            r2.append((mm - y[i]) ** 2)
            var.append(v)
            ss.append(sites[i])
    fm["s0Station"] = fm["s0"]
    fm["s0"] = solve_s0_sites(np.array(r2), np.array(var), np.array(ss))
    return fm


def station_arrays(stations, scale, names):
    V = {k: np.array([s[scale][k] for s in stations], float) for k in names}
    return V, np.array([s["tio2"] for s in stations]), np.array([s["site"] for s in stations])


def ensemble_report(stations, held):
    """Nested LOSO of the R1 ensemble per scale: RMSE, coverage with and without Apollo 17, low-Ti check."""
    rep = {}
    for scale, names in (("fine", C.FINE_NAMES), ("g4", C.G4_NAMES)):
        V, y, sites = station_arrays(stations, scale, names)
        pred, sd = np.full(len(y), np.nan), np.full(len(y), np.nan)
        for s in sorted(set(sites)):
            fm = fold_model(V, y, sites, sites != s, names)
            for i in np.where(sites == s)[0]:
                mm, v = te.ensemble_point({k: V[k][i] for k in names}, fm["coefs"], fm["weights"])
                pred[i], sd[i] = mm, math.sqrt(fm["s0"] ** 2 + v) if np.isfinite(mm) else np.nan
        full = fold_model(V, y, sites, np.ones(len(y), bool), names)
        z = np.abs(pred - y) / sd
        ok = np.isfinite(z)
        no17 = ok & (sites != "Apollo 17")
        site_err = {s: float(np.nanmean(pred[sites == s]) - y[sites == s].mean()) for s in sorted(set(sites))}
        rep[scale] = {
            "losoRmseStations": round(float(np.sqrt(np.nanmean((pred - y) ** 2))), 3),
            "losoRmseSites": round(float(np.sqrt(np.mean(np.square(list(site_err.values()))))), 3),
            "s0SitesOnce": round(full["s0"], 3), "s0StationWeighted": round(full["s0Station"], 3),
            "weights": {k: round(w / sum(full["weights"].values()), 3) for k, w in full["weights"].items()},
            "cover1645": f"{int((z[ok] <= Z).sum())}/{int(ok.sum())}",
            "cover1645NoApollo17": f"{int((z[no17] <= Z).sum())}/{int(no17.sum())}",
            "lowTi": {s: {"sample": round(float(y[sites == s].mean()), 2), "ensembleLoso": round(float(np.nanmean(pred[sites == s])), 2),
                          "sigma": round(float(np.nanmean(sd[sites == s])), 2)} for s in ("Luna 24", "Luna 20", "Apollo 16")},
            "wacStations": int(np.isfinite(V["wac"]).sum()), "wacSites": len(set(sites[np.isfinite(V["wac"])])),
            "held": {}}
        for h in held:
            mm, v = te.ensemble_point(h[scale], full["coefs"], full["weights"])
            rep[scale]["held"][h["site"]] = {"obs": h["tio2"], "pred": round(mm, 2),
                                             "sigma": round(math.sqrt(full["s0"] ** 2 + v), 2)}
        rep[scale]["_full"] = full
    return rep


class TiO2Fold:
    def __init__(self, tr, stations, blend_b):
        self.f = {}
        for scale, names in (("fine", C.FINE_NAMES), ("g4", C.G4_NAMES)):
            V, y, sites = station_arrays(stations, scale, names)
            keep = np.isin(sites, tr)
            self.f[scale] = fold_model(V, y, sites, keep, names)
            mi = np.nanmean(np.stack([V[k] for k in C.MI]), axis=0)
            ok = keep & np.isfinite(mi)
            self.f[scale]["miSigma"] = float(np.sqrt(np.mean((mi[ok] - y[ok]) ** 2)))
        y = np.array([s["tio2"] for s in stations])
        sites = np.array([s["site"] for s in stations])
        keep = np.isin(sites, tr)
        self.bc = te.fit_line(blend_b[keep], y[keep])
        loo = np.full(len(y), np.nan)
        for s in set(sites[keep]):
            c = te.fit_line(blend_b[keep & (sites != s)], y[keep & (sites != s)])
            loo[keep & (sites == s)] = np.polyval(c, blend_b[keep & (sites == s)])
        self.blend_sigma = float(np.sqrt(np.nanmean((loo[keep] - y[keep]) ** 2)))

    at = C.TiO2Fold.at


# ---------------------------------------------------------------- fold model, prediction
class Fold:
    def __init__(self, tr, samples, truth, station_val, stations, blend_b):
        self.rel = relations(samples, truth, tr)
        self.t = TiO2Fold(tr, stations, blend_b)
        self.floor = min(v for k, v in station_val.items() if k[0] in tr)

    def predict(self, points, kind, rel="between"):
        ts, sg = zip(*(self.t.at(p, kind) for p in points))
        t, sig = float(np.mean(ts)), float(np.sqrt(np.mean(np.square(sg))))
        R = self.rel[rel]
        a, b = R["beta"]
        x = np.array([1.0, t])
        c = a + b * t
        ar, br = self.rel["reml"]["beta"]
        c_reml = ar + br * t
        s_struct = abs(c_reml - c) / Z if rel == "between" else 0.0
        s = float(np.sqrt(R["tau2"] + x @ R["cov"] @ x + (b * sig) ** 2 + s_struct ** 2))
        return {"t": t, "sigmaT": sig, "c": c, "cReml": c_reml, "sStruct": s_struct, "s": s,
                "lo": max(self.floor, c - Z * s), "hi": c + Z * s, "floor": self.floor}


# ---------------------------------------------------------------- scoring (items 7, 16 to 20)
def widen(p, sig):
    c = p["c"]
    hl, hh = max(c - p["lo"], 0.0), max(p["hi"] - c, 0.0)
    e = (Z * sig) ** 2
    return max(0.0, c - math.sqrt(hl * hl + e)), c + math.sqrt(hh * hh + e)


def clopper(k, n, a=0.05):
    from math import comb
    cdf = lambda p, kk: sum(comb(n, i) * p ** i * (1 - p) ** (n - i) for i in range(kk + 1))
    def solve(f):
        lo, hi = 0.0, 1.0
        for _ in range(60):
            mid = (lo + hi) / 2
            lo, hi = (mid, hi) if f(mid) else (lo, mid)
        return (lo + hi) / 2
    low = 0.0 if k == 0 else solve(lambda p: 1 - cdf(p, k - 1) < a / 2)
    high = 1.0 if k == n else solve(lambda p: cdf(p, k) > a / 2)
    return [round(low, 3), round(high, 3)]


def score(pred, truth, sig=None, sites=None):
    sites = sites or SITES9
    rows = []
    for s in sites + ["Chang'e-6"]:
        p, y = pred[s], truth[s]
        lo, hi = widen(p, sig[s]) if sig else (p["lo"], p["hi"])
        rows.append({"site": s, "truth": round(y, 3), "sigmaTruth": round(sig[s], 3) if sig else 0.0,
                     "central": round(p["c"], 3), "low": round(lo, 3), "high": round(hi, 3),
                     "productLow": round(p["lo"], 3), "productHigh": round(p["hi"], 3),
                     "err": round(p["c"] - y, 3), "inside": bool(lo <= y <= hi), "is": round(v2.score(lo, hi, y, y), 3)})
    k = len(sites)
    e = np.array([r["err"] for r in rows[:k]])
    p5 = pred["Chang'e-5"]
    is5 = v2.score(p5["lo"], p5["hi"], *CE5_SPAN)
    cov = sum(r["inside"] for r in rows[:k])
    return {"rows": rows, "losoRmse": round(float(np.sqrt(np.mean(e ** 2))), 3),
            "coverage": f"{cov}/{k}", "coverageCI95": clopper(cov, k),
            "meanIS10": round(float(np.mean([r["is"] for r in rows])), 3),
            "meanIS9Sites": round(float(np.mean([r["is"] for r in rows[:k]])), 3),
            "meanIS11": round(float(np.mean([r["is"] for r in rows] + [is5])), 3),
            "meanWidth": round(float(np.mean([r["high"] - r["low"] for r in rows])), 3),
            "ce6": {k_: rows[-1][k_] for k_ in ("central", "low", "high", "productLow", "productHigh", "err", "is",
                                                 "inside")},
            "ce5": {"central": round(p5["c"], 2), "low": round(p5["lo"], 2), "high": round(p5["hi"], 2), "is": round(is5, 2),
                    "overlapsSpan": bool(p5["lo"] <= CE5_SPAN[1] and p5["hi"] >= CE5_SPAN[0])}}


def lha_rows(blend, truth=None):
    base = v1.site_table(blend["t"], blend["lp"])[:9]
    return [dict(r, measured=truth[r["name"]]) if truth else r for r in base]


def lha_point_inputs(pts, blend):
    for p in pts:
        p["blend"] = cb.sample(blend["t"], he3.PPD, p["lat"], p["lon"])
        p["lp"] = cb.sample(blend["lp"], he3.PPD, p["lat"], p["lon"])
        p["fn"] = float(m.fluence(p["lat"], p["lon"]))


def set_scale(pts, mode):
    for v in pts.values():
        for p in v:
            p["scale"] = "g4" if mode == "g4" or p["site"].startswith("Chang'e-6") or not C.in_box(p) else "fine"


# ---------------------------------------------------------------- grids and inventory
def band(full, t, sig, lat, rel="between", floor=None):
    floor = full.floor if floor is None else floor
    R = full.rel[rel]
    a, b = R["beta"]
    Cv = R["cov"]
    c = a + b * t
    ar, br = full.rel["reml"]["beta"]
    st = np.abs(ar + br * t - c) / Z if rel == "between" else 0.0
    s = np.sqrt(R["tau2"] + Cv[0, 0] + 2 * Cv[0, 1] * t + Cv[1, 1] * t * t + (b * sig) ** 2 + st ** 2)
    polar = np.broadcast_to(np.abs(lat) > m.UNCONSTRAINED_ABOVE_LAT, t.shape)
    mask = lambda x: np.where(polar | ~np.isfinite(t), np.nan, x)
    return {"he3": mask(c), "he3_low": mask(np.maximum(floor, c - Z * s)), "he3_high": mask(c + Z * s),
            "he3_sigma": mask(s), "he3_struct_sigma": mask(np.broadcast_to(st, t.shape)),
            "tio2_input": mask(t), "tio2_sigma": mask(np.broadcast_to(sig, t.shape))}


def read_tif(p):
    return gdal.Open(str(p)).ReadAsArray().astype(np.float64)


def input_grid(kind, full, blend):
    if kind == "C-blend":
        return np.maximum(np.polyval(full.t.bc, blend["t"]), 0.0), full.t.blend_sigma, blend["lat"], he3.PPD
    e, es = read_tif(TOUT / "ensemble_tio2_r1.tif"), read_tif(TOUT / "ensemble_tio2_sigma_r1.tif")
    lat4 = (90 - (np.arange(720) + 0.5) / 4)[:, None]
    if kind == "C-ens":
        return e, es, lat4, 4
    # C-MI: joint MI mean; elsewhere the gap ensemble shifted by the local gap-edge step (pipeline/mi_fill.py)
    eg, egs = read_tif(TOUT / "ensemble_gap_tio2_r1.tif"), read_tif(TOUT / "ensemble_gap_tio2_sigma_r1.tif")
    t, ok = mf.fill4(read_tif(TOUT / "mi_joint_4.tif"), eg, lat4)
    return t, np.where(ok, full.t.f["g4"]["miSigma"], egs), lat4, 4


def totals(full, blend, kinds, chosen, folds=None):
    tons, layers = {}, None
    for kind in kinds:
        t, sig, lat, ppd = input_grid(kind, full, blend)
        kg = C.kg_grid(t.shape[0], ppd)
        tons[kind] = {}
        for rel in RELATIONS:
            L = band(full, t, sig, lat, rel)
            tons[kind][rel] = {k: inventory.tonnes(L[k], kg) for k in ("he3_low", "he3", "he3_high")}
            if kind == chosen and rel == "between":
                layers = {k: (v1.to_grid(v)[1] if ppd != 4 else v) for k, v in L.items()}
        c = [tons[kind][r]["he3"] for r in ("between", "reml", "siteOls")]
        tons[kind]["centralRangeOverRelations"] = [min(c), max(c)]
        if kind == chosen:
            tons[kind]["lowWithoutFloor"] = inventory.tonnes(band(full, t, sig, lat, "between", 0.0)["he3_low"], kg)
            if folds:
                # leave-one-site-out spread of the totals (review weak point 4): each fold's relation and floor
                # on the full-fit TiO2 grid
                tons[kind]["leaveOneSiteOut"] = {
                    rel: {s: {k: inventory.tonnes(v, kg) for k, v in band(f, t, sig, lat, rel).items()
                              if k in ("he3_low", "he3", "he3_high")} for s, f in folds.items()}
                    for rel in ("between", "reml")}
                tons[kind]["leaveOneSiteOutCentralRange"] = {
                    rel: [min(v["he3"] for v in d.values()), max(v["he3"] for v in d.values())]
                    for rel, d in tons[kind]["leaveOneSiteOut"].items()}
    return tons, layers


def write_layers(L):
    for k, a in L.items():
        v1.write_tif(OUT / f"{k}.tif", a, 4)
        q = np.where(np.isfinite(a), np.round(a / 0.01), -32768)
        (OUT / f"{k}.i16").write_bytes(np.clip(q, -32768, 32767).astype("<i2").tobytes())


# ---------------------------------------------------------------- run
def strip(d):
    return {k: v for k, v in d.items() if not k.startswith("_")}


def rel_json(R):
    return {k: ([round(float(x), 4) for x in np.ravel(v)] if isinstance(v, np.ndarray) else round(float(v), 4))
            for k, v in R.items()}


def run():
    """Primary R1 run (writes layers and candidate.json), then the no-Shorty-glass release check."""
    global FIT_EXCLUDE
    res = core(write=True)
    FIT_EXCLUDE = NO_SHORTY
    try:
        sres = core(write=False)
    finally:
        FIT_EXCLUDE = ()
    res["sensitivityNoShortyGlass"] = shorty_summary(sres)
    res["tio2"]["wacCensoredShare"] = wac_censored_share()
    (OUT / "candidate.json").write_text(json.dumps(res, indent=1, default=float) + "\n")
    summary(res)
    print("no Shorty glass:", json.dumps(res["sensitivityNoShortyGlass"], indent=1))
    return res


def shorty_summary(s):
    ch = s["chosenInput"]
    g4 = s["products"]["g4"]["scores"]
    inv = s["tonnesTop3mBelow70"][ch]
    return {"excludedFromFit": list(NO_SHORTY), "nFitSamples": s["relationsFull"]["nFitSamples"],
            "chosenInput": ch, "choiceRule": s["choiceRule"], "bootstrapWinRate": s["bootstrapWinRate"],
            "gate": {m: {k: v for k, v in s["gate"][m].items() if k != "refit"} for m in ("g4", "fine")},
            "passesAll": all(s["gate"][m]["verdict"].startswith("pass") for m in ("g4", "fine")),
            "scores": {m: {k: {x: s["products"][m]["scores"][k][x] for x in ("losoRmse", "meanIS10", "meanIS9Sites",
                                                                              "coverage", "ce6")}
                           for k in C.INPUTS + ["LHA-1.2", "LHA-1.2 form refit on T*v2"]} for m in ("g4", "fine")},
            "relationBetween": s["relationsFull"]["between"]["beta"], "relationReml": s["relationsFull"]["reml"]["beta"],
            "tonnesChosen": {k: inv[k] for k in ("between", "reml", "pooled", "siteOls", "centralRangeOverRelations")},
            "marginOverRefitIS10": round(g4["LHA-1.2 form refit on T*v2"]["meanIS10"] - g4[ch]["meanIS10"], 3)}


def core(write=True):
    OUT.mkdir(parents=True, exist_ok=True)
    rows, dropped = rows_r1()
    samples = samples_r1(rows)
    tv, pts, station_val, n_st, n_an = truth_r1(samples)
    sig, sig_abs, sig_meta = sigma_truth(samples, tv, n_st, n_an)
    hr, hr_rows = hubner_ratio(samples)
    sens_truth = {"A11 10084 only": truth_r1(samples, a11_only=True)[0],
                  "analysis weights at every station": truth_r1(samples, weight_all=True)[0]}
    if hr:
        sens_truth["Hubner offset removed"] = truth_r1(samples_r1(rows, hr))[0]
    old = {**SLYUTA, "Chang'e-6": C.CE6_OLD}
    t1 = json.loads((DATA / "candidate" / "lha-1.3" / "candidate.json").read_text())["truth"]["T*"]
    # TiO2: R1 ensemble on the fitting stations; same sampling at truth points and held-out sites
    P = products_r1()
    stations, _ = te.load_stations()
    offsets = clementine_offsets(stations)
    held = [dict(h) for h in te.HELD_OUT]
    allp = [p for v in pts.values() for p in v]
    sample_points(P, stations + held + allp, offsets)
    ens = ensemble_report(stations, held)
    blend = C.blend_grid()
    blend_b = np.array([cb.sample(blend["t"], he3.PPD, s["lat"], s["lon"]) for s in stations])
    lha_point_inputs(allp, blend)
    f_ref = float(np.mean([m.fluence(la, lo) for _, la, lo, _ in cb.SITES[:6]]))
    folds = {s: Fold([x for x in SITES9 if x != s], samples, tv, station_val, stations, blend_b) for s in SITES9}
    full = Fold(SITES9, samples, tv, station_val, stations, blend_b)
    fold_of = lambda s: folds[s] if s in SITES9 else full
    # comparators (do not depend on the TiO2 scale)
    comp = {}
    for label, rows_ in (("LHA-1.2", lha_rows(blend)), ("LHA-1.2 form refit on T*v2", lha_rows(blend, tv))):
        comp[label] = {s: C.lha_predict(("B", "max", m.FLOOR_PPB, True), [r for r in rows_ if r["name"] != s], pts[s], f_ref)
                       for s in TESTS}
    refit_insample = {s: C.lha_predict(("B", "max", m.FLOOR_PPB, True), lha_rows(blend, tv), pts[s], f_ref)
                      for s in ("Apollo 16", "Luna 20")}
    products = {}
    for mode in ("g4", "fine"):
        set_scale(pts, mode)
        pred = {kind: {s: fold_of(s).predict(pts[s], kind) for s in TESTS} for kind in C.INPUTS}
        # rule 9 structural alternatives on every input (review "R1 decision", required change 2)
        alt = {f"{kind}, {rel}": {s: fold_of(s).predict(pts[s], kind, rel) for s in TESTS}
               for kind in C.INPUTS for rel in RELATIONS[1:]}
        allpred = {**pred, **alt, **comp}
        sc = {k: score(p, tv, sig) for k, p in allpred.items()}
        extra = {"noSigmaTruth": {k: score(p, tv) for k, p in allpred.items()},
                 "absoluteSigmaTruth": {k: score(p, tv, sig_abs) for k, p in allpred.items()},
                 "withoutLuna16and24": {k: score(p, tv, sig, [s for s in SITES9 if s not in ("Luna 16", "Luna 24")])
                                        for k, p in allpred.items()},
                 "oldTruth": {k: score(p, old) for k, p in allpred.items()},
                 "T*v1 (held candidate truth)": {k: score(p, t1) for k, p in allpred.items()},
                 **{name: {k: score(p, {**tv, **t}, sig) for k, p in allpred.items()} for name, t in sens_truth.items()}}
        products[mode] = {"pred": allpred, "scores": sc, "sensitivity": extra,
                          "inSample": {kind: {s: full.predict(pts[s], kind) for s in SITES9} for kind in C.INPUTS}}
    # choice at g4 (item 19)
    g = products["g4"]["scores"]
    chosen = min(C.INPUTS, key=lambda k: g[k]["meanIS10"])
    isv = {k: np.array([r["is"] for r in g[k]["rows"]]) for k in C.INPUTS}
    rng = np.random.default_rng(RNG_SEED)
    wins = 0
    for _ in range(2000):
        i = rng.integers(0, 10, 10)
        wins += int(min(C.INPUTS, key=lambda k: isv[k][i].mean()) == chosen)
    win_rate = wins / 2000
    choice_rule = "lowest mean IS"
    if win_rate < 0.7:
        chosen = min(C.INPUTS, key=lambda k: g[k]["ce6"]["is"])
        choice_rule = "bootstrap win rate below 70%: lowest Chang'e-6 IS (weak evidence)"
    # gate per product (items 20, 21)
    gate = {}
    for mode in ("g4", "fine"):
        S = products[mode]["scores"]
        L, R = S["LHA-1.2"], S["LHA-1.2 form refit on T*v2"]
        B = S[chosen]
        ins = products[mode]["inSample"][chosen]
        cc = {s: {"central": round(ins[s]["c"], 3), "truth": round(tv[s], 3), "tol": round(sig[s] + 0.5, 3),
                  "ok": bool(abs(ins[s]["c"] - tv[s]) <= sig[s] + 0.5)} for s in ("Apollo 16", "Luna 20")}
        a_l, a_r = bool(B["meanIS10"] < L["meanIS10"]), bool(B["meanIS10"] < R["meanIS10"])
        b_ = bool(B["ce6"]["is"] <= L["ce6"]["is"] and abs(B["ce6"]["err"]) <= abs(L["ce6"]["err"]))
        c_ = all(v["ok"] for v in cc.values())
        rf_b = bool(R["ce6"]["is"] <= L["ce6"]["is"] and abs(R["ce6"]["err"]) <= abs(L["ce6"]["err"]))
        rf_c = {s: {"central": round(refit_insample[s]["c"], 3), "ok": bool(abs(refit_insample[s]["c"] - tv[s]) <= sig[s] + 0.5)}
                for s in refit_insample}
        rf_ok = bool(R["meanIS10"] < L["meanIS10"]) and rf_b and all(v["ok"] for v in rf_c.values())
        if a_l and a_r and b_ and c_:
            verdict = f"pass: {chosen} ships for this product"
        elif a_l and b_ and c_ and rf_ok:
            verdict = "refit ships: LHA-1.2 form refitted on T*v2 (beats LHA-1.2, chosen input does not beat the refit)"
        else:
            verdict = "fail: LHA-1.2 stays for this product"
        margin = {"IS10": round(R["meanIS10"] - B["meanIS10"], 3), "IS9Sites": round(R["meanIS9Sites"] - B["meanIS9Sites"], 3),
                  "note": "refit minus chosen; IS9Sites = mean over the 9 LOSO sites, without Chang'e-6"}
        gate[mode] = {"marginOverRefit": margin, "marginOverLHA12IS10": round(L["meanIS10"] - B["meanIS10"], 3),
                      "a_isLowerThanLHA12": a_l, "a_isLowerThanRefit": a_r, "b_ce6NotWorse": b_, "c_inSample": cc,
                      "c_ok": c_, "refit": {"isLowerThanLHA12": bool(R["meanIS10"] < L["meanIS10"]), "ce6NotWorse": rf_b,
                                            "inSample": rf_c, "meetsFallback": rf_ok},
                      "verdict": verdict}
    # grids at g4 (global product) and inventory over relations
    TOUT.mkdir(parents=True, exist_ok=True)
    if write:   # the TiO2 ensemble does not depend on the He-3 fit set; sensitivity runs reuse it
        gp = {k: {"g4": P[k]["g4"]} for k in C.G4_NAMES}
        te.write_grid(gp, ens["g4"]["_full"], "g4", TOUT / "ensemble_tio2_r1.tif", TOUT / "ensemble_tio2_sigma_r1.tif")
        mf.write_g4(PROD, TOUT, gp, ens["g4"]["_full"], te)
    tons, layers = totals(full, blend, C.INPUTS, chosen, folds)
    if write:
        write_layers(layers)
    old12 = json.loads((DATA / "candidate" / "lha-1.2-v2" / "candidate.json").read_text())["tonnesTop3mBelow70"]
    tons["LHA-1.2"] = {k: old12["candidateV2"][k] for k in ("he3_low", "he3", "he3_high")}
    clean = lambda P_: {k: {s: {kk: round(float(vv), 3) for kk, vv in v.items()} for s, v in p.items()} for k, p in P_.items()}
    res = {"id": VERSION, "status": "candidate, not published", "date": "2026-12-20", "rules": "decisions/log.md R1 (commit a403970)",
           "chosenInput": chosen, "choiceRule": choice_rule, "bootstrapWinRate": round(win_rate, 3), "gate": gate,
           "truth": {"T*v2": {s: round(v, 3) for s, v in tv.items()}, "sigmaTruth": {s: round(v, 3) for s, v in sig.items()},
                     "sigmaTruthAbsolute": {s: round(v, 3) for s, v in sig_abs.items()}, "sigmaMeta": sig_meta,
                     "nStations": n_st, "nAnalyses": n_an, "T*v1": t1, "old": old,
                     "sensitivities": {k: {s: round(v, 3) for s, v in t.items() if s in SITES9} for k, t in sens_truth.items()},
                     "droppedRows": dropped, "hubnerRatio": hr, "hubnerShared": hr_rows,
                     "thin": ["Apollo 12", "Apollo 14", "Apollo 15"], "lunaOnSlyuta": ["Luna 16", "Luna 24"],
                     "stationValues": {f"{a}|{b}": round(v, 3) for (a, b), v in sorted(station_val.items())}},
           "relationsFull": {**{k: rel_json(v) for k, v in full.rel.items()},
                             "nFitSamples": len(fit_samples(samples, APOLLO)[0])},
           "floorPpb": round(full.floor, 3), "floorStation": min(station_val, key=station_val.get),
           "tio2": {"clementineOffsets": offsets, "ensemble": {k: strip(v) for k, v in ens.items()},
                    "blendCorrection": [float(x) for x in full.t.bc], "blendSigma": full.t.blend_sigma,
                    "miSigmaFine": full.t.f["fine"]["miSigma"], "miSigmaG4": full.t.f["g4"]["miSigma"],
                    "yang2023": "figshare 24081438 is the release without Chang'e-5; Zhang 2023 trained on Chang'e-5 soils"},
           "products": {mode: {"scores": d["scores"], "sensitivity": {k: {kk: {x: vv[x] for x in ("losoRmse", "meanIS10", "coverage", "ce6")}
                                                                              for kk, vv in v.items()} for k, v in d["sensitivity"].items()},
                               "pred": clean(d["pred"]), "inSample": clean(d["inSample"])} for mode, d in products.items()},
           "tonnesTop3mBelow70": tons,
           "files": sorted(p.name for p in OUT.glob("*") if p.suffix in (".tif", ".i16")),
           "grid": "0.25 deg, 1440 x 720; i16 = Int16 LE x 0.01, nodata -32768; NaN above 70 deg"}
    return res


def summary(res):
    print("chosen", res["chosenInput"], res["choiceRule"], "win", res["bootstrapWinRate"])
    print("T*v2", res["truth"]["T*v2"])
    print("sigma", res["truth"]["sigmaTruth"])
    for mode, d in res["products"].items():
        print("== product", mode, res["gate"][mode]["verdict"])
        for k, v in d["scores"].items():
            print(f"{k:28s} RMSE {v['losoRmse']:5.2f} cov {v['coverage']} IS10 {v['meanIS10']:6.2f} IS11 {v['meanIS11']:6.2f}"
                  f" W {v['meanWidth']:5.2f} CE6 {v['ce6']['central']:5.2f} [{v['ce6']['low']:.2f},{v['ce6']['high']:.2f}] IS {v['ce6']['is']:.2f}"
                  f" CE5 {v['ce5']['central']:5.2f}")
    print(json.dumps(res["tonnesTop3mBelow70"]))
    print(json.dumps(res["gate"], indent=0))


def fine():
    """Fine 1/76 deg nearside box for the chosen input, only if the fine product passed; 10 deg row blocks."""
    from . import he3_fine as hf
    r = json.loads((OUT / "candidate.json").read_text())
    kind = r["chosenInput"]
    if not r["gate"]["fine"]["verdict"].startswith("pass"):
        print("fine product did not pass; not written")
        return
    ens = r["tio2"]["ensemble"]["fine"]
    P = products_r1()
    stations, _ = te.load_stations()
    sample_points(P, stations, r["tio2"]["clementineOffsets"])
    V, y, sites = station_arrays(stations, "fine", C.FINE_NAMES)
    full_t = fold_model(V, y, sites, np.ones(len(y), bool), C.FINE_NAMES)
    assert abs(full_t["s0"] - ens["s0SitesOnce"]) < 1e-3
    gp = {k: {"g76": P[k]["g76"]} for k in C.FINE_NAMES}
    te.write_grid(gp, full_t, "g76", TOUT / "ensemble_tio2_76_r1.tif", TOUT / "ensemble_tio2_sigma_76_r1.tif")
    if kind == "C-MI":
        mf.write_fine(PROD, TOUT, gp, full_t, te)
    Rb, Rr = r["relationsFull"]["between"], r["relationsFull"]["reml"]
    a, b = Rb["beta"]
    Cv = np.array(Rb["cov"]).reshape(2, 2)
    ar, br = Rr["beta"]
    tau2, floor = Rb["tau2"], r["floorPpb"]
    e_src = [gdal.Open(str(TOUT / "ensemble_tio2_76_r1.tif")), gdal.Open(str(TOUT / "ensemble_tio2_sigma_76_r1.tif"))]
    mi_src = [gdal.Open(str(PROD / f"{k}_76.tif")) for k in C.MI]
    ref = e_src[0]
    w, h = ref.RasterXSize, ref.RasterYSize
    gt = ref.GetGeoTransform()
    if kind == "C-MI":
        e_src = [gdal.Open(str(TOUT / f"ensemble_gap_tio2{x}_76_r1.tif")) for x in ("", "_sigma")]
        off_rows = mf.offset_fine(mi_src, e_src, hf.PPD, gt)
    dst = OUT / "fine"
    dst.mkdir(parents=True, exist_ok=True)
    names = ("he3_fine", "he3_fine_low", "he3_fine_high", "he3_fine_sigma")
    outs = {}
    for n in names:
        d = gdal.GetDriverByName("GTiff").Create(str(dst / f"{n}.tif"), w, h, 1, gdal.GDT_Float32,
                                                 ["COMPRESS=DEFLATE", "PREDICTOR=3", "TILED=YES", "BIGTIFF=IF_SAFER"])
        d.SetGeoTransform(gt)
        d.SetProjection(ref.GetProjection())
        d.GetRasterBand(1).SetNoDataValue(float("nan"))
        outs[n] = d
    sums = {n: [0.0, 0] for n in names}
    for y0 in range(0, h, hf.ROWS):
        n_ = min(hf.ROWS, h - y0)
        rd = lambda ds: ds.GetRasterBand(1).ReadAsArray(0, y0, w, n_).astype(np.float64)
        t, sig = rd(e_src[0]), rd(e_src[1])
        if kind == "C-MI":
            t, ok = mf.fill_fine(rd(mi_src[0]), rd(mi_src[1]), t, off_rows(y0, n_))
            sig = np.where(ok, r["tio2"]["miSigmaFine"], sig)
        elif kind == "C-blend":
            raise SystemExit("C-blend fine path not built")
        lat = (gt[3] + (y0 + np.arange(n_) + 0.5) * gt[5])[:, None]
        c = a + b * t
        st = np.abs(ar + br * t - c) / Z
        s = np.sqrt(tau2 + Cv[0, 0] + 2 * Cv[0, 1] * t + Cv[1, 1] * t * t + (b * sig) ** 2 + st ** 2)
        keep = np.isfinite(t) & (np.abs(lat) <= m.UNCONSTRAINED_ABOVE_LAT)
        vals = {"he3_fine": c, "he3_fine_low": np.maximum(floor, c - Z * s), "he3_fine_high": c + Z * s,
                "he3_fine_sigma": s}
        for k, v in vals.items():
            v = np.where(keep, np.round(v, 3), np.nan).astype(np.float32)
            outs[k].GetRasterBand(1).WriteArray(v, 0, y0)
            sums[k][0] += float(np.nansum(v))
            sums[k][1] += int(np.isfinite(v).sum())
        print("fine rows", y0, flush=True)
    outs = None
    fc = gdal.Open(str(dst / "he3_fine.tif"))
    g = read_tif(OUT / "he3.tif")
    diffs = []
    for y0 in range(0, h - 19 + 1, 19 * 40):
        blk = fc.GetRasterBand(1).ReadAsArray(0, y0, w, 19 * 40).astype(np.float64)
        bm = np.nanmean(blk.reshape(40, 19, w // 19, 19), axis=(1, 3))
        r0, c0 = int(round((90 - (gt[3] + y0 * gt[5])) * 4)), int(round((gt[0] + 180) * 4))
        diffs.append((bm - g[r0:r0 + 40, c0:c0 + w // 19]).ravel())
    d = np.concatenate(diffs)
    d = d[np.isfinite(d)]
    meta = {"id": VERSION + " fine", "input": kind, "box": hf.BOX, "ppd": hf.PPD,
            "meanPpb": {k: round(s_ / c_, 3) for k, (s_, c_) in sums.items()},
            "checkVsGlobal": {"meanDiff": round(float(d.mean()), 3), "share|d|<0.5": round(float(np.mean(np.abs(d) < 0.5)), 4)},
            "caveat": "same candidate model on 400 m TiO2; the uncertainty is not smaller"}
    (dst / "fine.json").write_text(json.dumps(meta, indent=2) + "\n")
    print(json.dumps(meta, indent=1))


if __name__ == "__main__":
    fine() if sys.argv[1:] == ["fine"] else run()
