"""He-3 model LHA-1.1: formulas only (calibration in calibrate.py, inputs in layers/he3.py).

Changes from LHA-1.0 (research/science-review.md):
- A and B are refitted on the TiO2 the map itself reads at the sample sites.
- WAC TiO2 below its 2 wt% detection limit is replaced by Lunar Prospector GRS TiO2.
- Magnetotail shielding is physical: the Moon is inside the tail for ~4.5 of 29.53 days around
  full Moon (Hapgood 2007), and inside the tail it still meets the plasma sheet for ~25 of those
  ~108 hours (Hapgood 2007: 10 to 40 h per month), so the tail blocks ~77% of the flux there.

Interface: he3_ppb(tio2, lp_weight, lat_deg, lon_deg, cal) -> {"he3", "he3_low", "he3_high"}
    tio2 wt% (NaN unknown), lp_weight 0..1 (share of Lunar Prospector TiO2 in the blend), lat/lon broadcastable cell centres,
    cal = calibrate.fit(...) result.
"""
import numpy as np

VERSION = "LHA-1.1"
LUNATION_D = 29.53
TAIL_DAYS = 4.5                      # Hapgood (2007): 4 to 5 days in the magnetotail per lunation
PLASMA_SHEET_H = 25.0                # Hapgood (2007): 10 to 40 h per month in the plasma sheet
F_TAIL = TAIL_DAYS / LUNATION_D      # fraction of the orbit inside the tail
SHIELD = 1 - PLASMA_SHEET_H / (TAIL_DAYS * 24)   # share of the flux the tail blocks while inside
DING = (1.379, 1.072)                # alternative C, Ding et al. (2023): C0 = 1.379 + 1.072 T
LOW_TI_EXTRA = 1.0                   # ppb added to the range where TiO2 is Lunar Prospector based
UNCONSTRAINED_ABOVE_LAT = 70
OVERFLOW_ABOVE = 18
QUALITY = {0: "mostly WAC TiO2 (blend weight >= 0.5)",
           1: "mostly Lunar Prospector GRS TiO2 (WAC near or below its 2 wt% detection limit)",
           2: "above 70 deg latitude: model unconstrained (Lunar Prospector TiO2)"}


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


def he3_ppb(tio2, lp_weight, lat_deg, lon_deg, cal):
    fn = fluence(lat_deg, lon_deg)
    a = model_a(cal["A"]["coef"], tio2, fn, cal["fRef"])
    b = model_b(cal["B"]["coef"], tio2)
    c = model_b(DING, tio2)
    stack = np.stack(np.broadcast_arrays(a, b, c))
    widen = cal["rangeWidenPpb"] + LOW_TI_EXTRA * lp_weight
    f32 = lambda x: np.asarray(x, dtype=np.float32)
    return {"he3": f32(a), "he3_low": f32(np.maximum(0, stack.min(axis=0) - widen)),
            "he3_high": f32(stack.max(axis=0) + widen)}


def meta(cal):
    """Model description for the manifest."""
    ca, cb = cal["A"]["coef"], cal["B"]["coef"]
    return {
        "id": VERSION,
        "central": f"A: C0 = ({ca[0]:.3f} + {ca[1]:.3f} T) * Fn / {cal['fRef']:.3f}",
        "alternatives": {"B_tio2only": f"C0 = {cb[0]:.3f} + {cb[1]:.3f} T",
                         "C_ding2023": f"C0 = {DING[0]} + {DING[1]} T"},
        "bounds": f"low = max(0, min(A, B, C) - w), high = max(A, B, C) + w, "
                  f"w = {cal['rangeWidenPpb']:.2f} ppb (leave-one-out RMSE of A) + {LOW_TI_EXTRA} ppb x "
                  "Lunar Prospector share of the TiO2 blend",
        "rangeWidenPpb": cal["rangeWidenPpb"],
        "fluence": f"Fn = cos(lat) * (2 - s (2 - g(p))) / 2, magnetotail f = {TAIL_DAYS}/{LUNATION_D} "
                   f"= {F_TAIL:.3f} of the orbit, s = {SHIELD:.2f} (plasma sheet ~{PLASMA_SHEET_H:.0f} h "
                   f"of ~{TAIL_DAYS * 24:.0f} h in the tail); near-side centre = "
                   f"{float(fluence(0, 0)):.2f} of far side. Hapgood (2007) Ann. Geophys. 25, 2037-2044, "
                   "doi:10.5194/angeo-25-2037-2007",
        "fit": {"A": cal["A"], "B": cal["B"], "C_ding2023": cal["C"], "n": cal["n"],
                "fluenceCheck": cal["fluenceCheck"]},
        "tio2": "Blend of WAC TiO2 (Sato et al. 2017, 16 ppd mean) and Lunar Prospector GRS TiO2 "
                "(Prettyman et al. 2006, 2 deg bins, Gaussian sigma 2 deg, bilinear): all WAC at >= 2.5 wt%, "
                "all LP at <= 1.5 wt%, linear between, weight blurred (sigma 0.25 deg); faded to LP over 68-70 deg; "
                "WAC > 15 wt% poleward of 60 deg dropped as artefacts; floor 0.3 wt%",
        "quality": QUALITY,
        "unconstrainedAboveLat": UNCONSTRAINED_ABOVE_LAT,
        "overflowAbove": OVERFLOW_ABOVE,
        "credit": "Helunar LHA-1.1, calibrated on Slyuta et al. (2007) site values with the map's own TiO2; "
                  "fluence after Fa and Jin (2007) / Shukla et al. (2020) with magnetotail timing from "
                  "Hapgood (2007); TiO2 Sato et al. (2017) and Prettyman et al. (2006); "
                  "alternative C Ding et al. (2023)",
    }
