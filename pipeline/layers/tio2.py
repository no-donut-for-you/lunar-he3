"""LROC WAC TiO2 (Sato et al. 2017), eight 70x90 deg tiles -> global 64 ppd wt%."""
from ..config import RAW, WORK
from ..gdalutil import degree_vrts, done, global_raster, map_strips
from ..sources import TIO2_TILES
import numpy as np

SRCS = [RAW / "tio2" / f"{t}.IMG" for t in TIO2_TILES]
VALID = (0.0, 40.0)   # outside this range = processing artefact, set to no data


def prepare():
    raw = WORK / "tio2_64_raw.tif"
    if not done(raw, *SRCS):
        pieces = [p for s in SRCS for p in degree_vrts(s, s.stem.lower())]
        global_raster(pieces, raw, 64, nodata=-3.4028227e+38)
    value = WORK / "tio2_64.tif"
    if not done(value, raw):
        map_strips(raw, value, lambda a, lat: np.where((a >= VALID[0]) & (a <= VALID[1]), a, np.nan))
    return {"tio2": {"value": value, "display": None}}
