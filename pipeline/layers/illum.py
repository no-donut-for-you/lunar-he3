"""LOLA polar average solar visibility and PSR masks (65-90 deg, polar stereographic)."""
import numpy as np
from ..config import MOON_LL, RAW, WORK
from osgeo import gdal
from ..catalog import LAYERS
from ..gdalutil import colorize, done, map_strips, new_like, sh, strips
from ..ramps import gdaldem_file

PPD = 32
COVERAGE_LAT = 65.0   # products are defined poleward of 65 deg; square corners dropped
FEATHER_DEG = 1.0
SRC = RAW / "illum"


def polar_to_global(kind, out):
    """Warp both polar caps onto the global grid (unscaled values, NaN elsewhere)."""
    caps = [SRC / f"{kind}_65{h}_240M_201608.LBL" for h in "NS"]
    if done(out, *caps):
        return out
    vrts = []
    for cap in caps:
        vrt = WORK / f"{cap.stem}.vrt"
        sh("gdal_translate", "-q", "-of", "VRT", "-unscale", "-ot", "Float32", cap, vrt)
        vrts.append(vrt)
    sh("gdalwarp", "-overwrite", "-q", "-t_srs", MOON_LL, "-te", -180, -90, 180, 90,
       "-tr", 1 / PPD, 1 / PPD, "-r", "average", "-srcnodata", -32768, "-dstnodata", "nan",
       "-wo", "SOURCE_EXTRA=16", "-co", "TILED=YES", "-co", "COMPRESS=DEFLATE", *vrts, out)
    return out


def cap(a, lat):
    """Keep only the polar caps the products are defined for (|lat| >= 65)."""
    return np.where(np.abs(lat)[:, None] >= COVERAGE_LAT, a, np.nan)


def feathered(name, value):
    """Colour relief whose alpha fades in over 65-66 deg, so the cap edge is soft."""
    meta = LAYERS[name]
    rgba = colorize(value, gdaldem_file(name, meta["ramp"], meta["vmin"], meta["vmax"]),
                    WORK / f"{name}_rgba.tif")
    out = WORK / f"{name}_feathered.tif"
    if done(out, rgba):
        return out
    ds = gdal.Open(str(rgba))
    dst = new_like(out, ds, bands=4, dtype=gdal.GDT_Byte, nodata=None)
    gt = ds.GetGeoTransform()
    for y0, y1, _, _ in strips(ds):
        c = ds.ReadAsArray(0, y0, ds.RasterXSize, y1 - y0).astype(np.float32)
        lat = gt[3] + (np.arange(y0, y1) + 0.5) * gt[5]
        c[3] *= np.clip((np.abs(lat) - COVERAGE_LAT) / FEATHER_DEG, 0, 1)[:, None]
        for b in range(4):
            dst.GetRasterBand(b + 1).WriteArray(c[b].astype(np.uint8), 0, y0)
    dst = None
    return out


def prepare():
    raw = {k: polar_to_global(k, WORK / f"{k.lower()}_{PPD}_raw.tif") for k in ("AVGVISIB", "LPSR")}
    out = {"illumination": WORK / f"illumination_{PPD}.tif", "psr": WORK / f"psr_{PPD}.tif"}
    if not done(out["illumination"], raw["AVGVISIB"], __file__):
        map_strips(raw["AVGVISIB"], out["illumination"], lambda a, lat: cap(a * 100, lat))
    if not done(out["psr"], raw["LPSR"], __file__):
        map_strips(raw["LPSR"], out["psr"], lambda a, lat: cap(np.clip(a, 0, 1) * 100, lat))
    return {k: {"value": p, "display": feathered(k, p)} for k, p in out.items()}
