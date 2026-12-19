"""Kaguya MI FeO and OMAT (Lemelin et al. 2019), 4 ppd, 50S-50N."""
import numpy as np
from ..config import RAW, WORK
from ..gdalutil import degree_vrts, done, global_raster, map_strips

DIR = RAW / "mi"
FILES = {  # layer: (file, valid range; outside = artefact, set to no data)
    "feo": ("Lunar_Kaguya_MIMap_MineralDeconv_FeOWeightPercent_50N50S.tif", (0.0, 30.0)),
    "omat": ("Lunar_Kaguya_MIMap_MineralDeconv_OpticalMaturityIndex_50N50S.tif", (0.001, 1.0)),
}


def prepare():
    out = {}
    for name, (fname, (lo, hi)) in FILES.items():
        src, raw, value = DIR / fname, WORK / f"{name}_4_raw.tif", WORK / f"{name}_4.tif"
        if not done(raw, src):
            global_raster(degree_vrts(src, name), raw, 4, resampling="near")
        if not done(value, raw):
            map_strips(raw, value, lambda a, lat: np.where((a >= lo) & (a <= hi), a, np.nan))
        out[name] = {"value": value, "display": None}
    return out
