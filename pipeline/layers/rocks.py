"""Diviner rock abundance (DGDR_RA_AVG_CYL_128, Bandfield et al. 2011/2016) -> mean % of each 0.25 deg cell.

Rock abundance = areal fraction of the surface covered by rocks large enough to stay warm at night
(roughly 1 m and larger), from the nighttime cooling curve. Label: RA = DN * 0.001, missing -32768,
80 S to 80 N at 128 ppd. Values above 1 (up to 2.95 in the label) are not physical and are clipped to 1."""
import numpy as np
from ..cells import blocks, empty, per_cell, write_grid
from ..config import RAW, WORK
from ..gdalutil import done

SRC = RAW / "rocks" / "dgdr_ra_avg_cyl_128_img.lbl"
PPD, NORTH, SCALE = 128, 80.0, 0.001
MIN_VALID = 0.25   # a cell needs at least a quarter of its 1024 pixels observed


def prepare():
    out = WORK / "rocks_4.tif"
    if not done(out, SRC, __file__):
        grid = empty()
        for row0, _, a, core in blocks(SRC, PPD, NORTH):
            c = per_cell(np.clip(a[core] * SCALE, 0, 1) * 100, PPD)
            ok = np.isfinite(c)
            share = ok.mean(axis=2)
            mean = np.where(share >= MIN_VALID, np.nansum(c, axis=2) / np.maximum(ok.sum(axis=2), 1), np.nan)
            grid[row0:row0 + mean.shape[0]] = mean
        write_grid(grid, out)
    return {"rocks": {"value": out, "display": None}}
