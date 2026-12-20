"""Fit LHA calibrations A and B (LHA-1.2: B central) on the TiO2 the map reads at the nine sample sites."""
import numpy as np
from . import he3_model as m

# Slyuta, Abdrakhimov and Galimov (2007) LPSC XXXVIII #2175, Table 1 ("most representative",
# strongly bound He-3, ppb); LRO-era landing coordinates (research/science-datasets.md section 2).
SITES = [("Apollo 11", 0.674, 23.473, 15.1), ("Apollo 12", -3.012, -23.422, 7.1),
         ("Apollo 14", -3.645, -17.471, 5.7), ("Apollo 15", 26.132, 3.634, 4.4),
         ("Apollo 16", -8.973, 15.500, 1.4), ("Apollo 17", 20.191, 30.772, 8.0),
         ("Luna 16", -0.513, 56.364, 7.9), ("Luna 20", 3.787, 56.625, 3.1),
         ("Luna 24", 12.714, 62.213, 3.4)]

CC_STP_TO_PPB = 3.016 / 22414.0 * 1e9   # 1 cm3 STP of 3He per g = 1.3456e5 ppb by mass

# Independent checks, never fitted (DOIs verified via doi.org and Crossref 2026-12-19): bulk-soil 3He = 4He x (3He/4He), converted with CC_STP_TO_PPB.
INDEPENDENT = [
    {"name": "Chang'e-5", "lat": 43.06, "lon": -51.92, "measured": 3.74, "measuredRange": [2.53, 4.56],
     "doi": "10.1038/s43247-023-00937-9", "year": 2023,
     "title": "Weak influence of the secondary surface processes on the regolith of Chang'E-5 landing site",
     "authors": "Li, Junjie; Li, Ziying; Huang, Zhixin; et al. (20 authors)",
     "source": "Li, J. et al. (2023) Commun. Earth Environ. 4, 278, doi:10.1038/s43247-023-00937-9, "
               "Supplementary Data 1: three bulk soils, 4He 4.49, 7.86, 8.51 x 1e-2 cm3 STP/g, "
               "3He/4He 4.18, 3.91, 3.98 x 1e-4 -> 2.53, 4.14, 4.56 ppb (mean 3.74)",
     # a second bulk-soil study of another Chang'e-5 scoop reads three times higher: report both
     "measuredLow": 3.74, "measuredHigh": 11.2,
     "measuredHighSource": "Zhang, X. et al. (2024) Earth Planet. Sci. Lett. 637, 118725, "
                           "doi:10.1016/j.epsl.2024.118725: scooped soil CE5C0600YJFM00306, 0.2 to 1 mg "
                           "subsamples by total fusion and step heating (summed), mean 4He "
                           "(19.85 +/- 2.1) x 1e-2 cm3 STP/g, 3He/4He (4.20 +/- 0.02) x 1e-4 -> 11.2 ppb",
     "measuredDois": ["10.1038/s43247-023-00937-9", "10.1016/j.epsl.2024.118725"],
     "sampleTio2": 5.00,
     "sampleTio2Source": "Li, C. et al. (2022) Natl Sci. Rev. 9, nwab188, doi:10.1093/nsr/nwab188, "
                         "Table 1 (XRF bulk soil)"},
    {"name": "Chang'e-6", "lat": -41.6, "lon": -153.98, "measured": 4.42, "measuredRange": [2.69, 5.99],
     "doi": "10.1038/s41561-026-02042-w", "year": 2026,
     "title": "Deeper solar wind penetration on the Moon's farside from noble gas records",
     "authors": "Zhang, Xu-Hang; Su, Fei; Li, You-Juan; et al. (13 authors)",
     "source": "Zhang, X.-H. et al. (2026) Nature Geoscience 19, 887-892, doi:10.1038/s41561-026-02042-w: "
               "regolith aliquots, mean 4He (7.9 +/- 2.4) x 1e-2 cm3 STP/g (4.8 to 10.7), "
               "3He/4He (4.16 +/- 0.15) x 1e-4 -> 4.42 ppb (2.69 to 5.99)",
     "sampleTio2": 2.7,
     "sampleTio2Source": "Li, C. et al. (2024) Natl Sci. Rev. 11, nwae328, doi:10.1093/nsr/nwae328, "
                         "Table 2 (two scooped soils, 2.7 wt% each; local basalt 5.08 wt%)"},
]


def residual_note(site):
    r = site["modelled"] - site["measured"]
    inside = site["low"] <= site["measured"] <= site["high"]
    word = "over" if r > 0 else "under"
    return (f"map {word}estimates by {abs(r):.1f} ppb ({site['modelled'] / site['measured']:.2f}x); "
            f"measured value {'inside' if inside else 'outside'} the map range")


def sample(grid, ppd, lat, lon, half=1):
    """Mean of the (2 half + 1)^2 cell window around a point on a global -180..180 grid."""
    r, c = int((90 - lat) * ppd), int((lon + 180) * ppd)
    rows = np.clip(np.arange(r - half, r + half + 1), 0, grid.shape[0] - 1)
    cols = np.arange(c - half, c + half + 1) % grid.shape[1]
    return float(np.nanmean(grid[np.ix_(rows, cols)]))


def stats(pred, y):
    rmse = float(np.sqrt(np.mean((pred - y) ** 2)))
    r2 = float(1 - np.sum((pred - y) ** 2) / np.sum((y - y.mean()) ** 2))
    return round(rmse, 3), round(r2, 3)


def fit_eval(design, y):
    """Least squares on design columns; in-sample and leave-one-out statistics."""
    coef = np.linalg.lstsq(design, y, rcond=None)[0]
    loo, loo_coef = np.empty_like(y), []
    for i in range(len(y)):
        keep = np.arange(len(y)) != i
        ci = np.linalg.lstsq(design[keep], y[keep], rcond=None)[0]
        loo[i] = design[i] @ ci
        loo_coef.append(ci)
    rmse, r2 = stats(design @ coef, y)
    loo_coef = np.array(loo_coef)
    return coef, {"rmse": rmse, "r2": r2, "looRmse": stats(loo, y)[0],
                  "looCoefRange": [[round(float(v), 4) for v in loo_coef.min(axis=0)],
                                   [round(float(v), 4) for v in loo_coef.max(axis=0)]]}


def fit(tio2_grid, ppd):
    names, lat, lon, y = zip(*SITES)
    lat, lon, y = np.array(lat), np.array(lon), np.array(y)
    t = np.array([sample(tio2_grid, ppd, a, o) for a, o in zip(lat, lon)])
    fn = m.fluence(lat, lon)
    f_ref = float(fn[:6].mean())                     # mean over the six Apollo sites, as in LHA-1.0
    w = fn / f_ref
    ca, sa = fit_eval(np.column_stack([w, t * w]), y)
    cb, sb = fit_eval(np.column_stack([np.ones_like(t), t]), y)
    rc = stats(m.model_b(m.DING, t), y)
    # does the sample set prefer a different tail shielding? (leave-one-out RMSE of A over s)
    loo_by_s = {}
    for s in np.round(np.arange(0, 1.01, 0.1), 1):
        fs = m.fluence(lat, lon, shield=s)
        ws = fs / fs[:6].mean()
        loo_by_s[float(s)] = fit_eval(np.column_stack([ws, t * ws]), y)[1]["looRmse"]
    return {"A": {"coef": [round(float(v), 4) for v in ca], **sa},
            "B": {"coef": [round(float(v), 4) for v in cb], **sb},
            "C": {"rmse": rc[0], "r2": rc[1]}, "n": len(y), "fRef": round(f_ref, 4),
            "rangeWidenPpb": max(sa["looRmse"], sb["looRmse"]),
            "fluenceCheck": {"shieldUsed": round(m.SHIELD, 3), "looRmseByShield": loo_by_s},
            "sites": [{"name": n, "lat": a, "lon": o, "measured": v, "tio2Map": round(float(ti), 2),
                       "fn": round(float(f), 3)} for n, a, o, v, ti, f in zip(names, lat, lon, y, t, fn)]}
