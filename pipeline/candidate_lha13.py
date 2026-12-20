"""LHA-1.3 candidate (not published). Rules pre-registered in decisions/log.md (2026-12-20, "LHA-1.3 candidate,
which truth per site" and "LHA-1.3 candidate, pre-registered rules") before this ran.

He-3 = a + b T + u_site + e fitted per sample (REML, site random effect) on bulk surface/trench soils with their own
Handbook TiO2; three TiO2 inputs (LHA-1.2 blend corrected at stations, the TiO2 ensemble, raw Kaguya MI Yang/Zhang);
range c +/- 1.645 s with s^2 = tau^2 + Var(a + b T) + b^2 sigma_T^2; floor = lowest Apollo station value.
Scored by leave-one-site-out (LOSO) on 9 sites + Chang'e-6 against the new truth T* and the old truth (Slyuta),
side by side with LHA-1.1 and LHA-1.2. Writes only data/candidate/lha-1.3/.
Run: pipeline/.venv/bin/python -m pipeline.candidate_lha13 [fine]
"""
import csv
import json
import sys
import numpy as np
from osgeo import gdal
from . import calibrate as cb, he3_model as m, inventory
from . import candidate_lha12 as v1, candidate_lha12_v2 as v2, tio2_ensemble as te
from .calibration_analysis import sample_table, DESIGNS
from .config import DATA, WORK
from .layers import he3

gdal.UseExceptions()
OUT = DATA / "candidate" / "lha-1.3"
VERSION = "LHA-1.3-candidate"
CAL = DATA / "calibration"
TIO2 = DATA / "tio2"
Z = 1.645
APOLLO = ["Apollo 11", "Apollo 12", "Apollo 14", "Apollo 15", "Apollo 16", "Apollo 17"]
SITES9 = APOLLO + ["Luna 16", "Luna 20", "Luna 24"]
SLYUTA = {n: v for n, _, _, v in cb.SITES}
CE5_SPAN = (3.74, 11.2)
CE6_OLD = 4.42                                   # Zhang 2026 printed mean (old truth); T* uses the per-sample mean
FINE_BOX = (-90, -60, 90, 60)
FINE_NAMES = ["wac", "clementine", "yang2023", "zhang2023"]
G4_NAMES = ["wac", "lp", "clementine", "yang2023", "zhang2023", "diviner_cf"]
MI = ["yang2023", "zhang2023"]
INPUTS = ["C-blend", "C-ens", "C-MI"]
DECAY_KM = 150.0
RNG = np.random.default_rng(20261220)


# ---------------------------------------------------------------- truth (rule 1)
def read_csv(p):
    with open(p) as f:
        return list(csv.DictReader(f))


def truths():
    samples = sample_table()
    st = {r["station_key"]: r for r in read_csv(CAL / "stations.csv")}
    by = {}
    for x in samples:
        if x["site"] in APOLLO and x["material"] in ("soil", "trench"):
            by.setdefault((x["site"], x["station"]), []).append(x["he3"])
    station_val = {k: float(np.mean(v)) for k, v in by.items()}
    pts, tstar = {}, {}
    for s in SITES9:
        keys = sorted(k for k in station_val if k[0] == s)
        if keys:
            tstar[s] = float(np.mean([station_val[k] for k in keys]))
            pts[s] = [{"site": s, "station": k[1], "lat": float(st[f"{s}|{k[1]}"]["lat"]),
                       "lon": float(st[f"{s}|{k[1]}"]["lon"])} for k in keys]
        else:
            tstar[s] = SLYUTA[s]
            r = st[f"{s}|lander"]
            pts[s] = [{"site": s, "station": "lander", "lat": float(r["lat"]), "lon": float(r["lon"])}]
    ce6 = [x["he3"] for x in samples if x["site"] == "Chang'e-6"]
    for name in ("Chang'e-5", "Chang'e-6"):
        r = st[f"{name}|lander"]
        pts[name] = [{"site": name, "station": "lander", "lat": float(r["lat"]), "lon": float(r["lon"])}]
    tstar["Chang'e-6"] = float(np.mean(ce6))
    plain = json.loads((CAL / "analysis.json").read_text())["d"]["truth"]
    return {"T*": tstar, "old": {**SLYUTA, "Chang'e-6": CE6_OLD}, "plain": {**plain, "Chang'e-6": tstar["Chang'e-6"]}}, \
        pts, station_val, samples


# ---------------------------------------------------------------- He-3 relation (rule 3): REML, site random effect
LAMBDAS = np.concatenate([[0.0], np.logspace(-3, 2, 121)])


def reml(X, y, g):
    n, p = X.shape
    Z = (g[:, None] == np.unique(g)[None, :]).astype(float)
    ZZ = Z @ Z.T
    best = None
    for lam in LAMBDAS:
        V = np.eye(n) + lam * ZZ
        Vi = np.linalg.inv(V)
        A = X.T @ Vi @ X
        beta = np.linalg.solve(A, X.T @ Vi @ y)
        r = y - X @ beta
        s2 = float(r @ Vi @ r) / (n - p)
        ll = -0.5 * ((n - p) * np.log(s2) + np.linalg.slogdet(V)[1] + np.linalg.slogdet(A)[1])
        if best is None or ll > best[0]:
            best = (ll, lam, beta, s2, A)
    _, lam, beta, s2, A = best
    return {"beta": beta, "cov": s2 * np.linalg.inv(A), "sigma2": s2, "tau2": lam * s2}


def fit_set(samples, sites, no_glass=False, design="M0", with_proxy_cores=False):
    mats = ("soil", "trench", "core") if with_proxy_cores else ("soil", "trench")
    s = [x for x in samples if x["site"] in sites and x["material"] in mats and x["tio2"] is not None
         and (design == "M0" or x["is_feo"] is not None)
         and not (no_glass and x["sample"] in ("74220", "74001", "74002"))]
    return s


def he_fit(samples, sites, **kw):
    s = fit_set(samples, sites, **kw)
    X = DESIGNS["M0"](s)
    return reml(X, np.array([x["he3"] for x in s]), np.array([x["site"] for x in s]))


# ---------------------------------------------------------------- maturity checks (rule 4)
def maturity_checks(samples_by_kind):
    out = {}
    for name, (samples, kw) in samples_by_kind.items():
        s = fit_set(samples, SITES9 if kw.get("with_proxy_cores") else APOLLO, design="M2", **kw)
        y = np.array([x["he3"] for x in s])
        g = np.array([x["site"] for x in s])
        res = {}
        for d in ("M0", "M2"):
            X = DESIGNS[d](s)
            pred = np.empty_like(y)
            for site in set(g):
                k = g != site
                pred[~k] = X[~k] @ reml(X[k], y[k], g[k])["beta"]
            res[d] = float(np.sqrt(np.mean((pred - y) ** 2)))
        X = DESIGNS["M2"](s)
        full = reml(X, y, g)
        boot, us = [], sorted(set(g))
        for _ in range(2000):
            pick = RNG.choice(us, len(us), replace=True)
            if len(set(pick)) < 3:
                continue
            idx = np.concatenate([np.where(g == p)[0] for p in pick])
            boot.append(np.linalg.lstsq(X[idx], y[idx], rcond=None)[0][-1])
        lo, hi = np.percentile(boot, [2.5, 97.5])
        gain = res["M0"] - res["M2"]
        out[name] = {"n": len(s), "sites": len(us), "c": round(float(full["beta"][-1]), 4),
                     "cBoot95": [round(float(lo), 4), round(float(hi), 4)], "losoM0": round(res["M0"], 3),
                     "losoM2": round(res["M2"], 3), "gain": round(gain, 3),
                     "passes": bool((lo > 0 or hi < 0) and gain >= 0.3)}
    out["orbitalMaturityInput"] = "none with station skill (OMAT failed, analysis.json d.D3)"
    out["statisticalChecksAllPass"] = all(v["passes"] for v in out.values() if isinstance(v, dict))
    out["adopted"] = False          # rule 4 also needs an orbital maturity input with station skill
    return out


# ---------------------------------------------------------------- TiO2 at stations and points (rule 5)
def ens_json():
    return json.loads((TIO2 / "ensemble.json").read_text())


def station_arrays(ej, scale, names):
    S = ej[scale]["stations"]
    V = {k: np.array([np.nan if s.get(k) is None else s[k] for s in S], float) for k in names}
    return V, np.array([s["tio2"] for s in S]), np.array([s["site"] for s in S]), S


def in_box(p):
    return FINE_BOX[0] <= p["lon"] <= FINE_BOX[2] and FINE_BOX[1] <= p["lat"] <= FINE_BOX[3]


def point_values(pts, ej, blend):
    """Per point: fine (4-product native disc) and g4 (0.25 deg bilinear) product values and the blend."""
    prods = {"wac": {"src": WORK / "tio2_64.tif"},
             **{k: {"src": TIO2 / "products" / f"{k}_src.tif"} for k in FINE_NAMES[1:]}}
    fine_st = {(s["site"], s["station"]): s for s in ej["fine"]["stations"]}
    g4_st = {(s["site"], s["station"]): s for s in ej["g4"]["stations"]}
    for p in pts:
        key = (p["site"], p["station"])
        if p["site"].startswith("Chang"):
            p["fine"] = {k: ej["fine"]["products"][k]["held"][p["site"]]["raw"] for k in FINE_NAMES}
            p["g4"] = {k: ej["g4"]["products"][k]["held"][p["site"]]["raw"] for k in G4_NAMES}
        else:
            p["fine"] = {k: fine_st[key].get(k) for k in FINE_NAMES} if key in fine_st else \
                {k: float(v[0]) for k, v in te.station_values(prods, [dict(p, posKm=1.5)], "native").items()}
            p["g4"] = {k: g4_st[key].get(k) for k in G4_NAMES} if key in g4_st else \
                {k: te.sample_bilinear(TIO2 / "products" / f"{k}_4.tif", p["lat"], p["lon"]) for k in G4_NAMES}
        for d in (p["fine"], p["g4"]):
            for k in d:
                d[k] = np.nan if d[k] is None else float(d[k])
        p["blend"] = cb.sample(blend["t"], he3.PPD, p["lat"], p["lon"])
        p["lp"] = cb.sample(blend["lp"], he3.PPD, p["lat"], p["lon"])
        p["fn"] = float(m.fluence(p["lat"], p["lon"]))
        p["scale"] = "fine" if in_box(p) and not p["site"].startswith("Chang'e-6") else "g4"
    return pts


class TiO2Fold:
    """Everything the TiO2 inputs need, fitted on the training sites only."""

    def __init__(self, tr, ej, blend_st):
        self.f = {}
        for scale, names in (("fine", FINE_NAMES), ("g4", G4_NAMES)):
            V, y, sites, _ = station_arrays(ej, scale, names)
            keep = np.isin(sites, tr)
            self.f[scale] = te.fold_model(V, y, sites, keep, names)
            mi = np.nanmean(np.stack([V[k] for k in MI]), axis=0)
            ok = keep & np.isfinite(mi)
            self.f[scale]["miSigma"] = float(np.sqrt(np.mean((mi[ok] - y[ok]) ** 2)))
        b, y, sites, _ = blend_st
        keep = np.isin(sites, tr)
        self.bc = te.fit_line(b[keep], y[keep])
        loo = np.full(len(y), np.nan)
        for s in set(sites[keep]):
            c = te.fit_line(b[keep & (sites != s)], y[keep & (sites != s)])
            loo[keep & (sites == s)] = np.polyval(c, b[keep & (sites == s)])
        self.blend_sigma = float(np.sqrt(np.nanmean((loo[keep] - y[keep]) ** 2)))

    def at(self, p, kind):
        if kind == "C-blend":
            return max(0.0, float(np.polyval(self.bc, p["blend"]))), self.blend_sigma
        fm = self.f[p["scale"]]
        vals = p[p["scale"]]
        e, v = te.ensemble_point(vals, fm["coefs"], fm["weights"])
        if kind == "C-ens":
            return e, float(np.sqrt(fm["s0"] ** 2 + v))
        mi = [vals[k] for k in MI if np.isfinite(vals.get(k, np.nan))]
        return (float(np.mean(mi)), fm["miSigma"]) if mi else (e, float(np.sqrt(fm["s0"] ** 2 + v)))


# ---------------------------------------------------------------- fold model and predictions
class Fold:
    def __init__(self, tr, samples, station_val, ej, blend_st, no_glass=False):
        self.tr = tr
        self.he = he_fit(samples, [s for s in tr if s in APOLLO], no_glass=no_glass)
        self.t = TiO2Fold(tr, ej, blend_st)
        self.floor = min(v for k, v in station_val.items() if k[0] in tr)

    def predict(self, points, kind, floor=None):
        a, b = self.he["beta"]
        ts, sg = zip(*(self.t.at(p, kind) for p in points))
        t, sig = float(np.mean(ts)), float(np.sqrt(np.mean(np.square(sg))))
        x = np.array([1.0, t])
        c = a + b * t
        s = float(np.sqrt(self.he["tau2"] + x @ self.he["cov"] @ x + (b * sig) ** 2))
        f = self.floor if floor is None else floor
        return {"t": t, "sigmaT": sig, "c": c, "s": s, "lo": max(f, c - Z * s), "hi": c + Z * s, "floor": f}


def lha_predict(variant, train_rows, points, f_ref):
    fits = {k: v1.Fit(k, train_rows, f_ref) for k in "AB"}
    out = [v2.band(fits, p["blend"], p["fn"], p["lp"], variant) for p in points]
    c, lo, hi = (float(np.mean([o[i] for o in out])) for i in range(3))
    return {"c": c, "lo": lo, "hi": hi}


# ---------------------------------------------------------------- scoring
def score_rows(pred, truth):
    """pred: {site: {c, lo, hi}} for the 9 sites (LOSO) + Chang'e-6 (+ Chang'e-5 reported)."""
    rows = []
    for s in SITES9 + ["Chang'e-6"]:
        y = truth[s]
        p = pred[s]
        rows.append({"site": s, "truth": round(y, 3), "central": round(p["c"], 2), "low": round(p["lo"], 2),
                     "high": round(p["hi"], 2), "inside": bool(p["lo"] <= y <= p["hi"]),
                     "is": round(v2.score(p["lo"], p["hi"], y, y), 2)})
    r9 = np.array([r["central"] - r["truth"] for r in rows[:9]])
    rel = np.abs(r9) / np.array([r["truth"] for r in rows[:9]])
    p5 = pred["Chang'e-5"]
    ce6 = rows[9]
    return {"rows": rows, "losoRmse": round(float(np.sqrt(np.mean(r9 ** 2))), 3),
            "medianAbsPct": round(float(np.median(rel) * 100), 1),
            "coverage9": f"{sum(r['inside'] for r in rows[:9])}/9", "ce6Inside": ce6["inside"],
            "meanIntervalScore10": round(float(np.mean([r["is"] for r in rows])), 2),
            "meanWidth10": round(float(np.mean([r["high"] - r["low"] for r in rows])), 2),
            "ce6": {"central": ce6["central"], "low": ce6["low"], "high": ce6["high"],
                    "err": round(ce6["central"] - ce6["truth"], 2), "is": ce6["is"]},
            "ce5": {"central": round(p5["c"], 2), "low": round(p5["lo"], 2), "high": round(p5["hi"], 2),
                    "overlapsSpan": bool(p5["lo"] <= CE5_SPAN[1] and p5["hi"] >= CE5_SPAN[0]),
                    "is": round(v2.score(p5["lo"], p5["hi"], *CE5_SPAN), 2)}}


def km(p, q):
    return te.km(p["lat"], p["lon"], q["lat"], q["lon"])


def centroid(points):
    return {"lat": float(np.mean([p["lat"] for p in points])), "lon": float(np.mean([p["lon"] for p in points]))}


# ---------------------------------------------------------------- main evaluation
def evaluate(truth_sets, pts, station_val, samples, ej, blend_st, f_ref, no_glass=False, floors=(None,)):
    tests = SITES9 + ["Chang'e-6", "Chang'e-5"]
    folds = {s: Fold([x for x in SITES9 if x != s], samples, station_val, ej, blend_st, no_glass) for s in SITES9}
    full = Fold(SITES9, samples, station_val, ej, blend_st, no_glass)
    fold_of = lambda s: folds[s] if s in SITES9 else full
    pred = {}
    for kind in INPUTS:
        for fl in floors:
            key = kind if fl is None else f"{kind}, floor {fl}"
            pred[key] = {s: fold_of(s).predict(pts[s], kind, fl) for s in tests}
    # LHA-1.1 / LHA-1.2 (fitted on Slyuta at the landing point, refitted in each fold) and LHA-1.2 refit on T*
    base = v1.site_table(blend_st[3]["t"], blend_st[3]["lp"])[:9]
    for label, variant, fit_truth in (("LHA-1.1", ("A", "central", 0.0, False), None),
                                      ("LHA-1.2", ("B", "max", m.FLOOR_PPB, True), None),
                                      ("LHA-1.2 form refit on T*", ("B", "max", m.FLOOR_PPB, True), "T*")):
        rows = [dict(r, measured=truth_sets[fit_truth][r["name"]]) if fit_truth else r for r in base]
        pred[label] = {s: lha_predict(variant, [r for r in rows if r["name"] != s], pts[s], f_ref) for s in tests}
    scores = {t: {k: score_rows(p, truth_sets[t]) for k, p in pred.items()} for t in truth_sets}
    return pred, scores, folds, full


def local_correction(kind, folds_inner, pts, truth, fold_pred):
    """Rule 8: distance-decay correction from in-fold LOSO residuals of the training sites."""
    out = {}
    for s in SITES9 + ["Chang'e-6", "Chang'e-5"]:
        train = [x for x in SITES9 if x != s]
        num = den = 0.0
        for i in train:
            r = truth[i] - folds_inner[(s, i)].predict(pts[i], kind)["c"]
            w = np.exp(-km(centroid(pts[i]), centroid(pts[s])) / DECAY_KM)
            num += w * r
            den += w
        corr = num / (1 + den)
        p = dict(fold_pred[s])
        p["c"] += corr
        p["lo"] = max(p["floor"], p["lo"] + corr)
        p["hi"] += corr
        p["corr"] = corr
        out[s] = p
    return out


def blend_grid():
    lat = (90 - (np.arange(180 * he3.PPD) + 0.5) / he3.PPD)[:, None]
    t, lp, quality = he3.tio2_composite({"tio2": WORK / "tio2_64.tif"}, lat)
    return {"t": t, "lp": lp, "lat": lat}


def blend_stations(ej, blend):
    S = ej["fine"]["stations"]
    b = np.array([cb.sample(blend["t"], he3.PPD, s["lat"], s["lon"]) for s in S])
    return b, np.array([s["tio2"] for s in S]), np.array([s["site"] for s in S]), blend


# ---------------------------------------------------------------- grids and inventory (rule 11)
def kg_grid(h, ppd):
    edges = 90 - np.arange(h + 1) / ppd
    area = (inventory.MOON_RADIUS_M ** 2 * np.radians(1 / ppd)
            * np.abs(np.sin(np.radians(edges[:-1])) - np.sin(np.radians(edges[1:]))))[:, None]
    return 1e-9 * inventory.DENSITY_KG_M3 * inventory.DEPTH_M * area


def band_grid(fold, t, sig, lat):
    a, b = fold.he["beta"]
    C = fold.he["cov"]
    c = a + b * t
    s = np.sqrt(fold.he["tau2"] + C[0, 0] + 2 * C[0, 1] * t + C[1, 1] * t * t + (b * sig) ** 2)
    polar = np.broadcast_to(np.abs(lat) > m.UNCONSTRAINED_ABOVE_LAT, t.shape)
    mask = lambda x: np.where(polar | ~np.isfinite(t), np.nan, x)
    return {"he3": mask(c), "he3_low": mask(np.maximum(fold.floor, c - Z * s)), "he3_high": mask(c + Z * s),
            "he3_sigma": mask(s), "tio2_input": mask(t), "tio2_sigma": mask(np.broadcast_to(sig, t.shape))}


def read_tif(p):
    return gdal.Open(str(p)).ReadAsArray().astype(np.float64)


def input_grid_g4(kind, full, blend):
    """0.25 deg TiO2 input and sigma for C-ens / C-MI (C-blend is done at 16 ppd)."""
    e, es = read_tif(TIO2 / "ensemble_tio2.tif"), read_tif(TIO2 / "ensemble_tio2_sigma.tif")
    if kind == "C-ens":
        return e, es
    mi = np.nanmean(np.stack([read_tif(TIO2 / "products" / f"{k}_4.tif") for k in MI]), axis=0)
    ok = np.isfinite(mi)
    return np.where(ok, mi, e), np.where(ok, full.t.f["g4"]["miSigma"], es)


def grids(full, blend):
    """Global layers for every candidate: C-blend at 16 ppd (inventory there, 0.25 deg by block mean), others 0.25 deg."""
    out, tons = {}, {}
    lat4 = (90 - (np.arange(720) + 0.5) / 4)[:, None]
    for kind in INPUTS:
        if kind == "C-blend":
            t = np.maximum(np.polyval(full.t.bc, blend["t"]), 0.0)
            L = band_grid(full, t, full.t.blend_sigma, blend["lat"])
            kg = kg_grid(L["he3"].shape[0], he3.PPD)
            tons[kind] = {k: inventory.tonnes(L[k], kg) for k in ("he3_low", "he3", "he3_high")}
            L = {k: v1.to_grid(v)[1] for k, v in L.items()}
        else:
            t, s = input_grid_g4(kind, full, blend)
            L = band_grid(full, t, s, lat4)
            kg = kg_grid(720, 4)
            tons[kind] = {k: inventory.tonnes(L[k], kg) for k in ("he3_low", "he3", "he3_high")}
        out[kind] = L
    return out, tons


def write_layers(L, kind):
    OUT.mkdir(parents=True, exist_ok=True)
    for k, a in L.items():
        v1.write_tif(OUT / f"{k}.tif", a, 4)
        q = np.where(np.isfinite(a), np.round(a / 0.01), -32768)
        (OUT / f"{k}.i16").write_bytes(np.clip(q, -32768, 32767).astype("<i2").tobytes())


def fine(kind, res):
    """1/76 deg nearside box from the chosen input's 76 ppd TiO2, in 10 deg row blocks."""
    from . import he3_fine as hf
    dst = OUT / "fine"
    dst.mkdir(parents=True, exist_ok=True)
    a, b = res["heFit"]["beta"]
    C = np.array(res["heFit"]["cov"])
    tau2, floor = res["heFit"]["tau2"], res["floorPpb"]
    if kind == "C-ens":
        srcs = [gdal.Open(str(TIO2 / "ensemble_tio2_76.tif")), gdal.Open(str(TIO2 / "ensemble_tio2_sigma_76.tif"))]
    elif kind == "C-MI":
        srcs = [gdal.Open(str(TIO2 / "products" / f"{k}_76.tif")) for k in MI] + \
               [gdal.Open(str(TIO2 / "ensemble_tio2_76.tif")), gdal.Open(str(TIO2 / "ensemble_tio2_sigma_76.tif"))]
    else:
        srcs = [gdal.Open(str(WORK / "tio2_wac_76.tif"))]
    ref = srcs[0]
    w, h = ref.RasterXSize, ref.RasterYSize
    names = ("he3_fine", "he3_fine_low", "he3_fine_high", "he3_fine_sigma")
    outs = {}
    for n in names:
        d = gdal.GetDriverByName("GTiff").Create(str(dst / f"{n}.tif"), w, h, 1, gdal.GDT_Float32,
                                                 ["COMPRESS=DEFLATE", "PREDICTOR=3", "TILED=YES", "BIGTIFF=IF_SAFER"])
        d.SetGeoTransform(ref.GetGeoTransform())
        d.SetProjection(ref.GetProjection())
        d.GetRasterBand(1).SetNoDataValue(float("nan"))
        outs[n] = d
    gt = ref.GetGeoTransform()
    sums = {n: [0.0, 0] for n in names}
    for y0 in range(0, h, hf.ROWS):
        n_ = min(hf.ROWS, h - y0)
        rd = lambda ds: ds.GetRasterBand(1).ReadAsArray(0, y0, w, n_).astype(np.float64)
        if kind == "C-ens":
            t, sig = rd(srcs[0]), rd(srcs[1])
        elif kind == "C-MI":
            mi = np.nanmean(np.stack([rd(srcs[0]), rd(srcs[1])]), axis=0)
            ok = np.isfinite(mi)
            t = np.where(ok, mi, rd(srcs[2]))
            sig = np.where(ok, res["miSigmaFine"], rd(srcs[3]))
        else:
            t = np.maximum(np.polyval(res["blendCorrection"], rd(srcs[0])), 0)
            sig = np.full_like(t, res["blendSigma"])
        lat = (gt[3] + (y0 + np.arange(n_) + 0.5) * gt[5])[:, None]
        c = a + b * t
        s = np.sqrt(tau2 + C[0, 0] + 2 * C[0, 1] * t + C[1, 1] * t * t + (b * sig) ** 2)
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
    # check: block means of the fine central back to 0.25 deg against the global candidate grid (19 x 19 pixels)
    fc = gdal.Open(str(dst / "he3_fine.tif"))
    g = read_tif(OUT / "he3.tif")
    diffs = []
    for y0 in range(0, h - 19 + 1, 19 * 40):
        blk = fc.GetRasterBand(1).ReadAsArray(0, y0, w, 19 * 40).astype(np.float64)
        bm = np.nanmean(blk.reshape(40, 19, w // 19, 19), axis=(1, 3))
        r0 = int(round((90 - (gt[3] + y0 * gt[5])) * 4))
        c0 = int(round((gt[0] + 180) * 4))
        diffs.append((bm - g[r0:r0 + 40, c0:c0 + w // 19]).ravel())
    d = np.concatenate(diffs)
    d = d[np.isfinite(d)]
    meta = {"id": VERSION + " fine", "input": kind, "box": hf.BOX, "ppd": hf.PPD,
            "meanPpb": {k: round(s_ / c_, 3) for k, (s_, c_) in sums.items()},
            "checkVsGlobal": {"meanDiff": round(float(d.mean()), 3), "share|d|<0.5": round(float(np.mean(np.abs(d) < 0.5)), 4),
                              "note": "fine TiO2 is finer than the 0.25 deg input; differences are expected where "
                                      "the two ensemble scales differ"},
            "caveat": "same candidate model on 400 m TiO2; the uncertainty is not smaller"}
    (dst / "fine.json").write_text(json.dumps(meta, indent=2) + "\n")
    print(json.dumps(meta, indent=1))


# ---------------------------------------------------------------- run
def run():
    OUT.mkdir(parents=True, exist_ok=True)
    truth_sets, pts, station_val, samples = truths()
    ej = ens_json()
    blend = blend_grid()
    bst = blend_stations(ej, blend)
    allp = [p for v in pts.values() for p in v]
    point_values(allp, ej, blend)
    f_ref = float(np.mean([m.fluence(lat, lon) for _, lat, lon, _ in cb.SITES[:6]]))
    pred, scores, folds, full = evaluate(truth_sets, pts, station_val, samples, ej, bst, f_ref,
                                         floors=(None, 0.38, 0.0))
    # sensitivity: without the Shorty glass in the He-3 fit
    pred_ng, scores_ng, _, _ = evaluate(truth_sets, pts, station_val, samples, ej, bst, f_ref, no_glass=True)
    # rule 10: best candidate by mean interval score on T*
    best = min(INPUTS, key=lambda k: scores["T*"][k]["meanIntervalScore10"])
    # rule 8: local residual correction for the best candidate
    inner = {(s, i): Fold([x for x in SITES9 if x not in (s, i)], samples, station_val, ej, bst)
             for s in SITES9 + ["Chang'e-6"] for i in SITES9 if i != s}
    for s in ("Chang'e-5",):
        for i in SITES9:
            inner[(s, i)] = inner[("Chang'e-6", i)]
    loc = {}
    for t in ("T*", "old"):
        p = local_correction(best, inner, pts, truth_sets[t], pred[best])
        loc[t] = score_rows(p, truth_sets[t])
    gain_rmse = scores["T*"][best]["losoRmse"] - loc["T*"]["losoRmse"]
    local_ok = bool(gain_rmse >= 0.2 and all(loc[t]["meanIntervalScore10"] < scores[t][best]["meanIntervalScore10"]
                                             for t in ("T*", "old")))
    # in-sample published range on T* (full fit at the truth stations)
    published = {s: full.predict(pts[s], best) for s in SITES9}
    inside_pub = {s: bool(published[s]["lo"] <= truth_sets["T*"][s] <= published[s]["hi"]) for s in SITES9}
    inside_pub_old = {s: bool(published[s]["lo"] <= SLYUTA[s] <= published[s]["hi"]) for s in SITES9}
    # gate (rule 10)
    B, L = scores["T*"][best], scores["T*"]["LHA-1.2"]
    Bo, Lo = scores["old"][best], scores["old"]["LHA-1.2"]
    cond = {"isLowerTstar": B["meanIntervalScore10"] < L["meanIntervalScore10"],
            "isLowerOld": Bo["meanIntervalScore10"] < Lo["meanIntervalScore10"],
            "rmseLowerTstar": B["losoRmse"] < L["losoRmse"],
            "ce6AbsErrNotWorse": bool(abs(B["ce6"]["err"]) <= abs(L["ce6"]["err"])),
            "publishedRange9of9Tstar": all(inside_pub.values())}
    core = cond["rmseLowerTstar"] and cond["ce6AbsErrNotWorse"] and cond["publishedRange9of9Tstar"] and cond["isLowerTstar"]
    if core and cond["isLowerOld"]:
        verdict = "pass"
    elif core and B["ce6"]["is"] < L["ce6"]["is"]:
        verdict = "pass with stated reason (truth change, rule 1; Chang'e-6 interval score better)"
    else:
        verdict = "fail: LHA-1.2 stays"
    mat = maturity_checks({"primary": (samples, {}),
                           "withoutShortyGlass": (sample_table(no_pyroclastic=True), {}),
                           "withProxyChemistry": (sample_table(with_proxies=True), {"with_proxy_cores": True})})
    layers, tons = grids(full, blend)
    write_layers(layers[best], best)
    old12 = json.loads((DATA / "candidate" / "lha-1.2-v2" / "candidate.json").read_text())["tonnesTop3mBelow70"]
    he = full.he
    res = {"id": VERSION, "status": "candidate, not published", "date": "2026-12-20", "chosenInput": best,
           "verdict": verdict, "gate": cond,
           "truth": {k: {s: round(v, 3) for s, v in d.items()} for k, d in truth_sets.items()},
           "stationValues": {f"{a}|{b}": round(v, 3) for (a, b), v in sorted(station_val.items())},
           "heFit": {"beta": [float(x) for x in he["beta"]], "cov": he["cov"].tolist(), "tau2": he["tau2"],
                     "sigma2": he["sigma2"], "tau": round(float(np.sqrt(he["tau2"])), 3),
                     "sigma": round(float(np.sqrt(he["sigma2"])), 3),
                     "n": len(fit_set(samples, APOLLO)), "sites": len(APOLLO),
                     "noShortyGlass": {k: [round(float(x), 4) for x in v] if k == "beta" else round(float(v), 4)
                                       for k, v in he_fit(samples, APOLLO, no_glass=True).items() if k in ("beta", "tau2")}},
           "floorPpb": round(full.floor, 3), "floorStation": min(station_val, key=station_val.get),
           "blendCorrection": [float(x) for x in full.t.bc], "blendSigma": full.t.blend_sigma,
           "miSigmaFine": full.t.f["fine"]["miSigma"], "miSigmaG4": full.t.f["g4"]["miSigma"],
           "maturity": mat,
           "scores": scores, "scoresNoShortyGlass": {t: {k: {kk: v[kk] for kk in ("losoRmse", "meanIntervalScore10", "ce6")}
                                                           for k, v in d.items()} for t, d in scores_ng.items()},
           "localCorrection": {"input": best, "decayKm": DECAY_KM, "scores": loc, "rmseGainTstar": round(gain_rmse, 3),
                               "adopted": local_ok},
           "publishedRangeAtSites": {s: {k: round(v, 2) for k, v in published[s].items()} for s in SITES9},
           "publishedInsideTstar": inside_pub, "publishedInsideOld": inside_pub_old,
           "lha12LandingPointLooVsSlyuta": round(v1.Fit("B", v1.site_table(blend["t"], blend["lp"])[:9], f_ref).loo, 3),
           "tonnesTop3mBelow70": {**tons, "LHA-1.2": {"he3_low": old12["candidateV2"]["he3_low"], "he3": old12["candidateV2"]["he3"],
                                                      "he3_high": old12["candidateV2"]["he3_high"]},
                                  "LHA-1.1": {k: old12["lha11"][k] for k in ("he3_low", "he3", "he3_high")}},
           "files": sorted(p.name for p in OUT.glob("*") if p.suffix in (".tif", ".i16")),
           "grid": "0.25 deg, 1440 x 720; i16 = Int16 LE x 0.01, nodata -32768; NaN above 70 deg"}
    (OUT / "candidate.json").write_text(json.dumps(res, indent=1, default=float) + "\n")
    summary(res)
    return res


def summary(res):
    print("chosen", res["chosenInput"], "verdict", res["verdict"], res["gate"])
    for t in ("T*", "old", "plain"):
        print("== truth", t)
        for k, v in res["scores"][t].items():
            print(f"{k:32s} RMSE {v['losoRmse']:5.2f} cov {v['coverage9']} CE6in {v['ce6Inside']!s:5} IS {v['meanIntervalScore10']:6.2f}"
                  f" W {v['meanWidth10']:5.2f} CE6 {v['ce6']['central']:5.2f} [{v['ce6']['low']:.2f},{v['ce6']['high']:.2f}]"
                  f" CE5 {v['ce5']['central']:5.2f} span {v['ce5']['overlapsSpan']}")
    print(json.dumps(res["tonnesTop3mBelow70"]))
    print(json.dumps(res["localCorrection"]["rmseGainTstar"]), res["localCorrection"]["adopted"])
    print(json.dumps(res["maturity"], indent=0))


if __name__ == "__main__":
    if sys.argv[1:] == ["fine"]:
        r = json.loads((OUT / "candidate.json").read_text())
        fine(r["chosenInput"], r)
    else:
        run()
