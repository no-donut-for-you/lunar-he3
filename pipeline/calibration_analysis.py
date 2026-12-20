"""LHA-1.3 step 1 analyses (a), (b), (d) on data/calibration/samples.csv, as pre-registered in decisions/log.md
(2026-12-20, "LHA-1.3 step 1"). Writes data/calibration/analysis.json.
Run: pipeline/.venv/bin/python -m pipeline.calibration_analysis
"""
import json
import numpy as np
from . import calibrate
from .calibration_samples import CAL, ROOT, SITE_TIO2, read, fnum, map_tio2_grid

SPAN_CE5 = (3.74, 11.2)          # Chang'e-5 measured span (Li 2023, Zhang 2024), scored once
TEST_SITES = ["Apollo 11", "Apollo 12", "Apollo 14", "Apollo 15", "Apollo 16", "Apollo 17",
              "Luna 16", "Luna 20", "Luna 24"]
SLYUTA = {n: v for n, _, _, v in calibrate.SITES}
RNG = np.random.default_rng(20261220)


PYROCLASTIC = {"74220", "74001", "74002"}        # orange / black glass at Shorty crater (exploratory exclusion only)


def sample_table(surface_only=False, no_imputed=False, with_proxies=False, no_pyroclastic=False):
    """Bulk analyses averaged per sample (core sections are separate samples)."""
    by = {}
    for r in read(CAL / "samples.csv"):
        h = fnum(r["he3_ppb"])
        if r["is_bulk"] != "yes" or h is None or r["material"] not in ("soil", "core", "trench"):
            continue
        if surface_only and r["material"] == "core":
            continue
        if no_imputed and r["he3_derivation"].startswith("ratio_imputed"):
            continue
        if no_pyroclastic and (r["soil_id"] or r["sample_id"]) in PYROCLASTIC:
            continue
        proxy = "proxy" in r["chem_source"]          # chemistry from another sample (site or nearest depth)
        section = (r["depth_cm"] or f"split {r['split']}") if r["material"] == "core" else ""
        key = (r["mission"], r["soil_id"] or r["sample_id"], section)
        d = by.setdefault(key, dict(site=r["mission"], sample=key[1], depth=key[2], station=r["station"],
                                    material=r["material"], lat=fnum(r["lat"]), lon=fnum(r["lon"]), he3=[],
                                    proxy=proxy, tio2=None if proxy and not with_proxies else fnum(r["tio2_wt"]),
                                    is_feo=None if proxy and not with_proxies else fnum(r["is_feo"]),
                                    tio2_any=fnum(r["tio2_wt"]), mz=fnum(r["mz_um"])))
        d["he3"].append(h)
    out = []
    for d in by.values():
        d["n"] = len(d["he3"])
        d["he3_sd"] = float(np.std(d["he3"], ddof=1)) if d["n"] > 1 else None
        d["he3_all"] = d["he3"]
        d["he3"] = float(np.mean(d["he3"]))
        out.append(d)
    return out


def ols(X, y):
    beta, *_ = np.linalg.lstsq(X, y, rcond=None)
    return beta


def ols_p(X, y):
    """OLS coefficients and two-sided p-values (normal approximation for the t statistic)."""
    from math import erfc, sqrt
    beta = ols(X, y)
    res = y - X @ beta
    dof = max(len(y) - X.shape[1], 1)
    cov = (res @ res / dof) * np.linalg.pinv(X.T @ X)
    se = np.sqrt(np.diag(cov))
    return beta, [float(erfc(abs(b / s) / sqrt(2))) if s > 0 else None for b, s in zip(beta, se)]


DESIGNS = {
    "M0": lambda s: np.column_stack([np.ones(len(s)), [x["tio2"] for x in s]]),
    "M1": lambda s: np.column_stack([np.ones(len(s)), [x["tio2"] for x in s], [x["is_feo"] for x in s]]),
    "M2": lambda s: np.column_stack([np.ones(len(s)), [x["tio2"] for x in s],
                                     [x["tio2"] * x["is_feo"] for x in s]]),
}


def loso(samples, design):
    """Leave-one-site-out predictions at sample level."""
    y = np.array([x["he3"] for x in samples])
    X = design(samples)
    sites = np.array([x["site"] for x in samples])
    pred = np.empty_like(y)
    for s in set(sites):
        k = sites != s
        pred[~k] = X[~k] @ ols(X[k], y[k])
    return pred, y


def rmse(a, b):
    return float(np.sqrt(np.mean((np.asarray(a) - np.asarray(b)) ** 2)))


def analysis_a(samples):
    fit_set = [x for x in samples if x["tio2"] is not None and x["is_feo"] is not None and x["site"] in TEST_SITES]
    sites = sorted({x["site"] for x in fit_set})
    out = {"n_samples": len(fit_set), "n_sites": len(sites), "sites": sites, "models": {}}
    for name, design in DESIGNS.items():
        y = np.array([x["he3"] for x in fit_set])
        beta, p = ols_p(design(fit_set), y)
        pred, _ = loso(fit_set, design)
        boot = []
        for _ in range(2000):                    # site-cluster bootstrap of the last coefficient
            pick = RNG.choice(sites, len(sites), replace=True)
            s = [x for site in pick for x in fit_set if x["site"] == site]
            if len({x["site"] for x in s}) < 3:
                continue
            boot.append(ols(design(s), np.array([x["he3"] for x in s]))[-1])
        lo, hi = np.percentile(boot, [2.5, 97.5])
        out["models"][name] = {"coef": [round(float(b), 4) for b in beta], "olsP": [None if v is None else float(f"{v:.3g}")
                                                                                 for v in p],
                               "inSampleRmse": round(rmse(design(fit_set) @ beta, y), 3),
                               "losoRmse": round(rmse(pred, y), 3),
                               "lastCoefBoot95": [round(float(lo), 4), round(float(hi), 4)]}
    m = out["models"]
    for k in ("M1", "M2"):
        ci = m[k]["lastCoefBoot95"]
        m[k]["maturitySignificant"] = bool((ci[0] > 0 or ci[1] < 0) and m["M0"]["losoRmse"] - m[k]["losoRmse"] >= 0.3)
    # M0 on every sample with TiO2 (no Is/FeO needed): the slope used in (d)
    t_set = [x for x in samples if x["tio2"] is not None and x["site"] in TEST_SITES]
    y = np.array([x["he3"] for x in t_set])
    beta = ols(DESIGNS["M0"](t_set), y)
    pred, _ = loso(t_set, DESIGNS["M0"])
    out["M0_allTiO2"] = {"n": len(t_set), "coef": [round(float(b), 4) for b in beta],
                         "losoRmse": round(rmse(pred, y), 3), "inSampleRmse": round(rmse(DESIGNS["M0"](t_set) @ beta, y), 3)}
    return out


def pooled_sd(groups):
    num = sum(np.sum((np.array(g) - np.mean(g)) ** 2) for g in groups)
    dof = sum(len(g) - 1 for g in groups)
    return (float(np.sqrt(num / dof)) if dof else None), dof


def analysis_b(samples, m0):
    a, b = m0
    rep = [x["he3_all"] for x in samples if x["n"] > 1]
    by_site, res_site, by_cell, res_cell = {}, {}, {}, {}
    for x in samples:
        by_site.setdefault(x["site"], []).append(x["he3"])
        if x["lat"] is not None:
            cell = (x["site"], int(np.floor(x["lat"] * 4)), int(np.floor(x["lon"] * 4)))
            by_cell.setdefault(cell, []).append(x["he3"])
        if x["tio2"] is not None:
            r = x["he3"] - (a + b * x["tio2"])
            res_site.setdefault(x["site"], []).append(r)
            if x["lat"] is not None:
                res_cell.setdefault(cell, []).append(r)
    big = lambda d: [v for v in d.values() if len(v) >= 3]
    out = {}
    for name, groups in [("replicate", rep), ("withinSite", big(by_site)), ("withinSiteResidualM0", big(res_site)),
                         ("withinCell", big(by_cell)), ("withinCellResidualM0", big(res_cell))]:
        sd, dof = pooled_sd(groups)
        out[name] = {"pooledSd": None if sd is None else round(sd, 3), "dof": dof, "groups": len(groups)}
    out["perSite"] = {s: {"n": len(v), "mean": round(float(np.mean(v)), 3),
                          "sd": round(float(np.std(v, ddof=1)), 3) if len(v) > 1 else None,
                          "min": round(min(v), 3), "max": round(max(v), 3)} for s, v in sorted(by_site.items())}
    return out


def lm_position(site):
    for n, lat, lon, _ in calibrate.SITES:
        if n == site:
            return lat, lon
    for s in calibrate.INDEPENDENT:
        if s["name"] == site:
            return s["lat"], s["lon"]


def scores(pred, truth):
    r = np.array([pred[s] - truth[s] for s in TEST_SITES])
    rel = np.abs(r) / np.array([truth[s] for s in TEST_SITES])
    return {"losoRmse": round(rmse(r, 0), 3), "medianAbsPct": round(float(np.median(rel) * 100), 1),
            "meanAbsPct": round(float(np.mean(rel) * 100), 1),
            "halfWidth2of3": round(float(np.quantile(np.abs(r), 2 / 3)), 2),
            "halfWidth9of10": round(float(np.quantile(np.abs(r), 0.9)), 2),
            "residuals": {s: round(float(pred[s] - truth[s]), 2) for s in TEST_SITES}}


def analysis_d(samples, stations, t, ppd):
    # truth = mean of per-sample bulk values; sites without per-sample He-3 fall back to Slyuta's site value
    truth, truth_src = {}, {}
    for s in TEST_SITES:
        v = [x["he3"] for x in samples if x["site"] == s]
        truth[s], truth_src[s] = (float(np.mean(v)), f"{len(v)} samples") if v else (SLYUTA[s], "Slyuta 2007 (no per-sample data)")
    ce6 = [x["he3"] for x in samples if x["site"] == "Chang'e-6"]
    tmap = {s: calibrate.sample(t, ppd, *lm_position(s)) for s in TEST_SITES + ["Chang'e-5", "Chang'e-6"]}
    st = [s for s in stations if s["sample_tio2"] not in ("", None) and s["held_out"] == "no"]
    for s in st:
        s["tmap"] = calibrate.sample(t, ppd, float(s["lat"]), float(s["lon"]))
    tsamp = {s: float(np.mean([x["tio2_any"] for x in samples if x["site"] == s and x["tio2_any"] is not None]))
             for s in TEST_SITES if any(x["tio2_any"] is not None for x in samples if x["site"] == s)}
    for s in TEST_SITES + ["Chang'e-5", "Chang'e-6"]:
        if s not in tsamp:
            tsamp[s] = SITE_TIO2[s][0]

    omat, oppd = omat_grid()
    isfeo_st = {}
    for h in read(CAL / "sources" / "hls_soils.csv"):
        if fnum(h["is_feo"]) is not None:
            isfeo_st.setdefault((h["mission"], h["station"]), []).append(fnum(h["is_feo"]))
    for s in st:
        v = isfeo_st.get((s["site"], s["station"]))
        s["isfeo"] = float(np.mean(v)) if v else None
        s["omat"] = calibrate.sample(omat, oppd, float(s["lat"]), float(s["lon"]))
    omap = {s: calibrate.sample(omat, oppd, *lm_position(s)) for s in tmap}

    def lin(xs, ys):
        return ols(np.column_stack([np.ones(len(xs)), xs]), np.array(ys))

    def predictors(train):
        p = {}
        b0 = lin([tmap[s] for s in train], [SLYUTA[s] for s in train])
        b1 = lin([tmap[s] for s in train], [truth[s] for s in train])
        tr = [x for x in samples if x["site"] in train and x["tio2"] is not None]
        m0 = lin([x["tio2"] for x in tr], [x["he3"] for x in tr])
        sst = [s for s in st if s["site"] in train]
        bc = lin([s["tmap"] for s in sst], [float(s["sample_tio2"]) for s in sst])
        p["D0"] = lambda s: b0[0] + b0[1] * tmap[s]
        p["D1"] = lambda s: b1[0] + b1[1] * tmap[s]
        p["D2"] = lambda s: m0[0] + m0[1] * (bc[0] + bc[1] * tmap[s])
        p["D2oracle"] = lambda s: m0[0] + m0[1] * tsamp[s]
        p["Tcorr"] = lambda s: bc[0] + bc[1] * tmap[s]
        tr2 = [x for x in tr if x["is_feo"] is not None]
        m2 = ols(DESIGNS["M2"](tr2), np.array([x["he3"] for x in tr2]))
        so = [s for s in sst if s["isfeo"] is not None and np.isfinite(s["omat"])]
        mo = lin([s["omat"] for s in so], [s["isfeo"] for s in so])
        def d3(s):
            tc = bc[0] + bc[1] * tmap[s]
            return m2[0] + m2[1] * tc + m2[2] * tc * (mo[0] + mo[1] * omap[s])
        p["D3"] = d3
        p["mo"] = mo
        return p, m0, bc

    loo = {k: {} for k in ("D0", "D1", "D2", "D2oracle", "D3", "Tcorr")}
    for s in TEST_SITES:
        p, _, _ = predictors([x for x in TEST_SITES if x != s])
        for k in loo:
            loo[k][s] = float(p[k](s))
    pall, m0, bc = predictors(TEST_SITES)
    stw = {}
    for s in TEST_SITES:
        by = {}
        for x in samples:
            if x["site"] == s:
                by.setdefault(x["station"], []).append(x["he3"])
        if by:
            stw[s] = round(float(np.mean([np.mean(v) for v in by.values()])), 3)
    out = {"truth": {s: round(v, 3) for s, v in truth.items()}, "truthSource": truth_src, "slyuta": SLYUTA,
           "truthStationWeighted_exploratory": stw,
           "tio2MapAtLm": {s: round(v, 2) for s, v in tmap.items()},
           "tio2SampleSiteMean": {s: round(v, 2) for s, v in tsamp.items()},
           "m0All": [round(float(v), 4) for v in m0], "biasCorrection": [round(float(v), 4) for v in bc],
           "nStationsBias": len(st), "candidates": {}}
    out["isfeoFromOmat"] = {"coef": [round(float(v), 2) for v in pall["mo"]], "omatAtLm": {k: round(float(v), 4) for k, v in omap.items()}}
    for k in ("D0", "D1", "D2", "D2oracle", "D3"):
        sc = scores(loo[k], truth)
        sc["ce6"] = {"pred": round(float(pall[k]("Chang'e-6")), 2), "measured": round(float(np.mean(ce6)), 2) if ce6 else 4.42}
        c5 = float(pall[k]("Chang'e-5"))
        sc["ce5"] = {"pred": round(c5, 2), "insideSpan": SPAN_CE5[0] <= c5 <= SPAN_CE5[1]}
        out["candidates"][k] = sc
    out["candidates"]["D0"]["losoRmseVsSlyuta"] = round(rmse([loo["D0"][s] - SLYUTA[s] for s in TEST_SITES], 0), 3)
    tc = np.array([loo["Tcorr"][s] - tsamp[s] for s in TEST_SITES])
    traw = np.array([tmap[s] - tsamp[s] for s in TEST_SITES])
    out["tio2Error"] = {"rawRmse": round(rmse(traw, 0), 3), "rawMean": round(float(traw.mean()), 3),
                        "correctedLosoRmse": round(rmse(tc, 0), 3),
                        "ce6Corrected": round(float(pall["Tcorr"]("Chang'e-6")), 2),
                        "ce5Corrected": round(float(pall["Tcorr"]("Chang'e-5")), 2)}
    oracle = out["candidates"]["D2oracle"]["losoRmse"]
    out["budget"] = {"oracleSiteRmse": oracle, "slope": round(float(m0[1]), 3),
                     "projectedRmseBySigmaT": {str(sg): round(float(np.sqrt(oracle ** 2 + (m0[1] * sg) ** 2)), 2)
                                               for sg in (round(float(rmse(traw, 0)), 2), out["tio2Error"]["correctedLosoRmse"],
                                                          1.0, 0.7, 0.5, 0.3, 0.0)}}
    return out


def omat_grid():
    """Kaguya MI OMAT, 0.25 deg Int16 grid from data/grids (scale 1e-4, nodata -32768), 50 S to 50 N."""
    g = np.fromfile(ROOT / "data" / "grids" / "omat.i16", dtype="<i2").reshape(720, 1440).astype(np.float64)
    g[g == -32768] = np.nan
    return g * 1e-4, 4


def run():
    samples = sample_table()
    stations = read(CAL / "stations.csv")
    t, ppd = map_tio2_grid()
    res = {"a": analysis_a(samples)}
    res["b"] = analysis_b(samples, res["a"]["M0_allTiO2"]["coef"])
    res["d"] = analysis_d(samples, stations, t, ppd)
    sens = {}
    for name, kw in [("surfaceOnly", dict(surface_only=True)), ("noImputed", dict(no_imputed=True)),
                     ("withChemProxies", dict(with_proxies=True)),
                     ("noPyroclastic_exploratory", dict(no_pyroclastic=True)),
                     ("surfaceNoPyroclastic_exploratory", dict(surface_only=True, no_pyroclastic=True))]:
        s2 = sample_table(**kw)
        sens[name] = {"a": {k: {kk: v[kk] for kk in ("coef", "losoRmse", "lastCoefBoot95")}
                            for k, v in analysis_a(s2)["models"].items()},
                      "d": {k: v["losoRmse"] for k, v in analysis_d(s2, stations, t, ppd)["candidates"].items()}}
    res["sensitivity"] = sens
    res["counts"] = {"bulkSamples": len(samples), "sites": sorted({x["site"] for x in samples}),
                     "withTiO2": sum(1 for x in samples if x["tio2"] is not None),
                     "withTiO2AndIsFeO": sum(1 for x in samples if x["tio2"] is not None and x["is_feo"] is not None)}
    (CAL / "analysis.json").write_text(json.dumps(res, indent=1))
    return res


if __name__ == "__main__":
    r = run()
    print(json.dumps({k: r[k] for k in ("counts",)}, indent=1))
    print(json.dumps(r["a"]["models"], indent=1))
    print(json.dumps({k: v["losoRmse"] for k, v in r["d"]["candidates"].items()}))
