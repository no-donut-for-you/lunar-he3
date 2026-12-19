"""Aggregate fine global rasters straight onto the 0.25 deg grid, block by block (no full-size intermediates).

Sources are PDS3 simple-cylindrical images with longitude 0..360 (sample 0 at 0 E); each block of rows is
rolled to -180..180 and reshaped into (cells, n, 1440, n) so per-cell statistics (mean, share below a
threshold, median) are plain numpy reductions."""
import numpy as np
from osgeo import gdal, osr
from .config import GRID_H, GRID_PPD, GRID_W, MOON_LL

gdal.UseExceptions()


def write_grid(a, out):
    """1440 x 720 Float32 GeoTIFF on the atlas grid (NaN = no data)."""
    ds = gdal.GetDriverByName("GTiff").Create(str(out), GRID_W, GRID_H, 1, gdal.GDT_Float32, ["COMPRESS=DEFLATE"])
    ds.SetGeoTransform((-180, 1 / GRID_PPD, 0, 90, 0, -1 / GRID_PPD))
    srs = osr.SpatialReference()
    srs.ImportFromProj4(MOON_LL)
    ds.SetProjection(srs.ExportToWkt())
    ds.GetRasterBand(1).SetNoDataValue(float("nan"))
    ds.GetRasterBand(1).WriteArray(a.astype(np.float32))
    ds = None
    return out


def blocks(src, ppd, north, cells_per_block=8, pad=0):
    """Yield (grid_row0, lat_centres, array, core) for rows of a 0..360 E source whose first row starts at
    `north`. array is Float64 DN (missing as NaN), rolled to -180..180, with up to `pad` context rows on each
    side; array[core] are the block's own rows."""
    ds = gdal.Open(str(src))
    band = ds.GetRasterBand(1)
    missing = band.GetNoDataValue()
    w, h = ds.RasterXSize, ds.RasterYSize
    n = ppd // GRID_PPD
    if w != 360 * ppd or h % n:
        raise ValueError(f"{src}: {w} x {h} is not a 0..360 grid at {ppd} ppd")
    step = n * cells_per_block
    for y0 in range(0, h, step):
        ya, yb = max(0, y0 - pad), min(h, y0 + step + pad)
        a = band.ReadAsArray(0, ya, w, yb - ya).astype(np.float64)
        if missing is not None:
            a[a == missing] = np.nan
        a = np.roll(a, w // 2, axis=1)
        lat = north - (np.arange(ya, yb) + 0.5) / ppd
        core = slice(y0 - ya, y0 - ya + min(h, y0 + step) - y0)
        yield round((90 - north) * GRID_PPD) + y0 // n, lat, a, core


def per_cell(a, ppd):
    """(rows, 360 ppd) -> (rows / n, 1440, n * n) view of each cell's pixels."""
    n = ppd // GRID_PPD
    r = a.shape[0] // n
    return a[: r * n].reshape(r, n, GRID_W, n).transpose(0, 2, 1, 3).reshape(r, GRID_W, n * n)


def empty():
    return np.full((GRID_H, GRID_W), np.nan)
