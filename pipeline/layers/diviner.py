"""Diviner bolometric max/min temperature (0.5 deg xyz) -> 4 ppd rasters + midpoint."""
import numpy as np
from osgeo import gdal, osr
from ..config import MOON_LL, RAW, WORK
from ..gdalutil import done, new_like, sh

PPD_SRC, PPD = 2, 4


def xyz_to_tif(src, out):
    """lon lat value text table (cell centres) -> 720 x 360 Float32 GeoTIFF."""
    lon, lat, val = np.loadtxt(src, unpack=True)
    a = np.full((180 * PPD_SRC, 360 * PPD_SRC), np.nan, np.float32)
    a[((90 - lat) * PPD_SRC).astype(int), ((lon + 180) * PPD_SRC).astype(int) % a.shape[1]] = val
    a[a <= 0] = np.nan
    drv = gdal.GetDriverByName("GTiff")
    ds = drv.Create(str(out), a.shape[1], a.shape[0], 1, gdal.GDT_Float32, ["COMPRESS=DEFLATE"])
    ds.SetGeoTransform((-180, 1 / PPD_SRC, 0, 90, 0, -1 / PPD_SRC))
    srs = osr.SpatialReference()
    srs.ImportFromProj4(MOON_LL)
    ds.SetProjection(srs.ExportToWkt())
    ds.GetRasterBand(1).SetNoDataValue(float("nan"))
    ds.GetRasterBand(1).WriteArray(a)
    ds = None
    return out


def prepare():
    out = {}
    for k in ("max", "min"):
        src = RAW / "diviner" / f"diviner_tbol_{k}.xyz"
        half, value = WORK / f"temp_{k}_05.tif", WORK / f"temp_{k}_4.tif"
        if not done(half, src):
            xyz_to_tif(src, half)
        if not done(value, half):
            sh("gdalwarp", "-overwrite", "-q", "-tr", 1 / PPD, 1 / PPD, "-te", -180, -90, 180, 90,
               "-r", "bilinear", "-co", "COMPRESS=DEFLATE", half, value)
        out[f"temp_{k}"] = {"value": value, "display": None}
    mid = WORK / "temperature_4.tif"
    if not done(mid, out["temp_max"]["value"], out["temp_min"]["value"]):
        hi, lo = (gdal.Open(str(out[k]["value"])) for k in ("temp_max", "temp_min"))
        dst = new_like(mid, hi)
        dst.GetRasterBand(1).WriteArray((hi.ReadAsArray() + lo.ReadAsArray()) / 2)
        dst = None
    out["temperature"] = {"value": mid, "display": None}
    return out
