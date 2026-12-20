"""he3_fine checks and manifest entry: fine pixels averaged to the 0.25 deg grid against he3 / he3_low / he3_high."""
import numpy as np
from osgeo import gdal
from . import he3_model
from .config import GRID_NODATA, GRID_PPD, GRID_W, GRIDS

TOLERANCE_PPB = 0.25       # stated before the run: 99% of cells within this, mean bias within 0.05 ppb
CAVEAT = (f"same model as {he3_model.VERSION}, finer TiO2 input; the uncertainty is not smaller: calibration still on 9 sites")


def block_mean(path, k):
    ds = gdal.Open(str(path))
    w, h = ds.RasterXSize, ds.RasterYSize
    out = []
    for y0 in range(0, h, k * 40):
        a = ds.GetRasterBand(1).ReadAsArray(0, y0, w, min(k * 40, h - y0)).astype(np.float64)
        out.append(np.nanmean(a.reshape(a.shape[0] // k, k, w // k, k), axis=(1, 3)))
    return np.vstack(out)


def grid(name, box):
    g = np.fromfile(GRIDS / f"{name}.i16", "<i2").reshape(-1, GRID_W)
    r0, r1 = (90 - box[3]) * GRID_PPD, (90 - box[1]) * GRID_PPD
    c0, c1 = (box[0] + 180) * GRID_PPD, (box[2] + 180) * GRID_PPD
    g = g[r0:r1, c0:c1]
    return np.where(g == GRID_NODATA, np.nan, g * 0.01 if name != "he3_quality" else g)


def stats(d, ref):
    a = np.abs(d)
    return {"cells": int(d.size), "meanDiffPpb": round(float(d.mean()), 4), "meanAbsDiffPpb": round(float(a.mean()), 4),
            "rmsePpb": round(float(np.sqrt((d ** 2).mean())), 4), "p95AbsPpb": round(float(np.percentile(a, 95)), 4),
            "p99AbsPpb": round(float(np.percentile(a, 99)), 4), "maxAbsPpb": round(float(a.max()), 4),
            "shareWithinTolerance": round(float((a <= TOLERANCE_PPB).mean()), 4),
            "meanAbsDiffRelative": round(float(a.mean() / np.abs(ref).mean()), 4)}


def compare(values, box, ppd):
    k = ppd // GRID_PPD
    quality = grid("he3_quality", box)
    out = {"method": f"mean of the {k} x {k} fine pixels in each 0.25 deg cell minus the published Int16 grid "
                     "(0.01 ppb steps) over the box", "tolerancePpb": TOLERANCE_PPB}
    for fine, base in zip(values, ("he3", "he3_low", "he3_high")):
        d, ref = block_mean(values[fine], k) - grid(base, box), grid(base, box)
        ok = np.isfinite(d)
        out[base] = {"all": stats(d[ok], ref[ok]), "wacCells": stats(d[ok & (quality == 0)], ref[ok & (quality == 0)])}
    c = out["he3"]["all"]
    out["pass"] = bool(c["p99AbsPpb"] <= TOLERANCE_PPB and abs(c["meanDiffPpb"]) <= 0.05)
    return out


def entry(cal, box, ppd, zooms, cogs, mb, tile_files, by_zoom, check):
    w, s, e, n = box
    return {
        "id": "he3_fine", "model": he3_model.VERSION, "caveat": CAVEAT,
        "title": f"Helium-3, near-side maria box at 400 m ({he3_model.VERSION}, finer TiO2 input)", "units": "ppb",
        "resolution": {"ppd": ppd, "pixelDeg": round(1 / ppd, 8), "pixelMEquator": 399.0,
                       "width": (e - w) * ppd, "height": (n - s) * ppd},
        "extent": {"west": w, "south": s, "east": e, "north": n,
                   "why": "near-side maria, where lunar companies look; no mare mask in the pipeline, so a box"},
        "cog": {k: f"cog/{p.name}" for k, p in cogs.items()},
        "tiles": {"url": "tiles/he3_fine/{z}/{x}/{y}.webp", "minimumLevel": zooms[0], "maximumLevel": zooms[1],
                  "rectangle": {"west": w, "south": s, "east": e, "north": n},
                  "use": "draw over tiles/he3 (z0-3), only inside the rectangle; same colours (helio ramp)",
                  "countByZoom": by_zoom},
        "sizes": {"cogMB": mb(list(cogs.values())), "tilesMB": mb(tile_files), "tiles": len(tile_files)},
        "inputs": {
            "tio2": "LROC WAC TiO2 at native 1/76 deg (~400 m), Sato et al. (2017) Icarus 296, 216-238, "
                    "doi:10.1016/j.icarus.2017.06.013, the same 8 PDS tiles as the 0.25 deg model, no averaging",
            "blend": "WAC/Lunar Prospector blend weight of the 0.25 deg model (16 ppd, sigma 0.25 deg), bilinear to "
                     "76 ppd; Lunar Prospector TiO2 (Prettyman et al. 2006) smoothed as in the 0.25 deg model, bilinear",
            "fluence": "Fn evaluated at each pixel centre (analytic, s = 0.77), used by alternative A only",
            "calibration": f"central B = {cal['B']['coef'][0]} + {cal['B']['coef'][1]} T; alternative A = "
                           f"({cal['A']['coef'][0]} + {cal['A']['coef'][1]} T) Fn / {cal['fRef']}; C; "
                           f"w = {cal['rangeWidenPpb']} ppb, floor {he3_model.FLOOR_PPB} ppb: read from "
                           f"{he3_model.VERSION}, not refitted"},
        "quality": "he3_fine_quality: 0 = WAC share of the blend >= 0.5, 1 = mostly Lunar Prospector (range +1 ppb)",
        "limits": [CAVEAT,
                   "WAC TiO2 below 2 wt% is a 1 wt% placeholder; inside WAC-dominated areas such pixels read 1 wt%",
                   f"the low/high range is the 0.25 deg model's (w = {cal['rangeWidenPpb']} ppb plus model spread); "
                   "a 400 m pixel does not have a 400 m-scale error",
                   "the Chang'e-5 and Chang'e-6 checks of the 0.25 deg model apply unchanged",
                   "values above 18 ppb are extrapolation"],
        "consistency": check,
        "doc": "research/he3-fine.md",
    }
