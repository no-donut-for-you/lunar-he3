"""LOLA LDEM_64 -> elevation (m), slope (deg), hillshade and shaded-colour elevation."""
import numpy as np
from osgeo import gdal
from ..catalog import LAYERS
from ..config import MOON_RADIUS_M, RAW, WORK
from ..gdalutil import (M_PER_DEG, colorize, degree_vrts, done, global_raster, map_strips,
                        new_like, strips)
from ..ramps import gdaldem_file

SRC = RAW / "lola" / "ldem_64.lbl"  # detached PDS3 label for ldem_64.img
PPD = 64
SUN_AZ, SUN_ALT = np.radians(315.0), np.radians(45.0)


def gradients(a, lat, ppd=PPD):
    """dz/deast and dz/dnorth in m/m on the sphere (x spacing shrinks with cos(lat))."""
    dy = M_PER_DEG / ppd
    dx = dy * np.maximum(np.cos(np.radians(lat)), 1e-3)[:, None]
    gx = (np.roll(a, -1, axis=1) - np.roll(a, 1, axis=1)) / (2 * dx)
    gy = -np.gradient(a, axis=0) / dy
    return gx, gy


def slope(a, lat, ppd=PPD):
    gx, gy = gradients(a, lat, ppd)
    return np.degrees(np.arctan(np.hypot(gx, gy)))


def hillshade(a, lat):
    gx, gy = gradients(a, lat)
    light = (np.sin(SUN_AZ) * np.cos(SUN_ALT), np.cos(SUN_AZ) * np.cos(SUN_ALT), np.sin(SUN_ALT))
    shade = (-gx * light[0] - gy * light[1] + light[2]) / np.sqrt(gx ** 2 + gy ** 2 + 1)
    return np.where(np.isnan(a), 0, np.clip(shade, 0, 1) * 254 + 1)


def shaded_colour(rgba_path, shade_path, out):
    """Multiply a colour relief by the hillshade so elevation reads as terrain."""
    rgba, shade = gdal.Open(str(rgba_path)), gdal.Open(str(shade_path))
    dst = new_like(out, rgba, bands=4, dtype=gdal.GDT_Byte, nodata=None)
    for y0, y1, _, _ in strips(rgba):
        c = rgba.ReadAsArray(0, y0, rgba.RasterXSize, y1 - y0).astype(np.float32)
        s = shade.ReadAsArray(0, y0, rgba.RasterXSize, y1 - y0).astype(np.float32) / 255
        c[:3] *= 0.35 + 0.65 * s
        for b in range(4):
            dst.GetRasterBand(b + 1).WriteArray(c[b].astype(np.uint8), 0, y0)
    dst = None
    return out


def prepare():
    radius = WORK / "lola_radius_64.tif"
    if not done(radius, SRC):
        global_raster(degree_vrts(SRC, "lola", unscale=True), radius, PPD, resampling="near")
    out = {k: WORK / f"{k}_64.tif" for k in ("elevation", "slope", "hillshade")}
    if not done(out["elevation"], radius):
        map_strips(radius, out["elevation"], lambda a, lat: a - MOON_RADIUS_M)
    if not done(out["slope"], out["elevation"]):
        map_strips(out["elevation"], out["slope"], slope, pad=1)
    if not done(out["hillshade"], out["elevation"]):
        map_strips(out["elevation"], out["hillshade"], hillshade, pad=1, dtype=gdal.GDT_Byte, nodata=0)
    meta = LAYERS["elevation"]
    rgba = WORK / "elevation_rgba.tif"
    shaded = WORK / "elevation_shaded.tif"
    if not done(shaded, out["elevation"], out["hillshade"]):
        colorize(out["elevation"], gdaldem_file("elevation", meta["ramp"], meta["vmin"], meta["vmax"]), rgba)
        shaded_colour(rgba, out["hillshade"], shaded)
    return {"elevation": {"value": out["elevation"], "display": shaded},
            "slope": {"value": out["slope"], "display": None},
            "hillshade": {"value": None, "display": out["hillshade"]}}
