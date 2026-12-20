# Helunar lunar helium-3 atlas, data release $release

Release $release, $date (dataset version $cff_version): model $version. What changed since LHA-1.1 and why is in CHANGELOG.md. LHA-1.1 stays available unchanged at https://helunar.com/downloads/lha-1.1/ . Licence of this compilation: CC BY 4.0 (see CITATION.cff). Source datasets keep their own terms (all allow redistribution with credit, see the table below).

## Files

| File | What it is |
|---|---|
$files
| `sites.csv` | every measured site: published values and sources, the map at the point and in its 0.25 deg cell, the leave-one-out prediction and the result |
| `grids/*.i16` | the same layers as compact Int16 grids used by the web atlas |
| `grids/manifest.json` | scale, offset, nodata, statistics, legends, fit statistics and per-site validation |
| `CITATION.cff`, `CHANGELOG.md`, `SHA256SUMS` | citation, version history, checksums |

## Grid and coordinate system

- All GeoTIFFs are Cloud Optimized GeoTIFFs (COG, DEFLATE, internal overviews), Float32, nodata NaN, pixel-is-area. Each carries its title, units and licence in its tags.
- The 0.25 deg files: 1440 x 720 cells, lon -180 to 180 (east positive), lat 90 to -90.
- `fine/`: 1/76 deg (about 400 m) cells, 60 S to 60 N and 90 W to 90 E, the same model on WAC TiO2 at its own pixel. Too large for the zip, so downloaded one by one; listed in SHA256SUMS.
- CRS: IAU_2015:30100, the Moon as a sphere of radius 1737.4 km, planetocentric latitude. Some GIS tools show it as `+proj=longlat +R=1737400`.
- Each cell is the mean of the finer source pixels inside it (`he3_quality`: majority code). Diviner temperatures are 0.5 deg data interpolated to 0.25 deg.
- Int16 grids: little-endian, row 0 = 90N to 89.75N, col 0 = 180W to 179.75W, value = raw x scale + offset, raw -32768 = no data (see manifest.json).

## Reading the data

Python (GDAL or rasterio):

```python
import rasterio
with rasterio.open("he3.tif") as src:
    he3 = src.read(1)                      # ppb, NaN = no data
    row, col = src.index(23.47, 0.67)      # lon, lat (Apollo 11)
    print(he3[row, col], src.tags(1)["units"])  # $a11_cell ppb
```

This prints the single 0.25 deg cell that contains the landing site ($a11_cell ppb). The site values in `grids/manifest.json` (validation) and in the method page tables are the model at the landing point, with TiO2 averaged over the 3 x 3 cells of the 0.0625 deg titanium composite around it (Apollo 11: $a11_map ppb). A 0.25 deg cell averages a wider area, so the two can differ by up to about 1 ppb at the sites.

Int16 grid with numpy:

```python
import json, numpy as np
m = json.load(open("grids/manifest.json"))["layers"]["he3"]["grid"]
a = np.fromfile("grids/he3.i16", "<i2").reshape(720, 1440).astype(float)
a = np.where(a == m["nodata"], np.nan, a * m["scale"] + m["offset"])
```

QGIS: drag any `.tif` into the map. If QGIS asks for a CRS, choose IAU_2015:30100 (Moon 2015, geographic) or a custom CRS `+proj=longlat +R=1737400 +no_defs`. Do not mix with Earth layers.

## He-3 model $version (summary)

- TiO2: LROC WAC TiO2 where at or above 2.5 wt%, Lunar Prospector GRS TiO2 at 1.5 wt% and below, linear blend between.
- Central `he3` = B: $central (fitted on the nine sample sites with the map's own TiO2: $fit_b).
- Alternative A (the LHA-1.1 central): $alt_a, with fluence Fn = cos(lat) x (2 - s (2 - g(p))) / 2, magnetotail fraction $tailf of the orbit and shielding s = $shield (Hapgood 2007); the near-side centre gets $nearside of the far side. Fit: $fit_a. Alternative C (Ding et al. 2023): $alt_c.
- Range: `he3_low` = min(A, max($floor, min(A, B, C) - w)), `he3_high` = max(A, B, C) + w, w = $widen ppb (the larger leave-one-out RMSE of A and B) plus up to 1 ppb in proportion to the Lunar Prospector share. The $floor ppb floor is an assumption (see Known limits).
- **No data above $maxlat deg** in any He-3 layer (`he3`, `he3_low`, `he3_high`, `he3_alt_a`, `he3_quality`): no sample constrains the model there.
- Inventory, top 3 m at 1660 kg/m3, **Moon below $maxlat deg**: low $tonnes_low t, central $tonnes t, high $tonnes_high t (from `he3_low`, `he3`, `he3_high`); alternative A $tonnes_alt_a t. $share_highland of the central total lies in low-titanium cells (`he3_quality` = 1, a highland proxy). With the B intercept at the extremes of its leave-one-out refits ($a_lo to $a_hi) the central total is $sens_low to $sens_high t. Medians: $medians.

## Validation

- **Nested leave-one-out** (each calibration site predicted by a fit without it, widths refitted too): $loo_cal calibration sites inside the published range. This is what the range means: roughly a 3 in 4 chance, not a 90% interval. Independent sites, never fitted: Chang'e-6 outside. Chang'e-5 is one site with two published values that disagree ($ce5_low and $ce5_high ppb): it is counted once and not scored until a third measurement settles it.
- **Publish gate** (fixed in advance, decisions log 2026-12-20, amendment R1b): mean interval score (Gneiting and Raftery 2007, alpha 0.1) on 11 tests, with Chang'e-5 as the span of its two values, $score against $score11 for LHA-1.1 under the same counting. Kept as computed; it is the only place where Chang'e-5 enters a score. The full table is in `grids/manifest.json` under `layers.he3.validationLoo` and, per site, in `sites.csv`.
- In sample, with the fit on all nine, the nine calibration sites are $cal_in inside the range. That is expected by construction and is not an independent test. Apollo 11 is at the very top (high $a11_high ppb, measured 15.1 ppb).

## Known limits

- Only nine sample sites, all on the near side, are used in the fit. Chang'e-5 and Chang'e-6 are not in the fit; they entered only the choice of the floor (the lowest ratio of a single analysis to its site mean is from Chang'e-5; Chang'e-6 was compared).
- **Independent checks (not fitted).** Chang'e-6 regolith measures $ce6 ppb (Zhang, X.-H. et al. 2026, doi:10.1038/s41561-026-02042-w); the map gives $ce6_map ppb (range $ce6_low to $ce6_high), about ${ce6_ratio} times too high and outside the range. At Chang'e-5 two published bulk-soil measurements disagree: $ce5_low ppb (Li, J. et al. 2023, doi:10.1038/s43247-023-00937-9) and $ce5_high ppb (Zhang, X. et al. 2024, doi:10.1016/j.epsl.2024.118725, another scoop, larger aliquots). The map's $ce5_map ppb lies between them. All values come from 4He x 3He/4He.
- With the measured soil TiO2 in place of the map's (Chang'e-5 5.0 wt%, Chang'e-6 2.7 wt%; the map reads 6.8 and 6.1 wt%) the map would read Chang'e-5 $ce5_cf against Li 2023, and Chang'e-6 $ce6_cf. The map's TiO2 at these young mare sites is a large part of the miss; how large in general is not settled (it depends on which soil TiO2 is used at Apollo 17).
- **The floor is an assumption.** The low bound never goes below $floor ppb (unless A is lower). The floor makes up $floor_share of the low total; without it the low total would be $low_nofloor t, with the $floor_alt ppb alternative $low_alt t.
- **Latitude.** B has no latitude term: it assumes He-3 retention does not fall with latitude between 26 deg (the highest sample site) and $maxlat deg. Alternative A falls with latitude; at 60 to 70 deg B is about twice A. No sample tests either.
- The map's TiO2 is a remote-sensing estimate; WAC values above 15 wt% are unreliable, and WAC cannot see below 2 wt% (Lunar Prospector, about 150 km footprint, fills in).
- Values above 18 ppb are extrapolation beyond any bulk sample.
- No maturity, grain size, temperature or regolith-thickness terms; concentrations are for the well-mixed top few metres. Adding soil maturity (Kaguya OMAT) did not improve the leave-one-out error.
- The 400 m near-side product (`fine/he3_fine.tif` and its range layers, also tiles in the web atlas) uses the same model on finer TiO2; its uncertainty is not smaller.
- Rocks, flat ground and median slope are measured from orbit at 237 m and averaged to 0.25 deg cells: a screening aid, not a landing-site check. `regolith` is an interpolation of 67 point estimates; read it only where `regolith_nearest` is under about 200 km.
- Slope is unreliable poleward of 85 deg; illumination and PSR exist only poleward of about 55 to 65 deg; `temperature` is (max + min) / 2, not a time average.

## Code

The pipeline code is not public yet. It will be published with the decision log, and each release will get a DOI. Until then the formulas, coefficients and site values in this README and on https://helunar.com/en/learn/method/ are enough to recompute the central map from the public input maps.

## Sources, credits and licences

| Layer(s) | Source | Credit line | Licence / terms |
|---|---|---|---|
$sources

Redistribution: NASA PDS data are public domain (credit requested). Kaguya (SELENE) data released by JAXA DARTS may be used free of charge, including commercially, under the ISAS data policy, with the credit "(c) JAXA/SELENE"; the MI mineral and maturity maps used here are derived products by Lemelin et al. distributed by USGS Astrogeology. The Diviner maps are derived from the PDS GCP product and distributed by the Diviner team at UCLA.
