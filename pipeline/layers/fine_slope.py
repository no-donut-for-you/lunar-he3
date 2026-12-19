"""LOLA LDEM_128 -> per 0.25 deg cell: share with slope at most 5 and 10 deg, and median slope.

Slope is computed at 128 ppd (~237 m pixel, centred differences over ~474 m) with the same sphere-aware
gradients as the 64 ppd slope layer. LDEM_128 height = DN * 0.5 m (offset cancels in the gradient).
Between LOLA ground tracks the DEM is interpolated, which smooths slopes, mostly near the equator; poleward
of ~85 deg the grid is dominated by interpolation and convergence (same caveat as the slope layer)."""
import numpy as np
from ..cells import blocks, empty, per_cell, write_grid
from ..config import RAW, WORK
from ..gdalutil import done
from .lola import slope

SRC = RAW / "lola128" / "ldem_128.lbl"
PPD, NORTH, SCALE = 128, 90.0, 0.5
NAMES = {"workable5": 5, "workable10": 10}   # share of the cell with slope <= limit


def prepare():
    out = {k: WORK / f"{k}_4.tif" for k in (*NAMES, "slope_median")}
    if not all(done(p, SRC, __file__) for p in out.values()):
        grids = {k: empty() for k in out}
        for row0, lat, a, core in blocks(SRC, PPD, NORTH, pad=1):
            c = per_cell(slope(a * SCALE, lat, PPD)[core], PPD)
            r = slice(row0, row0 + c.shape[0])
            for k, lim in NAMES.items():
                grids[k][r] = (c <= lim).mean(axis=2) * 100
            grids["slope_median"][r] = np.median(c, axis=2)
        for k, p in out.items():
            write_grid(grids[k], p)
    return {k: {"value": p, "display": None} for k, p in out.items()}
