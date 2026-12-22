"""The cut of dataset 1.3.2 (research/lha-1.3-data-1.3.2.md): which He-3 values of LHA-1.3 are left out, and the totals
on the cells that stay. Nothing here changes a value.

  1. No value poleward of MAX_LAT: the two Kaguya MI TiO2 maps end there. From 65 to 70 deg dataset 1.3.1 used the TiO2
     ensemble with no MI member, and no returned soil can test it.
  2. In the MI orbit gaps (he3_quality 1), no filled value more than STEP_PPB above every MI cell within WIN_DEG degrees.
A value from the MI maps (quality 0) below MAX_LAT is never left out.
"""
import numpy as np
from . import candidate_lha13 as C, candidate_lha13_r1 as R, he3_model, inventory

MAX_LAT, STEP_PPB, WIN_DEG = 65, 1.0, 2
KEYS = ("he3_low", "he3", "he3_high")
LAT4 = (90 - (np.arange(720) + 0.5) / 4)[:, None]


def nearby_max(a, half):
    """Largest finite value within half cells of latitude and longitude (longitude wraps); NaN where there is none."""
    v = np.where(np.isfinite(a), a, -np.inf)
    for ax in (0, 1):
        src = v
        for s in range(1, half + 1):
            for d in (s, -s):
                m = np.roll(src, d, axis=ax)
                if ax == 0:
                    m[:s if d > 0 else 0] = -np.inf
                    m[len(m) - s if d < 0 else len(m):] = -np.inf
                v = np.maximum(v, m)
    return np.where(np.isfinite(v), v, np.nan)


def rule4(he3, quality):
    """0.25 deg masks: cells out by latitude, filled cells out by rule 2, and the MI maximum around every cell."""
    has = np.isfinite(he3)
    polar = has & (np.abs(LAT4) > MAX_LAT)
    around = nearby_max(np.where(quality == 0, he3, np.nan), WIN_DEG * 4)
    high = has & ~polar & (quality == 1) & ~(he3 <= around + STEP_PPB)
    return polar, high, around


def fold(samples, truth, station_val, sites):
    f = type("Fold", (), {})()
    f.rel = R.relations(samples, truth, sites)
    f.floor = min(v for k, v in station_val.items() if k[0] in sites)
    return f


def totals(t, sig):
    """The candidate's totals on the cells where t is finite: every relation, no floor, each site left out, and without
    the Apollo 17 orange glass. Same functions and weights as candidate_lha13_r1.totals."""
    samples = R.samples_r1(R.rows_r1()[0])
    truth, _, station_val, _, _ = R.truth_r1(samples)
    kg = C.kg_grid(720, 4)

    def tons(f, rel, floor=None):
        b = R.band(f, t, sig, LAT4, rel, floor)
        return {k: inventory.tonnes(b[k], kg) for k in KEYS}

    def by_relation(f):
        out = {rel: tons(f, rel) for rel in R.RELATIONS}
        c = [out[k]["he3"] for k in ("between", "reml", "siteOls")]
        return {**out, "centralRangeOverRelations": [min(c), max(c)]}

    full = fold(samples, truth, station_val, R.SITES9)
    out = {**by_relation(full), "lowWithoutFloor": tons(full, "between", 0.0)["he3_low"]}
    left = {rel: [tons(fold(samples, truth, station_val, [x for x in R.SITES9 if x != s]), rel)["he3"] for s in R.SITES9]
            for rel in ("between", "reml")}
    out["leaveOneSiteOutCentralRange"] = {k: [min(v), max(v)] for k, v in left.items()}
    R.FIT_EXCLUDE = R.NO_SHORTY
    try:
        return out, by_relation(fold(samples, truth, station_val, R.SITES9))
    finally:
        R.FIT_EXCLUDE = ()


def recounted(r, t, sig):
    """The candidate record with its totals on the kept cells, after proving that the same code gives the published ones."""
    out, shorty = totals(t[0], sig)
    ct = {k: v for k, v in r["tonnesTop3mBelow70"][C.INPUTS[-1]].items() if k != "leaveOneSiteOut"}
    sh = r["sensitivityNoShortyGlass"]["tonnesChosen"]
    assert all(out[k] == ct[k] for k in out) and all(shorty[k] == sh[k] for k in shorty), "published totals not reproduced"
    he3_model.UNCONSTRAINED_ABOVE_LAT = MAX_LAT       # in memory only: the older steps keep their 70 deg
    out, shorty = totals(t[1], sig)
    assert set(out) == set(ct)
    return {**r, "tonnesTop3mBelow70": {**r["tonnesTop3mBelow70"], C.INPUTS[-1]: out},
            "sensitivityNoShortyGlass": {**r["sensitivityNoShortyGlass"], "tonnesChosen": {**sh, **shorty}}}
