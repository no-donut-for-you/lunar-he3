# Helunar lunar helium-3 atlas, data release $release

Release $release, $date: model $version ($model_date), unchanged. This release corrects documentation only; the GeoTIFFs and grids are the same files as in $version (see CHANGELOG.md). Licence of this compilation: CC BY 4.0 (see CITATION.cff). Source datasets keep their own terms (all allow redistribution with credit, see the table below).

## Files

| File | What it is |
|---|---|
$files
| `grids/*.i16` | the same layers as compact Int16 grids used by the web atlas |
| `grids/manifest.json` | scale, offset, nodata, statistics, legends, fit statistics and per-site validation |
| `CITATION.cff`, `CHANGELOG.md`, `SHA256SUMS` | citation, version history, checksums |

## Grid and coordinate system

- All GeoTIFFs: 1440 x 720 cells of 0.25 deg, lon -180 to 180 (east positive), lat 90 to -90, pixel-is-area, Float32, nodata NaN.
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

- TiO2: LROC WAC TiO2 where at or above 2.5 wt%, Lunar Prospector GRS TiO2 at 1.5 wt% and below, linear blend between; Lunar Prospector poleward of 70 deg.
- Fluence: Fn = cos(lat) x (2 - s (2 - g(p))) / 2 with magnetotail fraction $tailf of the orbit and shielding s = $shield (Hapgood 2007); the near-side centre gets $nearside of the far side.
- Central `he3` = A: $central. Alternatives: B $alt_b; C (Ding et al. 2023) $alt_c.
- Range: `he3_low` = max(0, min(A, B, C) - w), `he3_high` = max(A, B, C) + w, w = $widen ppb (leave-one-out RMSE of A) plus up to 1 ppb in proportion to the Lunar Prospector share.
- Fit on the nine sample sites with the map's own TiO2: A $fit_a; B $fit_b.
- Inventory, top 3 m at 1660 kg/m3: low $tonnes_low t, central $tonnes t, high $tonnes_high t (from `he3_low`, `he3`, `he3_high`). Central without cells above 70 deg: $tonnes_no_polar t ($share_polar of the central total lies above 70 deg). $share_highland of the central total lies in low-titanium cells (`he3_quality` = 1, a highland proxy). With the A intercept at the extremes of its leave-one-out refits ($a_lo to $a_hi) the central total is $sens_low to $sens_high t. Medians: $medians.

## Known limits

- Only nine sample sites, all on the near side, are used in the fit. Apollo 11's measured 15.1 ppb lies inside the range shown at that site, at its very top (high end 15.16 ppb). The range is built from the leave-one-out error of these same nine sites, so it is expected to cover them; coverage there is not an independent test.
- **Independent checks (not fitted).** Chang'e-6 regolith measures $ce6 ppb (Zhang, X.-H. et al. 2026, doi:10.1038/s41561-026-02042-w); the map gives $ce6_map ppb, about ${ce6_ratio} times too high and outside the range shown. At Chang'e-5 two published bulk-soil measurements disagree: $ce5_low ppb (Li, J. et al. 2023, doi:10.1038/s43247-023-00937-9) and $ce5_high ppb (Zhang, X. et al. 2024, doi:10.1016/j.epsl.2024.118725, another scoop, larger aliquots). The map's $ce5_map ppb lies between them, so Chang'e-5 neither confirms nor rejects the map until a third measurement settles it. All values come from 4He x 3He/4He. These held-out sites are the real test of the map; the prospecting score is not validated.
- With the measured soil TiO2 in place of the map's (Chang'e-5 5.0 wt%, Chang'e-6 2.7 wt%; the map reads 6.8 and 6.1 wt%) the map would read Chang'e-5 $ce5_cf against Li 2023, and Chang'e-6 $ce6_cf. The rest of the miss is probably lower helium retention in young, glass-rich soils, which the nine-site fit cannot see.
- Adding soil maturity (Kaguya OMAT) did not help: as a linear term it worsened the leave-one-out error (3.34 to 4.30 ppb); as a heuristic factor it changed it by 0.04 ppb and moved Chang'e-5 down but Chang'e-6 up. The model therefore has no maturity term.
- The map's TiO2 is a remote-sensing estimate; WAC values above 15 wt% are unreliable, and WAC cannot see below 2 wt% (Lunar Prospector, about 150 km footprint, fills in).
- Magnetotail shielding is a physical estimate that the samples cannot constrain (they weakly prefer less shielding).
- Above 70 deg latitude the model is unconstrained (`he3_quality` = 2); the web tiles hide it there.
- Values above 18 ppb are extrapolation beyond any bulk sample.
- No maturity, grain size, temperature or regolith-thickness terms; concentrations are for the well-mixed top few metres.
- Slope is unreliable poleward of 85 deg; illumination and PSR exist only poleward of about 55 to 65 deg; `temperature` is (max + min) / 2, not a time average.

## Sources, credits and licences

| Layer(s) | Source | Credit line | Licence / terms |
|---|---|---|---|
$sources

Redistribution: NASA PDS data are public domain (credit requested). Kaguya (SELENE) data released by JAXA DARTS may be used free of charge, including commercially, under the ISAS data policy, with the credit "(c) JAXA/SELENE"; the MI mineral and maturity maps used here are derived products by Lemelin et al. distributed by USGS Astrogeology. The Diviner maps are derived from the PDS GCP product and distributed by the Diviner team at UCLA.
