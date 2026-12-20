"""He-3 model LHA-1.2: formulas only (calibration in calibrate.py, inputs in layers/he3.py).

Changes from LHA-1.1 (research/lha-1.2-review.md, amendment R1b in decisions/log.md, 2026-12-20):
- Central = B (C0 = a + b T, no fluence term; leave-one-out RMSE 2.76 vs 3.34 ppb for A). A is kept as the
  declared alternative layer he3_alt_a.
- Range width w = max(LOO RMSE of A, LOO RMSE of B) + 1 ppb x Lunar Prospector share, A/B/C envelope.
- Low = min(A, max(0.85, min(A, B, C) - w)): a 0.85 ppb floor (an assumption, 0.47 ppb the stated alternative),
  and the range always contains A.
- Every He-3 layer is no data poleward of 70 deg, where no sample constrains the model.

Changes from LHA-1.0 (research/science-review.md):
- A and B are refitted on the TiO2 the map itself reads at the sample sites.
- WAC TiO2 below its 2 wt% detection limit is replaced by Lunar Prospector GRS TiO2.
- Magnetotail shielding is physical: the Moon is inside the tail for ~4.5 of 29.53 days around
  full Moon (Hapgood 2007), and inside the tail it still meets the plasma sheet for ~25 of those
  ~108 hours (Hapgood 2007: 10 to 40 h per month), so the tail blocks ~77% of the flux there.

Interface: he3_ppb(tio2, lp_weight, lat_deg, lon_deg, cal) -> {"he3", "he3_low", "he3_high", "he3_alt_a"}
    tio2 wt% (NaN unknown), lp_weight 0..1 (share of Lunar Prospector TiO2 in the blend), lat/lon broadcastable cell centres,
    cal = calibrate.fit(...) result.
"""
import numpy as np

VERSION = "LHA-1.2"
DATE = "2026-12-20"
# The version this one replaces, frozen as published (data/release/lha-1.1/grids/manifest.json), for the site's
# versions table and "what changed" notes.
PREVIOUS = {"id": "LHA-1.1", "date": "2026-12-19", "release": "downloads/lha-1.1/", "central": "A (with fluence)",
            "rangeWidenPpb": 3.34, "looRmseCentral": 3.34, "floorPpb": 0.0, "polarMask": "tiles only",
            "tonnesTop3m": {"low": 66632, "central": 423327, "high": 1323902},
            "tonnesTop3mBelow70": {"low": 66632, "central": 419273, "high": 1254139},
            "medianPpb": {"Mare Tranquillitatis": 11.33, "Western Oceanus Procellarum": 10.27, "Far-side highlands": 1.6},
            "shareHighland": 0.612, "interceptSensitivity": [240697, 685123],
            "sites": {"Apollo 11": 11.07, "Chang'e-5": 8.34, "Chang'e-6": 9.9},
            "coverage": {"calibrationLoo": "7/9", "independent12": "1/3", "independent11": "1/2"},
            "intervalScore": {"11 tests": 15.04, "12 tests": 16.6}}
LUNATION_D = 29.53
TAIL_DAYS = 4.5                      # Hapgood (2007): 4 to 5 days in the magnetotail per lunation
PLASMA_SHEET_H = 25.0                # Hapgood (2007): 10 to 40 h per month in the plasma sheet
F_TAIL = TAIL_DAYS / LUNATION_D      # fraction of the orbit inside the tail
SHIELD = 1 - PLASMA_SHEET_H / (TAIL_DAYS * 24)   # share of the flux the tail blocks while inside
DING = (1.379, 1.072)                # alternative C, Ding et al. (2023): C0 = 1.379 + 1.072 T
LOW_TI_EXTRA = 1.0                   # ppb added to the range where TiO2 is Lunar Prospector based
UNCONSTRAINED_ABOVE_LAT = 70
FLOOR_PPB = 0.85                     # Apollo 16 1.4 ppb x lowest (lowest bulk analysis / site mean), 2.53 / 3.74 (Chang'e-5 Li 2023)
FLOOR_ALT_PPB = 0.47                 # same with the Chang'e-5 mean of both studies (3.74 and 11.2 ppb)
OVERFLOW_ABOVE = 18
QUALITY = {0: "mostly WAC TiO2 (blend weight >= 0.5)",
           1: "mostly Lunar Prospector GRS TiO2 (WAC near or below its 2 wt% detection limit)",
           "nodata": "above 70 deg latitude: no estimate (model unconstrained)"}


def fluence(lat_deg, lon_deg, f=F_TAIL, shield=SHIELD):
    """Normalised solar-wind fluence on [0, 1]: cos(lat) times the share of a lunation's
    cos-weighted flux not blocked by the tail (g / 2 with full shielding, eq. F of LHA-1.0)."""
    lat, p = np.radians(lat_deg), np.abs(np.radians((np.asarray(lon_deg) + 180) % 360 - 180))
    fp = f * np.pi
    g = np.where(p <= np.pi * (0.5 - f), 2 + np.sin(p - fp) - np.sin(p + fp),
                 np.where(p <= np.pi * (0.5 + f), 1 + np.sin(p - fp), 2.0))
    return np.cos(lat) * (2 - shield * (2 - g)) / 2


def model_a(coef, tio2, fn, f_ref):
    """Calibration A: C0 = (a + b T) Fn / F_ref."""
    return (coef[0] + coef[1] * tio2) * fn / f_ref


def model_b(coef, tio2):
    """Calibration B (no fluence): C0 = a + b T."""
    return coef[0] + coef[1] * tio2


def he3_ppb(tio2, lp_weight, lat_deg, lon_deg, cal, floor=FLOOR_PPB):
    fn = fluence(lat_deg, lon_deg)
    a = model_a(cal["A"]["coef"], tio2, fn, cal["fRef"])
    b = model_b(cal["B"]["coef"], tio2)
    c = model_b(DING, tio2)
    stack = np.stack(np.broadcast_arrays(a, b, c))
    widen = cal["rangeWidenPpb"] + LOW_TI_EXTRA * lp_weight
    low = np.minimum(a, np.maximum(floor, stack.min(axis=0) - widen))
    polar = np.abs(np.asarray(lat_deg)) > UNCONSTRAINED_ABOVE_LAT
    out = lambda x: np.where(polar, np.nan, np.broadcast_to(x, stack.shape[1:])).astype(np.float32)
    return {"he3": out(b), "he3_low": out(low), "he3_high": out(stack.max(axis=0) + widen), "he3_alt_a": out(a)}


def meta(cal):
    """Model description for the manifest."""
    ca, cb = cal["A"]["coef"], cal["B"]["coef"]
    return {
        "id": VERSION, "date": DATE,
        "central": f"B: C0 = {cb[0]:.3f} + {cb[1]:.3f} T",
        "alternatives": {"A_fluence": f"C0 = ({ca[0]:.3f} + {ca[1]:.3f} T) * Fn / {cal['fRef']:.3f} (layer he3_alt_a)",
                         "C_ding2023": f"C0 = {DING[0]} + {DING[1]} T"},
        "bounds": f"low = min(A, max({FLOOR_PPB}, min(A, B, C) - w)), high = max(A, B, C) + w, "
                  f"w = {cal['rangeWidenPpb']:.2f} ppb (the larger leave-one-out RMSE of A and B) + {LOW_TI_EXTRA} ppb x "
                  "Lunar Prospector share of the TiO2 blend",
        "rangeWidenPpb": cal["rangeWidenPpb"], "fRef": cal["fRef"],
        "floorPpb": FLOOR_PPB, "floorIsAssumption": True, "floorAlternativePpb": FLOOR_ALT_PPB,
        "floor": f"{FLOOR_PPB} ppb = Apollo 16 site value 1.4 ppb (Slyuta et al. 2007) x 2.53 / 3.74, the lowest ratio of a "
                 "single bulk analysis to its site mean (Chang'e-5, Li, J. et al. 2023); with the Chang'e-5 mean of both "
                 f"published studies it would be {FLOOR_ALT_PPB} ppb. An assumption, not a measurement",
        "fluence": f"Fn = cos(lat) * (2 - s (2 - g(p))) / 2, magnetotail f = {TAIL_DAYS}/{LUNATION_D} "
                   f"= {F_TAIL:.3f} of the orbit, s = {SHIELD:.2f} (plasma sheet ~{PLASMA_SHEET_H:.0f} h "
                   f"of ~{TAIL_DAYS * 24:.0f} h in the tail); near-side centre = "
                   f"{float(fluence(0, 0)):.2f} of far side. Used by alternative A only. Hapgood (2007) Ann. Geophys. 25, "
                   "2037-2044, doi:10.5194/angeo-25-2037-2007",
        "latitudeAssumption": "B has no latitude term: it assumes He-3 retention does not fall with latitude between "
                              "26 deg (the highest sample site) and 70 deg; no sample tests this",
        "fit": {"A": cal["A"], "B": cal["B"], "C_ding2023": cal["C"], "n": cal["n"],
                "fluenceCheck": cal["fluenceCheck"]},
        "tio2": "Blend of WAC TiO2 (Sato et al. 2017, 16 ppd mean) and Lunar Prospector GRS TiO2 "
                "(Prettyman et al. 2006, 2 deg bins, Gaussian sigma 2 deg, bilinear): all WAC at >= 2.5 wt%, "
                "all LP at <= 1.5 wt%, linear between, weight blurred (sigma 0.25 deg); faded to LP over 68-70 deg; "
                "WAC > 15 wt% poleward of 60 deg dropped as artefacts; floor 0.3 wt%",
        "quality": QUALITY,
        "unconstrainedAboveLat": UNCONSTRAINED_ABOVE_LAT,
        "polarMask": f"every He-3 layer (central, low, high, alt A, quality, fine) is no data poleward of "
                     f"{UNCONSTRAINED_ABOVE_LAT} deg; totals are for the Moon below {UNCONSTRAINED_ABOVE_LAT} deg",
        "overflowAbove": OVERFLOW_ABOVE,
        "previous": PREVIOUS,
        "credit": "Helunar LHA-1.2, calibrated on Slyuta et al. (2007) site values with the map's own TiO2; "
                  "TiO2 Sato et al. (2017) and Prettyman et al. (2006); alternative A after Fa and Jin (2007) / "
                  "Shukla et al. (2020) with magnetotail timing from Hapgood (2007); alternative C Ding et al. (2023)",
    }
