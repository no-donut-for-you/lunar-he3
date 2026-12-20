"""He-3 inventory below 70 deg in the top 3 m (central, low, high, shares, intercept sensitivity) and
regional medians, from the 16 ppd He-3 layers."""
import numpy as np
from osgeo import gdal
from . import he3_model
from .config import MOON_RADIUS_M

DEPTH_M, DENSITY_KG_M3 = 3.0, 1660.0      # Crawford (2015), after Carrier et al. (1991)
REGIONS = {  # (south, north, west, east) boxes, as in research/science-review.md section 0
    "Mare Tranquillitatis": [(3, 15, 20, 38)],
    "Western Oceanus Procellarum": [(5, 30, -65, -45)],
    "Far-side highlands": [(-20, 20, 140, 180), (-20, 20, -180, -140)],
}
HIGHLAND = "he3_quality == 1: TiO2 mostly from Lunar Prospector because WAC TiO2 is near or below " \
           "2 wt% (a low-titanium proxy for highlands; it also takes in the lowest-Ti mare)"


def read(path):
    ds = gdal.Open(str(path))
    return ds.ReadAsArray().astype(np.float64), ds.GetGeoTransform()


def tonnes(ppb, kg_per_ppb, where=True):
    return round(float(np.nansum(np.where(where, ppb, 0) * kg_per_ppb) / 1000))


def summary(paths, cal, floor_alt_low=None):
    """paths: {"he3", "he3_low", "he3_high", "he3_alt_a", "he3_quality": raster}, cal: calibrate.fit result.
    floor_alt_low: {floor ppb: low raster} for the floor disclosure. Every layer is no data above 70 deg, so all
    totals are for the Moon below 70 deg."""
    a, gt = read(paths["he3"])
    h, w = a.shape
    lat_edges = gt[3] + np.arange(h + 1) * gt[5]
    lat = ((lat_edges[:-1] + lat_edges[1:]) / 2)[:, None]
    lon = (gt[0] + (np.arange(w) + 0.5) * gt[1])[None, :]
    area = (MOON_RADIUS_M ** 2 * np.radians(gt[1])
            * np.abs(np.sin(np.radians(lat_edges[:-1])) - np.sin(np.radians(lat_edges[1:]))))[:, None]
    kg_per_ppb = 1e-9 * DENSITY_KG_M3 * DEPTH_M * area
    central = tonnes(a, kg_per_ppb)
    low_a = read(paths["he3_low"])[0]
    low = tonnes(low_a, kg_per_ppb)
    highland = read(paths["he3_quality"])[0] == 1
    valid = np.isfinite(a)
    # B is linear in its intercept: total(a') = total + (a' - a) * sum(kg per ppb over the estimated cells)
    per_a = tonnes(np.where(valid, 1.0, np.nan), kg_per_ppb)
    a0 = cal["B"]["coef"][0]
    a_lo, a_hi = cal["B"]["looCoefRange"][0][0], cal["B"]["looCoefRange"][1][0]
    floor = he3_model.FLOOR_PPB
    at_floor = np.isclose(low_a, floor, atol=1e-4) & valid
    area_b = np.broadcast_to(area, a.shape)
    over = valid & (a > he3_model.OVERFLOW_ABOVE)
    peak = np.unravel_index(np.nanargmax(a), a.shape)
    out = {"scope": f"Moon below {he3_model.UNCONSTRAINED_ABOVE_LAT} deg latitude (no estimate above)",
           "tonnesTop3m": {"low": low, "central": central, "high": tonnes(read(paths["he3_high"])[0], kg_per_ppb)},
           "altATonnesTop3m": tonnes(read(paths["he3_alt_a"])[0], kg_per_ppb),
           "shareHighland": round(tonnes(a, kg_per_ppb, highland) / central, 3),
           "highlandDefinition": HIGHLAND,
           "floor": {"floorPpb": floor, "lowAreaAtFloorShare": round(float(area_b[at_floor].sum() / area_b[valid].sum()), 3)},
           "interceptSensitivity": {
               "note": "central total with the B intercept at the lowest and highest value of the "
                       "nine leave-one-out refits (slope unchanged)",
               "intercept": a0, "interceptLooRange": [a_lo, a_hi],
               "tonnesTop3m": [round(central + (a_lo - a0) * per_a), round(central + (a_hi - a0) * per_a)]},
           "overflow": {"aboveCentralPpb": he3_model.OVERFLOW_ABOVE,
                        "shareOfArea": round(float(area_b[over].sum() / area_b[valid].sum()), 6),
                        "maxPpb": round(float(a[peak]), 2), "maxAt": [round(float(lat[peak[0], 0]), 2),
                                                                     round(float(lon[0, peak[1]]), 2)]},
           "depthM": DEPTH_M, "densityKgM3": DENSITY_KG_M3, "medianPpb": {}}
    for f, path in (floor_alt_low or {}).items():
        t = tonnes(read(path)[0], kg_per_ppb)
        if f == 0:
            out["floor"]["lowWithoutFloorTonnes"] = t
            out["floor"]["floorShareOfLow"] = round(1 - t / low, 3)
        else:
            out["floor"]["alternative"] = {"floorPpb": f, "lowTonnesTop3m": t}
    lat, lon = lat[:, 0], lon[0]
    for name, boxes in REGIONS.items():
        vals = np.concatenate([a[np.ix_((lat >= s) & (lat <= n), (lon >= we) & (lon <= e))].ravel()
                               for s, n, we, e in boxes])
        out["medianPpb"][name] = round(float(np.nanmedian(vals)), 2)
    return out
