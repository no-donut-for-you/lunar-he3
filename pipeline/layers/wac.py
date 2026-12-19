"""LROC WAC morphology mosaic -> grey basemap (8-bit, 0 = no data)."""
from osgeo import gdal
from ..config import RAW, WORK
from ..gdalutil import degree_vrts, done, global_raster, percentiles

SRC = RAW / "wac" / "WAC_GLOBAL_E000N0000_064P.IMG"


def prepare():
    value = WORK / "basemap_64.tif"
    if not done(value, SRC):
        global_raster(degree_vrts(SRC, "wac"), value, 64, nodata=-3.4028227e+38)
    display = WORK / "basemap_64_byte.tif"
    if not done(display, value):
        lo, hi = percentiles(value, [0.5, 99.8])
        gdal.Translate(str(display), str(value), outputType=gdal.GDT_Byte, noData=0,
                       scaleParams=[[float(lo), float(hi), 1, 255]],
                       creationOptions=["TILED=YES", "COMPRESS=DEFLATE"])
    return {"basemap": {"value": None, "display": display}}
