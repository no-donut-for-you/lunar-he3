"""Int16 little-endian point-query grids at 0.25 deg plus their manifest entries."""
import hashlib
import numpy as np
from osgeo import gdal
from .config import GRID_H, GRID_NODATA, GRID_PPD, GRID_W, GRIDS, WORK
from .gdalutil import sh


def float_grid(value, name, agg="average"):
    out = WORK / f"{name}_grid.tif"
    sh("gdalwarp", "-overwrite", "-q", "-te", -180, -90, 180, 90, "-ts", GRID_W, GRID_H,
       "-r", agg, "-ot", "Float32", "-dstnodata", "nan", "-co", "COMPRESS=DEFLATE", value, out)
    return gdal.Open(str(out)).ReadAsArray().astype(np.float64)


def coverage(valid):
    """Latitude bands [south, north] that hold data (e.g. two polar caps)."""
    rows = valid.any(axis=1)
    edges = np.flatnonzero(np.diff(np.r_[0, rows.astype(int), 0]))
    return [[90 - b / GRID_PPD, 90 - a / GRID_PPD] for a, b in zip(edges[::2], edges[1::2])]


def write(value, name, scale, offset, agg="average"):
    a = float_grid(value, name, agg)
    valid = np.isfinite(a)
    q = np.where(valid, np.round((a - offset) / scale), GRID_NODATA)
    q = np.clip(q, -32767, 32767).astype("<i2")
    q[~valid] = GRID_NODATA
    data = q.tobytes()
    (GRIDS / f"{name}.i16").write_bytes(data)
    v = a[valid]
    w = np.broadcast_to(np.cos(np.radians(90 - (np.arange(GRID_H) + 0.5) / GRID_PPD))[:, None], a.shape)[valid]
    return {
        "file": f"{name}.i16", "bytes": len(data), "sha256": hashlib.sha256(data).hexdigest()[:16],
        "dtype": "int16", "scale": scale, "offset": offset, "nodata": GRID_NODATA,
        "stats": {"min": round(float(v.min()), 4), "max": round(float(v.max()), 4),
                  "area_weighted_mean": round(float(np.average(v, weights=w)), 4),
                  "valid_fraction": round(float(valid.mean()), 4)},
        "lat_coverage": coverage(valid),
    }
