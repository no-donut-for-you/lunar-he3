"""He-3 layers (LHA-1.2): TiO2 composite + quality at 16 ppd, calibration, then he3_model."""
import json
import numpy as np
from osgeo import gdal, osr
from .. import calibrate, he3_model
from ..config import MOON_LL, RAW, WORK
from ..gdalutil import done, new_like, sh

PPD = 16
LP_TAB = RAW / "lp" / "lpgrs_high1_elem_abundance_2deg.tab"
LP_TIO2_COL = 11            # PIXEL_INDEX, 4 bounds, AM, NEUTRON_DEN, MgO, Al2O3, SiO2, CaO, TiO2 (g/g)
BLEND = (1.5, 2.5)          # WAC TiO2 wt%: all LP below, all WAC above (detection limit 2 wt%)
LP_SIGMA_DEG = 2.0          # Gaussian sigma, about one Lunar Prospector bin
W_SIGMA_DEG = 0.25          # Gaussian sigma of the WAC/LP blend weight
OUTPUTS = ("he3", "he3_low", "he3_high", "he3_alt_a", "he3_quality")
PATHS = {k: WORK / f"{k}_{PPD}.tif" for k in OUTPUTS}
CALIBRATION = WORK / "he3_calibration.json"
FLOOR_ALT = {f: WORK / f"he3_low_floor{str(f).replace('.', '')}_{PPD}.tif" for f in (0.0, he3_model.FLOOR_ALT_PPB)}
SITE_KEYS = {"he3": "modelled", "he3_low": "low", "he3_high": "high", "he3_alt_a": "altA"}


def resample(src, out, ppd=PPD):
    """Average when shrinking, bilinear when growing, onto the global grid."""
    native = round(1 / gdal.Open(str(src)).GetGeoTransform()[1])
    if not done(out, src):
        sh("gdalwarp", "-overwrite", "-q", "-te", -180, -90, 180, 90, "-tr", 1 / ppd, 1 / ppd,
           "-r", "average" if native > ppd else "bilinear", "-co", "COMPRESS=DEFLATE", src, out)
    return gdal.Open(str(out)).ReadAsArray().astype(np.float32)


def lp_tio2(ppd=2):
    """Prettyman et al. (2006) equal-area table -> TiO2 wt% raster (each pixel filled with its bin)."""
    out = WORK / "lp_tio2_05.tif"
    if done(out, LP_TAB):
        return out
    rows = np.loadtxt(LP_TAB, usecols=(1, 2, 3, 4, LP_TIO2_COL))
    a = np.full((180 * ppd, 360 * ppd), np.nan, np.float32)
    for lat0, lat1, lon0, lon1, t in rows:
        r0, r1 = round((90 - lat1) * ppd), round((90 - lat0) * ppd)
        c0, c1 = round((lon0 + 180) * ppd), round((lon1 + 180) * ppd)
        a[r0:r1, c0:c1] = t * 100
    ds = gdal.GetDriverByName("GTiff").Create(str(out), a.shape[1], a.shape[0], 1, gdal.GDT_Float32,
                                              ["COMPRESS=DEFLATE"])
    ds.SetGeoTransform((-180, 1 / ppd, 0, 90, 0, -1 / ppd))
    srs = osr.SpatialReference()
    srs.ImportFromProj4(MOON_LL)
    ds.SetProjection(srs.ExportToWkt())
    ds.GetRasterBand(1).SetNoDataValue(float("nan"))
    ds.GetRasterBand(1).WriteArray(a)
    ds = None
    return out


def gaussian(a, sigma_px):
    """Separable Gaussian blur: longitude wraps, latitude reflects at the poles."""
    r = int(3 * sigma_px)
    k = np.exp(-0.5 * (np.arange(-r, r + 1) / sigma_px) ** 2)
    k /= k.sum()
    a = np.concatenate([a[:, -r:], a, a[:, :r]], axis=1)
    a = np.apply_along_axis(lambda v: np.convolve(v, k, "valid"), 1, a)
    a = np.concatenate([a[r - 1::-1], a, a[:-r - 1:-1]], axis=0)
    return np.apply_along_axis(lambda v: np.convolve(v, k, "valid"), 0, a).astype(np.float32)


def lp_smooth():
    """Lunar Prospector TiO2 blurred by about one 2 deg bin, so no square blocks survive."""
    out = WORK / "lp_tio2_05_smooth.tif"
    src = lp_tio2()
    if not done(out, src, __file__):
        ds = gdal.Open(str(src))
        dst = new_like(out, ds)
        dst.GetRasterBand(1).WriteArray(gaussian(ds.ReadAsArray().astype(np.float32), LP_SIGMA_DEG * 2))
        dst = None
    return out


def tio2_composite(values, lat):
    """Blend WAC and Lunar Prospector: weight 1 (WAC) at >= 2.5 wt%, 0 (LP) at <= 1.5 wt%,
    and faded to LP over 68-70 deg latitude. Returns T, LP weight and quality codes."""
    wac = resample(values["tio2"], WORK / f"tio2_{PPD}.tif")
    lp = resample(lp_smooth(), WORK / f"lp_tio2_{PPD}.tif")
    # producers flag >15 wt% as untrustworthy, mostly high-latitude artefacts: drop those there
    wac[(np.abs(lat) > 60) & (wac > 15)] = np.nan
    w = np.clip((np.nan_to_num(wac, nan=0) - BLEND[0]) / (BLEND[1] - BLEND[0]), 0, 1)
    w = gaussian(w, W_SIGMA_DEG * PPD)          # soft, speckle-free WAC/LP boundary
    w = w * np.clip((he3_model.UNCONSTRAINED_ABOVE_LAT - np.abs(lat)) / 2, 0, 1)
    t = np.maximum(w * np.nan_to_num(wac, nan=0) + (1 - w) * lp, 0.3)
    polar = np.broadcast_to(np.abs(lat) > he3_model.UNCONSTRAINED_ABOVE_LAT, w.shape)
    quality = np.where(polar, 2, np.where(w >= 0.5, 0, 1)).astype(np.float32)
    return t, (1 - w).astype(np.float32), quality


def prepare(values):
    """values: {layer: Float32 value raster} produced by the other modules."""
    out = PATHS
    inputs = [values["tio2"], LP_TAB, he3_model.__file__, calibrate.__file__, __file__]
    if not all(done(p, *inputs) for p in [*out.values(), CALIBRATION]):
        lat = (90 - (np.arange(180 * PPD) + 0.5) / PPD)[:, None]
        lon = (-180 + (np.arange(360 * PPD) + 0.5) / PPD)[None, :]
        t, lp_weight, quality = tio2_composite(values, lat)
        cal = calibrate.fit(t, PPD)
        res = he3_model.he3_ppb(t, lp_weight, lat, lon, cal)
        res["he3_quality"] = np.where(np.broadcast_to(np.abs(lat) > he3_model.UNCONSTRAINED_ABOVE_LAT, quality.shape),
                                      np.nan, quality).astype(np.float32)
        cal["looValidation"] = loo_validation(t, lp_weight)
        for site in cal["sites"]:
            site["independent"] = False
        cal["sites"] += [dict(s, independent=True) for s in calibrate.INDEPENDENT]
        for site in cal["sites"]:
            for k, key in SITE_KEYS.items():
                site[key] = round(calibrate.sample(res[k], PPD, site["lat"], site["lon"]), 2)
            site["tio2Map"] = round(calibrate.sample(t, PPD, site["lat"], site["lon"]), 2)
            site["inside"] = bool(site["low"] <= site["measured"] <= site["high"])
            site["residual"] = round(site["modelled"] - site["measured"], 2)
            site["residualNote"] = calibrate.residual_note(site)
            if "measuredHigh" in site:
                site["insideMeasuredRange"] = bool(site["measuredLow"] <= site["modelled"] <= site["measuredHigh"])
            if "sampleTio2" in site:
                site["counterfactual"] = counterfactual(site, calibrate.sample(lp_weight, PPD, site["lat"],
                                                                               site["lon"]), cal)
        CALIBRATION.write_text(json.dumps(cal, indent=2))
        ref = gdal.Open(str(WORK / f"tio2_{PPD}.tif"))
        for k, p in out.items():
            dst = new_like(p, ref)
            dst.GetRasterBand(1).WriteArray(res[k])
            dst = None
        for f, p in FLOOR_ALT.items():      # floor disclosure: low without the floor and with the 0.47 ppb alternative
            dst = new_like(p, ref)
            dst.GetRasterBand(1).WriteArray(he3_model.he3_ppb(t, lp_weight, lat, lon, cal, floor=f)["he3_low"])
            dst = None
    return {k: {"value": p, "display": None} for k, p in out.items()}


def loo_validation(t, lp_weight):
    """Nested leave-one-out test of the published range (the pre-registered gate of LHA-1.2, decisions/log.md
    2026-12-20, amendment R1b): each calibration site refitted without itself, Chang'e-5 once as its measured
    span 3.74 to 11.2 ppb, Chang'e-6 as a point. LHA-1.1 under the same counting for comparison."""
    from .. import candidate_lha12 as v1, candidate_lha12_v2 as v2
    sites = v1.site_table(t, lp_weight)
    f_ref = float(np.mean([s["fn"] for s in sites if s["fit"]][:6]))
    out = {"method": "nested leave-one-out: each of the 9 calibration sites predicted by a fit without it "
                     "(coefficients and widths refitted); Chang'e-5 and Chang'e-6 never fitted. Interval score "
                     "(Gneiting and Raftery 2007, alpha 0.1): width + 20 x distance outside",
           "alpha": v2.v1.ALPHA}
    for key, variant in (("LHA-1.2", v2.VARIANTS["v2 R1b"]), ("LHA-1.1", v2.VARIANTS["LHA-1.1"]),
                         ("LHA-1.2 floor 0.47", v2.VARIANTS["v2 R1b, floor 0.47"])):
        for n in (11, 12):
            ev = v2.evaluate(sites, variant, n, f_ref)
            out[f"{key} / {n} tests"] = ev
    return out


def counterfactual(site, lp_weight, cal):
    """The model at a sample site with the measured soil TiO2 in place of the map TiO2, and the share
    of the map's miss that the TiO2 difference explains."""
    r = he3_model.he3_ppb(np.array(site["sampleTio2"]), np.array(lp_weight), site["lat"], site["lon"], cal)
    cf = {k: round(float(r[k]), 2) for k in SITE_KEYS} | {"tio2": site["sampleTio2"]}
    out = {"tio2": cf["tio2"], "modelled": cf["he3"], "low": cf["he3_low"], "high": cf["he3_high"],
           "residual": round(cf["he3"] - site["measured"], 2),
           "ratio": round(cf["he3"] / site["measured"], 2),
           "inside": bool(cf["he3_low"] <= site["measured"] <= cf["he3_high"])}
    miss = site["modelled"] - site["measured"]
    out["shareOfMissFromTio2"] = round((site["modelled"] - cf["he3"]) / miss, 2) if miss else None
    return out


def calibration():
    return json.loads(CALIBRATION.read_text())
