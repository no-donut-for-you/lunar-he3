"""Public TiO2 (and TiO2-related) products on common grids for the station-calibrated ensemble.

Each product gives three rasters in data/tio2/products/ (Float32, NaN = no data, +proj=longlat +R=1737400):
  <name>_src.tif  finest copy kept, used to sample stations (disc mean, tio2_ensemble.sample_disc)
  <name>_4.tif    0.25 deg global grid, 1440 x 720 (area average; bilinear for coarser products)
  <name>_76.tif   1/76 deg nearside box 60S-60N, 90W-90E (only products at least that fine)
Raw downloads (tio2_fetch.py) live in data/raw/tio2_alt/<name>/ and are deleted once the src copy exists.
"""
from pathlib import Path
import numpy as np
from osgeo import gdal, osr
from .config import DATA, MOON_LL, RAW, WORK
from .gdalutil import M_PER_DEG, done, map_strips, sh

gdal.UseExceptions()
OUT = DATA / "tio2" / "products"
ALT = RAW / "tio2_alt"
BOX = (-90, -60, 90, 60)
VALID = (0.0, 40.0)


def valid(a, lat=None):
    return np.where((a >= VALID[0]) & (a <= VALID[1]), a, np.nan)


def _srs():
    s = osr.SpatialReference()
    s.ImportFromProj4(MOON_LL)
    return s.ExportToWkt()


def write(path, a, gt):
    drv = gdal.GetDriverByName("GTiff")
    ds = drv.Create(str(path), a.shape[1], a.shape[0], 1, gdal.GDT_Float32,
                    ["TILED=YES", "COMPRESS=DEFLATE", "PREDICTOR=3", "BIGTIFF=IF_SAFER"])
    ds.SetGeoTransform(gt)
    ds.SetProjection(_srs())
    ds.GetRasterBand(1).SetNoDataValue(float("nan"))
    ds.GetRasterBand(1).WriteArray(a.astype(np.float32))
    ds = None
    return Path(path)


def warp(src, out, ppd, extent=(-180, -90, 180, 90), r="average", srcnodata=None):
    if not done(out, src):
        sh("gdalwarp", "-overwrite", "-q", "-te", *extent, "-tr", 1 / ppd, 1 / ppd, "-r", r, "-ot", "Float32",
           "-t_srs", MOON_LL, "-dstnodata", "nan", "-wm", "512", "-co", "TILED=YES", "-co", "COMPRESS=DEFLATE",
           "-co", "PREDICTOR=3", "-co", "BIGTIFF=IF_SAFER",
           *(["-srcnodata", srcnodata] if srcnodata is not None else []), src, out)
    return Path(out)


def grids(name, src, fine=True, r4="average"):
    """The 0.25 deg global grid and (if fine) the 1/76 deg box from the src raster."""
    out = {"src": Path(src), "g4": warp(src, OUT / f"{name}_4.tif", 4, r=r4)}
    if fine:
        out["g76"] = warp(src, OUT / f"{name}_76.tif", 76, BOX)
    return out


# --- builders: each returns {"src", "g4", ["g76"]} ---------------------------------------------------

def wac():
    """Sato et al. (2017): pipeline's 64 ppd copy (valid 0-40 wt%) and the native 76 ppd box."""
    src = WORK / "tio2_64.tif"
    out = {"src": src, "g4": warp(src, OUT / "wac_4.tif", 4)}
    fine = WORK / "tio2_wac_76.tif"            # native 400 m cut, built by he3_fine.wac_native()
    g76 = OUT / "wac_76.tif"
    if not done(g76, fine):
        map_strips(fine, g76, valid)
    out["g76"] = g76
    out["src76"] = g76
    return out


def lp():
    """Prettyman et al. (2006) 2 deg bins, blurred (sigma 2 deg) exactly as the He-3 model uses them."""
    from .layers import he3
    src = he3.lp_smooth()
    return {"src": src, "g4": warp(src, OUT / "lp_4.tif", 4, r="bilinear"), "point": True}


# USGS Lunar_Clementine_UVVIS_WarpMosaic_5Bands_200m.tif is raw band-sequential Int16 inside a TIFF wrapper
# (ISIS label: StartByte 2183488, 1-based); only bands 1 (415 nm) and 2 (750 nm) are fetched, by byte range.
CLEM_RAW = ALT / "clementine" / "bands12_head.raw"
CLEM_OFFSET, CLEM_W, CLEM_H = 2183487, 54545, 27273
CLEM_SCALE = (0.000137, -0.00103)                   # multiplier, base -> reflectance
CLEM_GT = (-5458157.5915070, 200.134113, 0, 2729128.829282, 0, -200.134113)   # metres


def lucey_tio2(r415, r750):
    """Lucey, Blewett and Jolliff (2000) JGR 105, 20297: theta = atan((R415/R750 - 0.42) / R750),
    TiO2 = 3.708 theta^5.979 (wt%)."""
    with np.errstate(divide="ignore", invalid="ignore"):
        th = np.arctan((r415 / r750 - 0.42) / r750)
        t = 3.708 * np.clip(th, 0, None) ** 5.979
    ok = (r750 > 0.01) & (r415 > 0) & np.isfinite(t) & (t <= VALID[1])
    return np.where(ok, t, np.nan).astype(np.float32)


def clementine():
    """Clementine UVVIS 5-band warped mosaic (USGS, 200 m): Lucey (2000) TiO2 per pixel, then area means.
    The native TiO2 is written at 76 ppd globally (2 x 2 means, close to 400 m) and the raw file deleted."""
    src = OUT / "clementine_src.tif"
    if not src.exists():
        if not CLEM_RAW.exists() or CLEM_RAW.stat().st_size < CLEM_OFFSET + 2 * CLEM_W * CLEM_H * 2:
            raise FileNotFoundError(f"{CLEM_RAW} missing or incomplete")
        bands = np.memmap(CLEM_RAW, "<i2", "r", offset=CLEM_OFFSET, shape=(2, CLEM_H, CLEM_W))
        tmp = OUT / "clementine_native.tif"
        drv = gdal.GetDriverByName("GTiff")
        dst = drv.Create(str(tmp), CLEM_W, CLEM_H, 1, gdal.GDT_Float32,
                         ["TILED=YES", "COMPRESS=DEFLATE", "PREDICTOR=3", "BIGTIFF=YES"])
        dst.SetGeoTransform(tuple(v / M_PER_DEG for v in CLEM_GT))
        dst.SetProjection(_srs())
        dst.GetRasterBand(1).SetNoDataValue(float("nan"))
        for y0 in range(0, CLEM_H, 1024):
            a, c = np.asarray(bands[0, y0:y0 + 1024]), np.asarray(bands[1, y0:y0 + 1024])
            t = lucey_tio2(a * CLEM_SCALE[0] + CLEM_SCALE[1], c * CLEM_SCALE[0] + CLEM_SCALE[1])
            t[(a == -32768) | (c == -32768)] = np.nan
            dst.GetRasterBand(1).WriteArray(t, 0, y0)
        dst = None
        warp(tmp, src, 76)
        tmp.unlink()
    return grids("clementine", src)


YANG = ALT / "yang2023"


def yang2023():
    """Yang, C. et al. (2023) Nat. Commun. 14, 7554, figshare 24081438: deep-learning TiO2 from Kaguya MI,
    9 tiles, read at their 128 ppd overview level."""
    src = OUT / "yang2023_src.tif"
    if not src.exists():
        tiles = sorted(YANG.glob("TiO2_*_128ppd.tif"))
        if len(tiles) != 9:
            raise FileNotFoundError(f"Yang 2023: {len(tiles)} of 9 tiles")
        vrt = OUT / "yang2023_src.vrt"
        gdal.BuildVRT(str(vrt), [str(t) for t in tiles], srcNodata=-32768, VRTNodata=float("nan"))
        # valid range only; overview level is ~237 m, keep it at 128 ppd 65S-65N
        tmp = warp(vrt, OUT / "yang2023_tmp.tif", 128, (-180, -65, 180, 65), r="near", srcnodata=-32768)
        map_strips(tmp, src, valid)
        tmp.unlink()
        vrt.unlink()
    return grids("yang2023", src)


ZHANG = ALT / "zhang2023"


def zhang2023():
    """Zhang, L. et al. (2023) Icarus 115505, Zenodo 7264329: MI regression TiO2 incl. Chang'e-5 soils;
    streamed once into 4 x 4 block means (128 ppd), see research/tio2-ensemble.md."""
    src = OUT / "zhang2023_src.tif"
    if not src.exists():
        if not (ZHANG / "complete").exists():
            raise FileNotFoundError("Zhang 2023 stream not finished")
        s = np.load(ZHANG / "sum128.npy", mmap_mode="r")
        c = np.load(ZHANG / "cnt128.npy", mmap_mode="r")
        drv = gdal.GetDriverByName("GTiff")
        dst = drv.Create(str(src), s.shape[1], s.shape[0], 1, gdal.GDT_Float32,
                         ["TILED=YES", "COMPRESS=DEFLATE", "PREDICTOR=3", "BIGTIFF=YES"])
        dst.SetGeoTransform((-180.0, 1 / 128, 0, 65.0, 0, -1 / 128))
        dst.SetProjection(_srs())
        dst.GetRasterBand(1).SetNoDataValue(float("nan"))
        for y0 in range(0, s.shape[0], 1024):
            ss, cc = np.asarray(s[y0:y0 + 1024]), np.asarray(c[y0:y0 + 1024])
            with np.errstate(invalid="ignore", divide="ignore"):
                m = np.where(cc >= 8, ss / np.maximum(cc, 1), np.nan)
            dst.GetRasterBand(1).WriteArray(m.astype(np.float32), 0, y0)
        dst = None
    return grids("zhang2023", src)


CF = ALT / "diviner_cf" / "dgdr_nen_cf_clc_cyl_032_img.img"


def diviner_cf():
    """Greenhagen et al. (2010) Diviner Christiansen feature (normalised to equatorial noon), 32 ppd, 60S-60N.
    Not a TiO2 product: it enters as a linear predictor of TiO2 calibrated at the stations."""
    src = OUT / "diviner_cf_src.tif"
    if not src.exists():
        a = np.fromfile(CF, "<i2").reshape(3840, 11520).astype(np.float32)
        a = np.where(a == -32768, np.nan, a * 0.001)
        a = np.roll(a, 11520 // 2, axis=1)       # 0..360 E -> -180..180
        write(src, a, (-180.0, 1 / 32, 0, 60.0, 0, -1 / 32))
    return grids("diviner_cf", src, fine=False)


BUILDERS = {"wac": wac, "lp": lp, "clementine": clementine, "yang2023": yang2023, "zhang2023": zhang2023,
            "diviner_cf": diviner_cf}


def build(names=None):
    OUT.mkdir(parents=True, exist_ok=True)
    res = {}
    for k, f in BUILDERS.items():
        if names and k not in names:
            continue
        try:
            res[k] = f()
        except (FileNotFoundError, RuntimeError, OSError) as e:
            print(f"skip {k}: {e}", flush=True)
    return res
