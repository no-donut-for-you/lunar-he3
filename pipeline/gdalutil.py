"""Shared raster helpers: georeference fixes, global mosaics, COGs, colour, tiles."""
import math
import os
import shutil
import subprocess
from pathlib import Path

import numpy as np
from osgeo import gdal

from .config import COG, IMAGES, MOON_LL, MOON_RADIUS_M, TILE_SRS, TILES, WORK

gdal.UseExceptions()
gdal.SetConfigOption("GDAL_PAM_ENABLED", "NO")   # no .aux.xml sidecars next to outputs
os.environ["GDAL_PAM_ENABLED"] = "NO"
M_PER_DEG = MOON_RADIUS_M * math.pi / 180.0
PROCESSES = max(1, min(6, (os.cpu_count() or 2) - 2))


def sh(*cmd):
    print("+", " ".join(str(c) for c in cmd), flush=True)
    subprocess.run([str(c) for c in cmd], check=True)


def degree_vrts(src, name, band=1, unscale=False):
    """Label a simple cylindrical source in degrees (Moon sphere) and split it at
    180E so every piece lies in -180..180. unscale applies the file's scale/offset.
    Returns VRT paths."""
    ds = gdal.Open(str(src))
    gt, srs = ds.GetGeoTransform(), ds.GetSpatialRef()
    projected = bool(srs and srs.IsProjected())
    unit = M_PER_DEG if projected else 1.0
    w, h = ds.RasterXSize, ds.RasterYSize
    west = gt[0] / unit + (srs.GetProjParm("central_meridian", 0.0) if projected else 0.0)
    north, res = gt[3] / unit, gt[1] / unit
    if abs(w * res - 360.0) < 1.8:
        # global product: snap away label rounding (e.g. LDEM_64 pixel size to 6 digits)
        res, west, north = 360.0 / w, round(west), round(north)
    pieces, eps = [], res / 2
    if west + w * res <= 180.0 + eps or west >= 180.0 - eps:
        spans = [(0, w)]
    else:
        split = round((180.0 - west) / res)
        spans = [(0, split), (split, w)]
    for i, (x0, x1) in enumerate(spans):
        lon0 = west + x0 * res
        if lon0 >= 180.0 - eps:
            lon0 -= 360.0
        out = WORK / f"{name}_{i}.vrt"
        gdal.Translate(str(out), ds, format="VRT", bandList=[band], srcWin=[x0, 0, x1 - x0, h],
                       outputSRS=MOON_LL, unscale=unscale,
                       outputType=gdal.GDT_Float32 if unscale else gdal.GDT_Unknown,
                       outputBounds=[lon0, north, lon0 + (x1 - x0) * res, north - h * res])
        pieces.append(out)
    return pieces


def global_raster(pieces, out, ppd, resampling="average", nodata=None, extra=()):
    """Warp pieces onto the global -180..180 / -90..90 grid at ppd, Float32 GTiff."""
    vrt = Path(out).with_suffix(".src.vrt")
    gdal.BuildVRT(str(vrt), [str(p) for p in pieces])
    args = ["gdalwarp", "-overwrite", "-q", "-te", -180, -90, 180, 90, "-tr", 1 / ppd, 1 / ppd,
            "-r", resampling, "-ot", "Float32", "-dstnodata", "nan", "-multi", "-wo", "NUM_THREADS=ALL_CPUS",
            "-co", "TILED=YES", "-co", "COMPRESS=DEFLATE", "-co", "PREDICTOR=3", "-co", "BIGTIFF=IF_SAFER"]
    if nodata is not None:
        args += ["-srcnodata", nodata]
    sh(*args, *extra, vrt, out)
    return Path(out)


def done(out, *inputs):
    """True if out exists and is newer than every input (skip finished steps)."""
    out = Path(out)
    return out.exists() and all(out.stat().st_mtime >= Path(i).stat().st_mtime for i in inputs)


def percentiles(path, q, size=4096):
    """Percentiles of a raster from a decimated read, ignoring NaN and nodata."""
    ds = gdal.Open(str(path))
    b = ds.GetRasterBand(1)
    a = b.ReadAsArray(buf_xsize=size, buf_ysize=size // 2).astype(np.float64)
    nd = b.GetNoDataValue()
    if nd is not None and not math.isnan(nd):
        a[a == nd] = np.nan
    return np.nanpercentile(a, q)


def strips(ds, rows=1024, pad=0):
    """Yield (y0, y1, ya, yb) row windows with `pad` rows of context on each side."""
    h = ds.RasterYSize
    for y0 in range(0, h, rows):
        y1 = min(h, y0 + rows)
        yield y0, y1, max(0, y0 - pad), min(h, y1 + pad)


def new_like(path, ds, bands=1, dtype=gdal.GDT_Float32, nodata=float("nan")):
    drv = gdal.GetDriverByName("GTiff")
    out = drv.Create(str(path), ds.RasterXSize, ds.RasterYSize, bands, dtype,
                     ["TILED=YES", "COMPRESS=DEFLATE", "BIGTIFF=IF_SAFER"])
    out.SetGeoTransform(ds.GetGeoTransform())
    out.SetProjection(ds.GetProjection())
    if nodata is not None:
        for b in range(1, bands + 1):
            out.GetRasterBand(b).SetNoDataValue(nodata)
    return out


def map_strips(src, dst, fn, pad=0, dtype=gdal.GDT_Float32, nodata=float("nan")):
    """Apply fn(array, lat_centers) strip by strip; fn returns the unpadded rows."""
    ds = gdal.Open(str(src))
    gt = ds.GetGeoTransform()
    out = new_like(dst, ds, dtype=dtype, nodata=nodata)
    band = ds.GetRasterBand(1)
    for y0, y1, ya, yb in strips(ds, pad=pad):
        a = band.ReadAsArray(0, ya, ds.RasterXSize, yb - ya).astype(np.float32)
        lat = gt[3] + (np.arange(ya, yb) + 0.5) * gt[5]
        res = fn(a, lat)[y0 - ya: y0 - ya + (y1 - y0)]
        out.GetRasterBand(1).WriteArray(res, 0, y0)
    out = None
    return Path(dst)


def write_cog(src, name, srs=MOON_LL):
    """Value raster for downloads / range reads, labelled with the Moon sphere."""
    out = COG / f"{name}.tif"
    if done(out, src):
        return out
    gdal.Translate(str(out), str(src), format="COG", outputSRS=srs,
                   creationOptions=["COMPRESS=DEFLATE", "PREDICTOR=3", "OVERVIEWS=AUTO", "BIGTIFF=IF_SAFER"])
    return out


def colorize(src, ramp, out):
    """RGBA via gdaldem color-relief, nodata (NaN) transparent."""
    if done(out, src, ramp):
        return Path(out)
    sh("gdaldem", "color-relief", "-q", "-alpha", "-co", "TILED=YES", "-co", "COMPRESS=DEFLATE",
       src, ramp, out)
    return Path(out)


def tiles(src, layer, zmax, resampling="average", zmin=0):
    """Geodetic XYZ WebP tiles, 2x1 at level 0 (Cesium GeographicTilingScheme), levels zmin..zmax."""
    dest = TILES / layer
    stamp = dest / ".done"
    if done(stamp, src):
        return dest
    if dest.exists():
        shutil.rmtree(dest)
    vrt = WORK / f"{layer}_4326.vrt"
    grey = gdal.Open(str(src)).RasterCount == 1   # WebP needs RGB(A): expand grey to RGB
    gdal.Translate(str(vrt), str(src), format="VRT", outputSRS=TILE_SRS,
                   bandList=[1, 1, 1] if grey else None)
    sh("gdal2tiles.py", "--profile=geodetic", "--tmscompatible", "--xyz", "--tiledriver=WEBP",
       "--webp-quality=85", "-r", resampling, "-w", "none", "-z", f"{zmin}-{zmax}",
       f"--processes={PROCESSES}", "-q", vrt, dest)
    stamp.touch()
    return dest


def images(src, layer, widths=(2048, 1024)):
    """Whole-globe equirectangular WebP (2:1), same colours as the tiles, alpha kept."""
    ds = gdal.Open(str(src))
    bands = [1, 1, 1] if ds.RasterCount == 1 else list(range(1, ds.RasterCount + 1))
    out = []
    for w in widths:
        path = IMAGES / f"{layer}_{w}.webp"
        if not done(path, src):
            mem = gdal.Translate("", ds, format="MEM", bandList=bands, width=w, height=w // 2,
                                 resampleAlg="average")
            gdal.Translate(str(path), mem, format="WEBP", creationOptions=["QUALITY=85"])
        out.append(path)
    return out
