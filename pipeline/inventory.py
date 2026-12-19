"""Global He-3 inventory in the top 3 m (central, low, high, shares, intercept sensitivity) and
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


def summary(paths, cal):
    """paths: {"he3", "he3_low", "he3_high", "he3_quality": raster}, cal: calibrate.fit result."""
    a, gt = read(paths["he3"])
    h, w = a.shape
    lat_edges = gt[3] + np.arange(h + 1) * gt[5]
    lat = ((lat_edges[:-1] + lat_edges[1:]) / 2)[:, None]
    lon = (gt[0] + (np.arange(w) + 0.5) * gt[1])[None, :]
    area = (MOON_RADIUS_M ** 2 * np.radians(gt[1])
            * np.abs(np.sin(np.radians(lat_edges[:-1])) - np.sin(np.radians(lat_edges[1:]))))[:, None]
    kg_per_ppb = 1e-9 * DENSITY_KG_M3 * DEPTH_M * area
    central = tonnes(a, kg_per_ppb)
    polar = np.abs(lat) > he3_model.UNCONSTRAINED_ABOVE_LAT
    highland = read(paths["he3_quality"])[0] == 1
    # A is linear in its intercept: total(a') = total + (a' - a) * sum(Fn / F_ref * kg per ppb)
    per_a = tonnes(np.broadcast_to(he3_model.fluence(lat, lon) / cal["fRef"], a.shape), kg_per_ppb)
    a0 = cal["A"]["coef"][0]
    a_lo, a_hi = cal["A"]["looCoefRange"][0][0], cal["A"]["looCoefRange"][1][0]
    out = {"globalTonnesTop3m": central,
           "tonnesTop3m": {"low": tonnes(read(paths["he3_low"])[0], kg_per_ppb), "central": central,
                           "high": tonnes(read(paths["he3_high"])[0], kg_per_ppb)},
           "centralExcludingAbove70Tonnes": tonnes(a, kg_per_ppb, ~polar),
           "shareAbove70": round(tonnes(a, kg_per_ppb, polar) / central, 3),
           "shareHighland": round(tonnes(a, kg_per_ppb, highland) / central, 3),
           "highlandDefinition": HIGHLAND,
           "interceptSensitivity": {
               "note": "central total with the A intercept at the lowest and highest value of the "
                       "nine leave-one-out refits (slope unchanged)",
               "intercept": a0, "interceptLooRange": [a_lo, a_hi],
               "tonnesTop3m": [round(central + (a_lo - a0) * per_a), round(central + (a_hi - a0) * per_a)]},
           "depthM": DEPTH_M, "densityKgM3": DENSITY_KG_M3, "medianPpb": {}}
    lat, lon = lat[:, 0], lon[0]
    for name, boxes in REGIONS.items():
        vals = np.concatenate([a[np.ix_((lat >= s) & (lat <= n), (lon >= we) & (lon <= e))].ravel()
                               for s, n, we, e in boxes])
        out["medianPpb"][name] = round(float(np.nanmedian(vals)), 2)
    return out
