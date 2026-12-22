# Helunar lunar helium-3 atlas, data release $version

Release $version, $date (dataset version $cff_version), model $version. What changed and why is in CHANGELOG.md. It has the values of dataset 1.3.1, without the cells where the TiO2 input was not good enough (see "Where there is no value"). Datasets 1.3.1 and 1.3.0 (same model), LHA-1.2 and LHA-1.1 stay available unchanged at https://helunar.com/downloads/lha-1.3.1/ , https://helunar.com/downloads/lha-1.3/ , https://helunar.com/downloads/lha-1.2/ and https://helunar.com/downloads/lha-1.1/ . Licence of this compilation: CC BY 4.0 (see CITATION.cff). Source datasets keep their own terms (see the table below).

## Files

| File | What it is |
|---|---|
$files
| `sites.csv` | every measured site: the new truth (T\*v2) with sigma_truth and source, the old value, the map at the truth stations and in its 0.25 deg cell, the leave-one-site-out band and scoring interval, the result, and LHA-1.2's error on both truths |
| `grids/*.i16` | the same layers as compact Int16 grids used by the web atlas |
| `grids/manifest.json` | scale, offset, nodata, statistics, legends, fit, per-site validation and scores |
| `CITATION.cff`, `CHANGELOG.md`, `SHA256SUMS` | citation, version history, checksums |

## Grid and coordinate system

- All GeoTIFFs are Cloud Optimized GeoTIFFs (COG, DEFLATE, internal overviews), Float32, nodata NaN, pixel-is-area. Each carries its title, units and licence in its tags.
- The 0.25 deg files: 1440 x 720 cells, lon -180 to 180 (east positive), lat 90 to -90.
- `fine/`: 1/76 deg (about 400 m) cells, 60 S to 60 N and 90 W to 90 E, the same model on the 400 m Kaguya MI TiO2 mean. Too large for the zip, so downloaded one by one; listed in SHA256SUMS.
- CRS: IAU_2015:30100, the Moon as a sphere of radius 1737.4 km, planetocentric latitude. Some GIS tools show it as `+proj=longlat +R=1737400`.
- Int16 grids: little-endian, row 0 = 90N to 89.75N, col 0 = 180W to 179.75W, value = raw x scale + offset, raw -32768 = no data (see manifest.json).

## Where there is no value

The He-3 layers (central, low, high, alternative, sigma, quality) are NaN in two places:

- **Above $maxlat deg latitude.** The two Kaguya titanium maps end there, and no returned soil can test the map beyond that line. Up to dataset 1.3.1 a TiO2 ensemble without those two maps filled the band from 65 to 70 deg.
- **In $cut_gapCells cells of 0.25 deg below $maxlat deg**, inside the orbit gaps of the Kaguya maps. There the ensemble fill read more than $cut_stepPpb ppb of helium-3 above every measured Kaguya cell within $cut_windowDeg deg (up to $cut_highestLeftOutPpb ppb, on ground where no Kaguya cell that near reads more than $cut_highestAroundPpb ppb). The other $cut_filledKept filled cells stay, with `he3_quality` 1.

The 400 m files follow the same rule: $fine_leftOut of $fine_filled filled pixels are left out. No value measured by the Kaguya maps below $maxlat deg was removed, and no value that stays was changed. The rule is in `pipeline/cut_rule.py` of the source code, and the cut starts from the published 1.3.1 files, so it can be repeated.

## Reading the data

```python
import rasterio
with rasterio.open("he3.tif") as src:
    he3 = src.read(1)                      # ppb, NaN = no data
    row, col = src.index(23.47, 0.67)      # lon, lat (Apollo 11)
    print(he3[row, col], src.tags(1)["units"])  # $a11_cell ppb
```

This prints the 0.25 deg cell that contains the Apollo 11 landing site. The site values in `grids/manifest.json` and `sites.csv` are the model averaged over the stations that enter each site's truth (the same footprint the score uses), so they can differ from a single cell.

## He-3 model $version (summary)

- TiO2: $tio2.
- Central `he3` = $central, the between-site relation fitted on bulk surface and trench soils of 6 Apollo sites with their own sample TiO2.
- Declared alternative `he3_alt_a`: $alt, the within-site REML relation. It is the top of the range of central totals.
- Range: $bounds. Floor $floor ppb, the lowest Apollo station mean (Apollo 16 Station 11).
- **No data above $maxlat deg** in any He-3 layer, nor in the filled gap cells listed above.
- Inventory, top 3 m at 1660 kg/m3, **Moon below $maxlat deg** (dataset 1.3.1 counted up to 70 deg): low $tonnes_low t, central $tonnes t, high $tonnes_high t.
  - Central over the defensible relations (between-site, REML, site-level OLS): $range_lo to $range_hi t.
  - Leave one site out: $loso_b t (between-site), $loso_r t (REML).
  - Without the floor, the low total is $low_nofloor t. Low and high are sums of cell bounds, not quantiles of the total.
  - Medians: $medians.

## Validation

- **Truth T\*v2**: per site, the mean of station means of the cleaned bulk surface and trench soils. Luna 16 and Luna 24 stay on Slyuta et al. (2007); Luna 20 is the Eugster et al. (1975) bulk. Each site carries sigma_truth, and scoring intervals are the bands widened by it.
- **Leave one site out** over 9 sites plus Chang'e-6 (interval score, alpha 0.1, with sigma_truth): $version $is10, LHA-1.2 $is_l12, the LHA-1.2 form refitted on T\*v2 $is_rf.
- On the 9 sites without Chang'e-6: $is9 against the refit's $is9_rf and LHA-1.2's $is9_l12. The margin over the refit ($margin) comes from Chang'e-6 alone. In the near-side box: $is_fine ($is9_fine on the 9 sites).
- LOSO RMSE $rmse ppb (LHA-1.2 $rmse_l12). Coverage of 9: $cov with sigma_truth, $cov_ns without (box $cov_fine_ns). Nine tests cannot show calibration.
- **Chang'e-6** (4.45 ppb, never fitted): central $ce6 ppb, product band $ce6_band. The scoring interval $ce6_score is the band widened by sigma_truth ($ce6_sig ppb); quote the product band.
- **Chang'e-5** is not scored: the map reads $ce5 ppb against the published span 3.74 to 11.2, and one TiO2 input trained on Chang'e-5 soils.

## Known limits (science sign-off)

1. "Better than a refit of LHA-1.2" rests on one site at map scale: on the 9 leave-one-site-out sites the refit is better at 0.25 deg ($is9_rf against $is9). What holds without Chang'e-6 is that $version is much better than LHA-1.2, and better than the refit in the near-side box.
2. $tio2_caveat. The LOSO RMSE and the coverage are optimistic for that reason.
3. Coverage of 9 cannot show calibration; the site-to-site spread rests on 6 sites.
4. The inventory range is narrow for 6 Apollo sites ($loso_b t and $loso_r t leaving one site out). The low total depends on the floor.
- Values above 18 ppb are extrapolation beyond any bulk sample. No maturity, grain size, temperature or regolith-thickness terms. The 400 m product has the same uncertainty as the 0.25 deg one.
- Rocks, flat ground and median slope are a screening aid at 0.25 deg; `regolith` is an interpolation of 67 point estimates (read it only where `regolith_nearest` is under about 200 km).

## Sources, credits and licences

| Layer(s) | Source | Credit line | Licence / terms |
|---|---|---|---|
$sources
| (He-3 TiO2 input) | Yang, C. et al. (2023) Nat. Commun. 14, 7554, figshare 24081438; Zhang, L. et al. (2023) Icarus 397, 115505, Zenodo 7264329 | JAXA/SELENE MI data; the authors | Yang 2023: no licence stated, the TiO2 grid is not redistributed here; Zhang 2023: CC BY 4.0 |
