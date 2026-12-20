# TiO2 ensemble: station-calibrated, six public products

As of 2026-12-20. Author: data agent. Status: **research product**. No He-3 layer, grid, tile, COG, release, web or content file changed. Rules were pre-registered in decisions/log.md ("TiO2 ensemble, pre-registered rules", 2026-12-20) before any product was sampled at a station. Code: `pipeline/tio2_fetch.py` (downloads), `pipeline/tio2_products.py` (common grids), `pipeline/tio2_ensemble.py` (fit, validation, grids). Run `pipeline/.venv/bin/python -m pipeline tio2 fetch`, then `... tio2` (40 s once the products exist). Every number below is in `data/tio2/ensemble.json`.

**Why.** TiO2 error from the map is the largest error in the He-3 model. At Chang'e-6 the LHA-1.2 TiO2 (WAC + Lunar Prospector blend) reads 6.1 wt% against 2.7 wt% in the soil, and the He-3 map reads 2.2x high there.

**Headline.**
- The ensemble reads Chang'e-6 at **3.9 wt%** (error +1.2, 1 sigma 1.9). The LHA-1.2 blend reads 6.1 (error +3.4).
- It reads Chang'e-5 at **5.1 wt%** (error +0.1). The blend reads 6.8 (error +1.8). The Chang'e-5 result is not a clean test: two of the six products used Chang'e-5 soils in their own training (section 4).
- At the 9 calibration landing sites it is a little better than the blend, but not better than the best single products (leave-one-site-out RMSE 1.61 wt% over 49 stations; 1.10 wt% when each site counts once).

## 1. Products

"Opened" means that the URL was fetched in this run and returned the file or listing.

| Key | Product | Method | Resolution / coverage | Used as | Known biases | Licence | URL opened |
|---|---|---|---|---|---|---|---|
| `wac` | LROC WAC TiO2, Sato et al. (2017) Icarus 296, 216-238, doi:10.1016/j.icarus.2017.06.013 | WAC 321/415 nm ratio, calibrated on returned soils | 400 m, 70S-70N | pipeline 64 ppd copy (sampling), native 76 ppd box | Producers set values below 2 wt% to 1 wt%. Artefacts above 15 wt% poleward of 60 deg. Reads high on ejecta-diluted young mare (Chang'e-6) | NASA PDS, public | PDS LROC `DATA/SDP/WAC_TIO2` (already on disk, sources.py) |
| `lp` | Lunar Prospector GRS, Prettyman et al. (2006) JGR 111, E12007, doi:10.1029/2005JE002656 | gamma-ray spectroscopy, elemental Ti | 2 deg equal-area bins, footprint about 150 km, global | the He-3 model's blurred 0.5 deg raster, bilinear | Footprint mixes mare and highland. Ti is the least precise GRS element. Reads 0.6 wt% at Chang'e-6 (SPA background) | NASA PDS, public | https://pds-geosciences.wustl.edu/lunar/lp-l-grs-5-elem-abundance-v1/lp_9001/data/ (listing; the 5 and 20 deg binnings are the same data, not used) |
| `clementine` | Clementine UVVIS with the Lucey, Blewett and Jolliff (2000) algorithm, JGR 105, 20297, doi:10.1029/1999JE001117 | applied here: theta = atan((R415/R750 - 0.42)/R750), TiO2 = 3.708 theta^5.979, per 200 m pixel | 200 m, global (stored at 76 ppd) | src 76 ppd | Calibration seams and gaps (one lies on the Chang'e-5 lander, so Clementine has no value there). Poor at high latitude and phase. The USGS warped mosaic is not the exact DIM that Lucey calibrated on | USGS / NASA PDS, public | https://asc-pds-services.s3.us-west-2.amazonaws.com/mosaic/Lunar_Clementine_UVVIS_WarpMosaic_5Bands_200m.tif (bands 1 and 2 by byte range; the ISIS label `.lbl` was opened too) |
| `yang2023` | Yang, C. et al. (2023) Nat. Commun. 14, 7554, doi:10.1038/s41467-023-43358-0, figshare doi:10.6084/m9.figshare.24081438 | deep-learning inversion of Kaguya MI reflectance, trained on Apollo / Luna (and possibly Chang'e-5) soils | 59 m native, read at the 128 ppd (237 m) overview level, 65S-65N | src 128 ppd | Values capped near 15 wt%. The overview resampling (ArcGIS pyramid) is undocumented. It is not stated whether this release is the "with Chang'e-5" or the "without" model. The paper trained both, and figshare 24460114 is labelled "w Chang'e 5". The two releases disagree (r = 0.56 over the Chang'e-5 tile; at the lander 4.4 vs 0.9 wt%) | **no licence stated on figshare**: cite and do not redistribute the grid without asking | https://api.figshare.com/v2/articles/24081438 (and the 9 `.tif.ovr`/`.tfw` files); article page for the data statement |
| `zhang2023` | Zhang, L. et al. (2023) Icarus 397, 115505, doi:10.1016/j.icarus.2023.115505, Zenodo doi:10.5281/zenodo.7264329 | regression on Kaguya MI reflectance, calibrated on Apollo / Luna **plus Chang'e-5** soils | 512 ppd (59 m), 65S-65N. The 49 GB file was streamed into exact 4 x 4 means (128 ppd) | src 128 ppd | Chang'e-5 is in its training set. Range about 0 to 14 wt% | CC-BY-4.0 | https://zenodo.org/api/records/7264329 and `/files/TiO2.tif/content` |
| `diviner_cf` | LRO Diviner Christiansen feature, Greenhagen et al. (2010) Science 329, 1507 (PDS DGDR_NEN_CF_CLC_CYL_032) | mid-IR emissivity maximum. **Not a TiO2 product**: it enters only as a linear predictor calibrated at the stations | 32 ppd, 60S-60N | src 32 ppd | Tracks silicate polymerisation and FeO, not ilmenite. Has longitude stripes of no data; one covers the Chang'e-5 lander, so CF has no value there | NASA PDS, public | https://pds-geosciences.wustl.edu/lro/urn-nasa-pds-lro_diviner_derived1/data_derived_gdr_l3/cylindrical/img/ |

Looked for but not used:

| Product | Why not |
|---|---|
| Kaguya MI, Otake et al. (2012) TiO2 | No public grid found. MI TiO2 is represented by Yang 2023 and Zhang 2023. The raw MI 414/749 nm USGS mosaics (`mosaic/Lunar_MI_multispectral_maps/`, 512 ppd with overviews) were opened. A home-made MI ratio was not built: it would need its own calibration, which would add one more sample-trained product. |
| Kaguya MI, Lemelin et al. (2016, 2019) | The USGS `mosaic/Lunar_MI_mineral_maps/` holds FeO, OMAT, olivine, cpx, opx, plagioclase and npFe. **There is no TiO2 or ilmenite layer.** |
| Chang'e-1 IIM TiO2 (e.g. Wu et al. 2012) | No downloadable grid found. The source data sit behind registration at the Chinese Lunar and Planetary Data Release System. |
| Chandrayaan-1 M3-derived | No TiO2 map. Zenodo 5762834 (Bhatt et al., M3 elemental maps) has Fe, Mg and Ca from M3, but Ti only as LP GRS resampled (`Global20ppd_LPGRS_geotiff_Ti.tif`), which duplicates `lp`. |
| MI + Diviner CF ensemble oxides, 59 m (Zenodo 18151094) | The record holds only a PNG. |
| Kaguya SP polar oxides (Zenodo 23611614, CC-BY-4.0) | Covers 65-90 deg only. It is trained on another remote-sensing map (Bian et al. 2025), not on samples. No station lies in its range. |
| "FeO and TiO2", Qiu (2025), Zenodo 15959263 (Ti.zip, 10.6 GB) | The record has no description of method or calibration, so it was not used. |
| Gillis et al. (2003) revised Clementine algorithm | Not published as a grid. Applying it is the same kind of step as the Lucey algorithm above; not done. |
| Mini-RF / LROC ratios | No TiO2-calibrated product exists. Radar CPR does not measure TiO2. |
| Chandrayaan-2 CLASS | Only on PRADAN with registration. No Ti grid. |

## 2. Common grids

`data/tio2/products/<key>_{src,4,76}.tif` (Float32, NaN = no data, `+proj=longlat +R=1737400`):
- 0.25 deg global (1440 x 720), area average, bilinear for LP.
- 1/76 deg nearside box (60S-60N, 90W-90E) for every product at 400 m or finer: wac, clementine, yang2023, zhang2023.
- `src` is the finest copy kept, used only to sample stations.

## 3. Method (as pre-registered)

- **Stations.** `data/calibration/stations.csv` (another agent's compilation, read at run time). It had 49 fitting stations at 9 landing sites when this ran: Apollo 11 to 17, Luna 16, 20 and 24. Apollo 17 alone has 24 stations, Apollo 15 has 12 and Apollo 16 has 11.
  - Rows marked `held_out`, and anything within 50 km of Chang'e-5 or Chang'e-6, are dropped.
  - Sites are the `site` column joined with 50 km single linkage.
  - The file is still growing. Rerunning `python -m pipeline tio2` refits in 40 s.
- **Footprint.** The product value at a station is the mean over a disc of radius max(3 km, 1.5 native pixels, station position uncertainty). For LP it is the bilinear value of its own 150 km footprint.
- **Correction.** T_corr = a + b T_p for each product, OLS over the stations.
- **Weights.** w_p = 1 / leave-one-site-out MSE, computed nested inside each outer fold.
- **Ensemble.** At each cell, the weighted mean of the corrected products present there.
- **Sigma.** sigma^2 = s0^2 + weighted variance between the products at the cell. s0 is set so that the leave-one-site-out standardised residuals have RMS 1, again nested.
- **Chang'e-5 and Chang'e-6.** Used in no fit, weight or sigma step.
- **Three scales:**
  - `native`: station discs on src, all six products.
  - `g4`: bilinear on the 0.25 deg grids, all six products. This is what `ensemble_tio2.tif` holds.
  - `fine`: native discs, only the four 400 m products. This is what `ensemble_tio2_76.tif` holds.

## 4. Validation

Leave-one-site-out (LOSO): each whole landing site is removed and predicted from the other eight. RMSE is in wt%:
- the first number counts all 49 stations;
- the number in brackets counts each site once (mean error per site).

"Raw" is the published product, uncorrected. The LHA-1.2 blend is the current He-3 input (16 ppd, 3 x 3 cell mean).

| Product | Raw RMSE | Raw bias | LOSO-corrected RMSE | Weight (native) | Chang'e-5, 5.00 (raw / corr.) | Chang'e-6, 2.7 (raw / corr.) |
|---|---|---|---|---|---|---|
| WAC (Sato 2017) | 1.43 (1.31) | +0.25 | 1.52 (1.23) | 0.24 | 6.84 / 6.26 | 6.20 / 5.68 |
| Lunar Prospector GRS | 2.13 (1.38) | -0.21 | 2.41 (1.57) | 0.10 | 4.25 / 5.00 | 0.63 / 0.21 |
| Clementine, Lucey 2000 | 1.67 (2.17) | +0.49 | 2.03 (1.99) | 0.13 | gap / gap | 6.06 / 5.34 |
| Yang 2023 (MI, deep learning) | 1.26 (1.32) | +0.28 | 1.53 (1.51) | 0.24 | 4.33 / 4.01 | **3.75 / 3.45** |
| Zhang 2023 (MI, regression) | 1.27 (1.11) | +0.44 | 1.45 (1.04) | 0.26 | 5.36 / 4.94 | **3.98 / 3.55** |
| Diviner CF (linear) | n/a | n/a | 4.15 (3.23) | 0.03 | gap / gap | 8.26 (CF, um) / 3.07 |
| LHA-1.2 blend (reference) | 1.52 (1.48) | +0.35 | 1.73 (1.44) | n/a | 6.79 / 6.55 | 6.11 / 5.85 |
| **Ensemble, native (6 products)** | | | **1.61 (1.10)**, bias -0.25 | | **5.06** (sigma 1.38) | **3.94** (sigma 1.90) |
| Ensemble, 0.25 deg grid | | | 2.14 (1.52), bias -0.29 | | 5.62 (sigma 2.16) | 3.99 (sigma 2.66) |
| Ensemble, 1/76 deg (4 products) | | | 1.53 (1.23), bias -0.33 | | 5.07 (sigma 1.54) | 4.38 (sigma 1.61) |

- **Coverage (native, LOSO, 49 stations).** 37/49 inside +/- 1 sigma (nominal 68%, observed 76%) and 40/49 inside +/- 1.645 sigma (nominal 90%, observed 82%). Chang'e-5 z = 0.04 and Chang'e-6 z = 0.65: both inside 1 sigma. s0 is 1.09 wt% (native) and 1.89 wt% (0.25 deg).
- **Per site (native ensemble LOSO vs station mean, wt%).** Apollo 11: 9.6 vs 7.6. Apollo 12: 2.9 vs 3.0. Apollo 14: 1.8 vs 1.5. Apollo 15: 1.5 vs 1.5. Apollo 16: 1.3 vs 0.6. Apollo 17: 3.3 vs 5.0. Luna 16: 4.8 vs 3.4. Luna 20: 1.2 vs 0.6. Luna 24: 3.0 vs 1.3.
- **Rule 8 (fine box).** Fine LOSO RMSE 1.53 is below the 0.25 deg ensemble's 2.14, so `ensemble_tio2_76.tif` was written.

What this says:
1. **Chang'e-6, the only clean independent test, improves from +3.4 to +1.2 wt%.**
   - Almost all of the gain comes from the two Kaguya MI products: Yang 3.75 and Zhang 3.98 raw. Both are 2023 products, made before Chang'e-6 returned soil in 2024.
   - WAC (6.2), Clementine (6.1) and LP (0.6) are all far off, in opposite directions.
   - The ensemble still reads high, because WAC and Clementine carry about 40% of the weight.
2. **Chang'e-5 is not independent for every product.** Zhang 2023 trained on Chang'e-5 soils, and the Yang 2023 release may have. WAC, LP and Clementine never saw Chang'e-5, and they read 6.8, 4.3 and (gap) there. The ensemble's 5.06 at Chang'e-5 is therefore partly in-sample.
3. **At the calibration sites, LOSO measures only our correction step, not the products.**
   - Every optical product was itself calibrated on these Apollo / Luna soils by its producers.
   - So the raw RMSEs (1.26 to 1.67) are close to in-sample, and the linear correction adds variance with 9 sites: corrected LOSO is worse than raw for every product.
   - Weighting does help the site-level number: 1.10, the best of any column. The station-level 1.61 is not better than Zhang 2023 alone (1.45) or Yang raw (1.26).
4. **Most station-level error comes from inside Apollo 17.** There the stations run from valley mare soils (around 8 to 10 wt%) to massif soils (1 to 2 wt%) within a few km. The 0.25 deg grid cannot resolve this (2.14 vs 1.61). The 1/76 deg ensemble is the better product wherever it exists.
5. **Weighting by inverse MSE ignores that the products' errors are correlated.**
   - The four optical products share the 415 nm physics and the same training sites.
   - Yang and Zhang share one sensor.
   - The effective number of independent products is closer to three: optical, MI, GRS.

## 5. Outputs

| File | Content |
|---|---|
| `data/tio2/ensemble_tio2.tif`, `_sigma.tif` | 0.25 deg global, 1440 x 720, wt% and 1 sigma. Area mean 1.17 wt%; median sigma 1.9 wt% |
| `data/tio2/ensemble_tio2_76.tif`, `_sigma_76.tif` | 1/76 deg nearside box 60S-60N, 90W-90E (WAC, Clementine, Yang, Zhang) |
| `data/tio2/ensemble.json` | all three scales: per-product raw and LOSO scores, coefficients, weights, station table, held-out values, s0, coverage |
| `data/tio2/products/` | the six products on the common grids (6.9 GB, mostly the 128 ppd Yang / Zhang and 76 ppd Clementine src copies) |

Spot values at 0.25 deg (ensemble vs LHA-1.2 blend):

| Place | Ensemble | LHA-1.2 blend |
|---|---|---|
| Mare Tranquillitatis, 8N 31E | 7.75 +/- 2.8 | 7.75 |
| Western Procellarum, 10N 60W | 4.7 | 5.6 |
| Imbrium, 35N 20W | 6.5 | 8.4 |
| Chang'e-6 cell | 3.9 | 5.7 |
| Apollo 16 cell | 0.8 | 0.6 |

Area means below 70 deg: 1.18 (ensemble) vs 1.19 (blend). So the change is a redistribution on the maria, not a global shift.

## 6. Limits

1. Nine landing sites. Every weight, correction and s0 rests on them, and Apollo 17 is half the stations. Sites as weighting units would give other weights (not pre-registered, not run).
2. Chang'e-6 is one point. The improvement there is real for this point, but one far-side mare site cannot establish skill on the far side.
3. Poleward of 65 deg only WAC (to 70), Clementine and LP remain. Poleward of 70 deg only Clementine and LP: the ensemble has values there, but they rest on the two weakest products. The He-3 model masks above 70 deg anyway.
4. Sigma is calibrated on near-side equatorial stations. It is wider in highlands than the scatter between products would suggest (s0 dominates), and it says nothing about systematic far-side or high-latitude error.
5. The Yang 2023 licence is not stated, and its Chang'e-5 training status is unclear (section 1). Clementine has a gap at the Chang'e-5 lander. CF is not a TiO2 measurement and gets about 3% of the weight.
6. The ensemble is not yet an He-3 input. Swapping it in changes the He-3 fit and needs its own pre-registered test (LHA-1.3, rule 9 of the pre-registration). A natural test is the Chang'e-6 He-3 residual with the ensemble TiO2: about 3.9 instead of 6.1 wt%.

## 7. Housekeeping

- Raw downloads, peak about 9 GB, all deleted after use. Only the 84 MB Diviner CF file remains in `data/raw/tio2_alt/`.
- Total transfer:
  - Clementine bands 1 and 2: 6.0 GB, by byte range.
  - Yang .ovr files: 9 x 1.5 GB, one at a time.
  - Zhang: 49 GB streamed, never stored.
  - Kaguya MI 414 nm overview: 2 GB, downloaded and deleted, not used.
- `tio2_fetch.py` reproduces every download.
- One heavy process ran at a time. Rasters were processed in strips or tiles; no raster was loaded whole beyond 0.25 deg.
