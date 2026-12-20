"""he3_fine: the LHA-1.2 model, unchanged, on native 400 m WAC TiO2 over the near-side maria box.

Inputs per 1/76 deg pixel (research/he3-fine.md):
- WAC TiO2 at its native 76 ppd (Sato et al. 2017 tiles, no averaging), values outside 0-40 wt% = no data;
- the WAC/Lunar Prospector blend weight of the 0.25 deg model (built at 16 ppd, Gaussian sigma 0.25 deg), bilinear;
- smoothed Lunar Prospector TiO2 (same 0.5 deg raster as the 0.25 deg model), bilinear;
- fluence Fn evaluated analytically at each pixel centre; calibration read from he3_calibration.json.
Writes data/cog/he3_fine{,_low,_high,_alt_a,_quality}.tif, tiles/he3_fine z4-6 and manifest["he3_fine"].
"""
import json
import numpy as np
from osgeo import gdal
from . import fine_check, he3_model
from .config import COG, GRIDS, MOON_LL, WORK
from .gdalutil import colorize, degree_vrts, done, new_like, sh, tiles
from .layers import he3, tio2
from .ramps import gdaldem_file

PPD = 76                                  # WAC TiO2 native: 398.99 m = 1/76 deg on the 1737.4 km sphere
BOX = (-90, -60, 90, 60)                  # west, south, east, north
ZOOMS = (4, 6)                            # z6 = 91 ppd, the first level finer than the source
OUTPUTS = ("he3_fine", "he3_fine_low", "he3_fine_high", "he3_fine_alt_a", "he3_fine_quality")
VALUE = {k: WORK / f"{k}_{PPD}.tif" for k in OUTPUTS}
MANIFEST = GRIDS / "manifest.json"
ROWS = 760                                # 10 deg strips


def warp(src, out, resampling, srcnodata=None):
    """Onto the box at PPD, Float32, NaN = no data."""
    if not done(out, src):
        args = ["gdalwarp", "-overwrite", "-q", "-te", *BOX, "-tr", 1 / PPD, 1 / PPD, "-r", resampling,
                "-ot", "Float32", "-dstnodata", "nan", "-co", "TILED=YES", "-co", "COMPRESS=DEFLATE",
                "-co", "BIGTIFF=IF_SAFER"]
        sh(*args, *(["-srcnodata", srcnodata] if srcnodata else []), src, out)
    return out


def wac_native():
    vrt = WORK / "tio2_76_src.vrt"
    if not vrt.exists():
        pieces = [p for s in tio2.SRCS for p in degree_vrts(s, f"{s.stem.lower()}_fine")]
        gdal.BuildVRT(str(vrt), [str(p) for p in pieces])
    return warp(vrt, WORK / f"tio2_wac_{PPD}.tif", "near", "-3.4028227e+38")


def blend_weight():
    """WAC share of the blend exactly as the 0.25 deg model builds it at 16 ppd, then bilinear to the box."""
    src = WORK / "he3_fine_wac_weight_16.tif"
    if not done(src, he3.__file__, WORK / "tio2_64.tif"):
        lat = (90 - (np.arange(180 * he3.PPD) + 0.5) / he3.PPD)[:, None]
        _, lp_weight, _ = he3.tio2_composite({"tio2": WORK / "tio2_64.tif"}, lat)
        dst = new_like(src, gdal.Open(str(WORK / f"tio2_{he3.PPD}.tif")))
        dst.GetRasterBand(1).WriteArray(1 - lp_weight)
        dst = None
    return warp(src, WORK / f"he3_fine_wac_weight_{PPD}.tif", "bilinear")


def compute(cal):
    srcs = {"wac": wac_native(), "w": blend_weight(), "lp": warp(he3.lp_smooth(), WORK / f"lp_tio2_{PPD}.tif",
                                                                   "bilinear")}
    if all(done(p, *srcs.values(), he3.CALIBRATION, he3_model.__file__, __file__) for p in VALUE.values()):
        return
    ds = {k: gdal.Open(str(p)) for k, p in srcs.items()}
    ref = ds["wac"]
    outs = {k: new_like(p, ref) for k, p in VALUE.items()}
    w_px, h_px = ref.RasterXSize, ref.RasterYSize
    lon = (BOX[0] + (np.arange(w_px) + 0.5) / PPD)[None, :]
    for y0 in range(0, h_px, ROWS):
        n = min(ROWS, h_px - y0)
        a = {k: d.GetRasterBand(1).ReadAsArray(0, y0, w_px, n).astype(np.float32) for k, d in ds.items()}
        wac = np.where((a["wac"] >= tio2.VALID[0]) & (a["wac"] <= tio2.VALID[1]), a["wac"], np.nan)
        w = np.clip(a["w"], 0, 1)
        t = np.maximum(w * np.nan_to_num(wac, nan=0) + (1 - w) * a["lp"], 0.3)
        lat = (BOX[3] - (y0 + np.arange(n) + 0.5) / PPD)[:, None]
        res = he3_model.he3_ppb(t, 1 - w, lat, lon, cal)
        res = {f"he3_fine{k[3:]}": np.round(v, 2) for k, v in res.items()}
        res["he3_fine_quality"] = np.where(w >= 0.5, 0, 1).astype(np.float32)
        for k, v in res.items():
            outs[k].GetRasterBand(1).WriteArray(v, 0, y0)
        print(f"rows {y0}-{y0 + n} of {h_px}", flush=True)
    outs = None


def cog(name, src=None):
    src = src or VALUE[name]
    out = COG / f"{name}.tif"
    if not done(out, src):
        q = name.endswith("quality")
        gdal.Translate(str(out), str(src), format="COG", outputSRS=MOON_LL,
                       outputType=gdal.GDT_Byte if q else gdal.GDT_Float32, noData=255 if q else None,
                       creationOptions=["COMPRESS=DEFLATE", f"PREDICTOR={2 if q else 3}", "OVERVIEWS=AUTO",
                                        "BIGTIFF=IF_SAFER", f"RESAMPLING={'MODE' if q else 'AVERAGE'}"])
    return out


def mb(paths):
    return round(sum(p.stat().st_size for p in paths) / 2 ** 20, 1)


def run():
    live = json.loads(MANIFEST.read_text()).get("model")
    if live and live != he3_model.VERSION:
        raise SystemExit(f"live model is {live}: he3_fine here builds {he3_model.VERSION}; see pipeline/promote_lha13.py")
    cal = he3.calibration()
    compute(cal)
    cogs = {k: cog(k) for k in OUTPUTS}
    rgba = colorize(VALUE["he3_fine"], gdaldem_file("he3", "helio", 0, 18), WORK / "he3_fine_rgba.tif")
    dest = tiles(rgba, "he3_fine", ZOOMS[1], zmin=ZOOMS[0])
    tile_files = list(dest.rglob("*.webp"))
    by_zoom = {z: len(list((dest / str(z)).rglob("*.webp"))) for z in range(ZOOMS[0], ZOOMS[1] + 1)}
    check = fine_check.compare({k: VALUE[k] for k in OUTPUTS[:3]}, BOX, PPD)
    entry = fine_check.entry(cal, BOX, PPD, ZOOMS, cogs, mb, tile_files, by_zoom, check)
    manifest = json.loads(MANIFEST.read_text())
    manifest["he3_fine"] = entry
    MANIFEST.write_text(json.dumps(manifest, indent=2) + "\n")
    print(json.dumps({k: entry[k] for k in ("sizes", "consistency")}, indent=2))
