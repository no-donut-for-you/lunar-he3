"""Kaguya MI TiO2 for LHA-1.3 (input C-MI): joint coverage of the two MI maps and the gap fill (decisions/log.md,
2026-12-20, "LHA-1.3 data 1.3.1: MI orbit gaps").

The Yang 2023 and Zhang 2023 maps share the Kaguya MI orbit gaps, but not exactly: inside Zhang's gaps Yang carries
strips of fill near 0.7 wt% (no data written as a low value), and where only one map has data the two maps differ by
1 to 2 wt%. Both made vertical stripes and holes in the He-3 layers. So:
  * MI value: the mean of the two maps only where both have data (at 0.25 deg: the mean over the jointly valid 128 ppd
    pixels, kept only if they cover at least MIN_COVER of the cell; cells fully covered keep the published 0.25 deg mean);
  * elsewhere the documented fallback, the R1 TiO2 ensemble, shifted by the local gap-edge step: the mean, within
    +-WIN_DEG, of (MI on the valid side - ensemble on the gap side) over the pixel pairs that straddle a gap edge
    (box mean at 0.25 deg, bilinear to the 400 m box), between 65 S and 65 N only, not below 0 wt%. In the gaps the ensemble has no MI
    member and reads about 1 wt% above MI at the edges (median +0.6), which drew the gaps as bright stripes.
  * quality stays 0 = MI mean, 1 = ensemble (shifted in the MI gaps, as before at 65 to 70 deg).
Station samples, the fit and every score are untouched: they come from the products themselves (disc and bilinear
samples), not from these grids.
"""
import numpy as np
from osgeo import gdal

MIN_COVER = 0.5
WIN_DEG = 1.0
MI_LAT = 65.0
SRC_PPD = 128


def box_mean(d, half):
    """Mean of the finite values of d in a (2 half + 1)^2 window; NaN where the window has none (edges clipped)."""
    ok = np.isfinite(d)
    v = np.where(ok, d, 0.0)

    def boxsum(a):
        c = np.pad(a, ((half + 1, half), (half + 1, half))).cumsum(0).cumsum(1)
        n = 2 * half + 1
        return c[n:, n:] - c[:-n, n:] - c[n:, :-n] + c[:-n, :-n]

    s, n = boxsum(v), boxsum(ok.astype(np.float64))
    with np.errstate(invalid="ignore", divide="ignore"):
        return np.where(n > 0, s / np.maximum(n, 1), np.nan)


def joint4(prod, old_mi):
    """0.25 deg MI mean (720 x 1440) over jointly valid pixels of the 128 ppd src maps (65 S to 65 N)."""
    ys, zs = (gdal.Open(str(prod / f"{k}_src.tif")) for k in ("yang2023", "zhang2023"))
    gt = ys.GetGeoTransform()
    assert gt == zs.GetGeoTransform() and abs(gt[1] - 1 / SRC_PPD) < 1e-12 and gt[0] == -180 and gt[3] == MI_LAT
    k = SRC_PPD // 4
    out = np.full((720, 1440), np.nan)
    r0 = int(round((90 - MI_LAT) * 4))
    for i in range(ys.RasterYSize // k):
        rd = lambda ds: ds.GetRasterBand(1).ReadAsArray(0, i * k, ys.RasterXSize, k).astype(np.float64)
        y, z = rd(ys), rd(zs)
        ok = np.isfinite(y) & np.isfinite(z)
        s = np.where(ok, (y + z) / 2, 0.0).reshape(k, 1440, k).sum(axis=(0, 2))
        n = ok.reshape(k, 1440, k).sum(axis=(0, 2))
        with np.errstate(invalid="ignore", divide="ignore"):
            m = np.where(n >= MIN_COVER * k * k, s / np.maximum(n, 1), np.nan)
        full = n == k * k
        out[r0 + i] = np.where(full & np.isfinite(old_mi[r0 + i]), old_mi[r0 + i], m)
    return out


def edge_step(mi, e):
    """At gap pixels next to valid MI (4-neighbours): mean neighbouring MI - e; NaN elsewhere."""
    s, n = np.zeros(mi.shape), np.zeros(mi.shape)
    gap = ~np.isfinite(mi) & np.isfinite(e)
    for ax, sh in ((0, 1), (0, -1), (1, 1), (1, -1)):
        nb = np.roll(mi, sh, axis=ax)
        edge = [slice(None)] * 2
        edge[ax] = slice(0, 1) if sh == 1 else slice(-1, None)
        nb[tuple(edge)] = np.nan                  # no wrap-around
        ok = gap & np.isfinite(nb)
        s += np.where(ok, nb - e, 0.0)
        n += ok
    with np.errstate(invalid="ignore", divide="ignore"):
        return np.where(n > 0, s / np.maximum(n, 1), np.nan)


def fill4(mi, e, lat):
    """g4 TiO2: MI where valid, else the ensemble shifted by the local gap-edge step (|lat| < 65 only)."""
    off = box_mean(edge_step(mi, e), int(round(WIN_DEG * 4)))
    off = np.where(np.isfinite(off) & (np.abs(lat) < MI_LAT), off, 0.0)
    ok = np.isfinite(mi)
    return np.where(ok, mi, np.maximum(e + off, 0.0)), ok


def offset_fine(mi_ds, e_ds, ppd, gt, lat_lim=MI_LAT):
    """Offset field on the fine grid: the gap-edge step (edge_step) block-averaged to 0.25 deg, box mean over
    +-WIN_DEG, then bilinear back to the fine pixels. Returns a function rows(y0, n) -> offset array."""
    w, h = e_ds[0].RasterXSize, e_ds[0].RasterYSize
    b = int(round(ppd / 4))
    assert b * 4 == ppd
    H, W = h // b, w // b
    s, c = np.zeros((H, W)), np.zeros((H, W))
    for i in range(H):
        rd = lambda ds: ds.GetRasterBand(1).ReadAsArray(0, i * b, w, b).astype(np.float64)
        y, z, e = rd(mi_ds[0]), rd(mi_ds[1]), rd(e_ds[0])
        d = edge_step(np.where(np.isfinite(y) & np.isfinite(z), (y + z) / 2, np.nan), e)
        ok = np.isfinite(d)
        s[i] = np.where(ok, d, 0).reshape(b, W, b).sum(axis=(0, 2))
        c[i] = ok.reshape(b, W, b).sum(axis=(0, 2))
    with np.errstate(invalid="ignore", divide="ignore"):
        d4 = np.where(c > 0, s / np.maximum(c, 1), np.nan)
    off4 = box_mean(d4, int(round(WIN_DEG * 4)))
    lat4 = gt[3] + (np.arange(H) + 0.5) * b * gt[5]
    off4 = np.where(np.isfinite(off4) & (np.abs(lat4)[:, None] < lat_lim), off4, 0.0)
    xc = (np.arange(w) + 0.5) / b - 0.5           # fine pixel centres in coarse index units
    x0 = np.clip(np.floor(xc).astype(int), 0, W - 2)
    fx = np.clip(xc - x0, 0, 1)

    def rows(y0, n):
        yc = (np.arange(y0, y0 + n) + 0.5) / b - 0.5
        j0 = np.clip(np.floor(yc).astype(int), 0, H - 2)
        fy = np.clip(yc - j0, 0, 1)[:, None]
        a = off4[j0][:, x0] * (1 - fx) + off4[j0][:, x0 + 1] * fx
        c_ = off4[j0 + 1][:, x0] * (1 - fx) + off4[j0 + 1][:, x0 + 1] * fx
        return a * (1 - fy) + c_ * fy

    return rows


def fill_fine(y, z, e, off):
    """Fine TiO2 rows: joint MI mean, else ensemble + offset."""
    ok = np.isfinite(y) & np.isfinite(z)
    return np.where(ok, (y + z) / 2, np.maximum(e + off, 0.0)), ok


def _write_like(path, ref, a=None):
    d = gdal.GetDriverByName("GTiff").Create(str(path), ref.RasterXSize, ref.RasterYSize, 1, gdal.GDT_Float32,
                                             ["TILED=YES", "COMPRESS=DEFLATE", "PREDICTOR=3", "BIGTIFF=IF_SAFER"])
    d.SetGeoTransform(ref.GetGeoTransform())
    d.SetProjection(ref.GetProjection())
    d.GetRasterBand(1).SetNoDataValue(float("nan"))
    if a is not None:
        d.GetRasterBand(1).WriteArray(a.astype(np.float32))
    return d


def write_g4(prod, tout, products, full, te):
    """mi_joint_4.tif, and the gap ensemble at 0.25 deg: the R1 ensemble (same fit) with both MI members limited to
    the cells where the joint MI mean exists, so a one-map pixel cannot enter the fill."""
    ref = gdal.Open(str(prod / "yang2023_4.tif"))
    old = np.nanmean(np.stack([ref.ReadAsArray().astype(np.float64),
                               gdal.Open(str(prod / "zhang2023_4.tif")).ReadAsArray().astype(np.float64)]), axis=0)
    mi = joint4(prod, old)
    _write_like(tout / "mi_joint_4.tif", ref, mi)
    gp = dict(products)
    for k in ("yang2023", "zhang2023"):
        a = gdal.Open(str(prod / f"{k}_4.tif")).ReadAsArray().astype(np.float64)
        _write_like(tout / f"{k}_4_joint.tif", ref, np.where(np.isfinite(mi), a, np.nan))
        gp[k] = {"g4": tout / f"{k}_4_joint.tif"}
    te.write_grid(gp, full, "g4", tout / "ensemble_gap_tio2_r1.tif", tout / "ensemble_gap_tio2_sigma_r1.tif")


def write_fine(prod, tout, products, full, te, rows=760):
    """The gap ensemble in the 400 m box: both MI members limited to their joint coverage."""
    ys, zs = (gdal.Open(str(prod / f"{k}_76.tif")) for k in ("yang2023", "zhang2023"))
    w, h = ys.RasterXSize, ys.RasterYSize
    outs = {k: _write_like(tout / f"{k}_76_joint.tif", ys) for k in ("yang2023", "zhang2023")}
    for y0 in range(0, h, rows):
        n = min(rows, h - y0)
        y, z = (ds.GetRasterBand(1).ReadAsArray(0, y0, w, n) for ds in (ys, zs))
        ok = np.isfinite(y) & np.isfinite(z)
        outs["yang2023"].GetRasterBand(1).WriteArray(np.where(ok, y, np.nan).astype(np.float32), 0, y0)
        outs["zhang2023"].GetRasterBand(1).WriteArray(np.where(ok, z, np.nan).astype(np.float32), 0, y0)
    outs = None
    gp = dict(products)
    for k in ("yang2023", "zhang2023"):
        gp[k] = {"g76": tout / f"{k}_76_joint.tif"}
    te.write_grid(gp, full, "g76", tout / "ensemble_gap_tio2_76_r1.tif", tout / "ensemble_gap_tio2_sigma_76_r1.tif")
