# Changelog

## $version ($date), dataset version $cff_version

Files and documentation only; the model, its coefficients and every value are unchanged.

- **Cloud Optimized GeoTIFFs.** Every GeoTIFF is now a COG with internal overviews and its title, units and licence in its tags. Same values as dataset 1.2.0; the checksums changed.
- **More layers.** The ground layers of the atlas are in the release: `rocks`, `workable10`, `workable5`, `slope_median`, `regolith`, `regolith_nearest`. The 400 m near-side He-3 is downloadable as `fine/he3_fine.tif`, `fine/he3_fine_low.tif`, `fine/he3_fine_high.tif` and `fine/he3_fine_quality.tif` (outside the zip for their size).
- **sites.csv.** Every measured site with its published values and sources, the map at the point and in its cell, the leave-one-out prediction and the result.
- **One way to count Chang'e-5.** One site with two published values that disagree ($ce5_low and $ce5_high ppb): counted once and not scored until a third measurement settles it. Coverage is $loo_cal calibration sites (leave-one-out), Chang'e-6 outside. The publish gate below scored Chang'e-5 as a span, as fixed in advance; that score is kept as computed.
- **What the range means.** In the leave-one-out test $loo_cal measured landing sites fell inside it: roughly a 3 in 4 chance, not a 90% interval.
- **Corrected.** The site said the model code was in an open pipeline. It is not public yet; it will be published with the decision log, with a DOI for each release.

## $version ($date), dataset version 1.2.0

Model change. The previous version, LHA-1.1, stays downloadable unchanged at https://helunar.com/downloads/lha-1.1/ . The rules below were written down before the run (decisions/log.md, 2026-12-20, amendment R1b) and the release gate was fixed in advance.

- **Central model B, no fluence term.** `he3` is now B: $central (TiO2 only), the fit with the smaller out-of-sample error: leave-one-out RMSE 2.76 ppb against 3.34 ppb for A. The LHA-1.1 central A, with the solar-wind fluence term, is kept as the declared alternative: $alt_a. B has no latitude term, so it assumes He-3 retention does not fall with latitude between 26 deg (the highest sample site) and 70 deg; no sample tests that.
- **Width rule.** w = $widen ppb, the larger of the two leave-one-out errors (A and B), plus up to 1 ppb in proportion to the Lunar Prospector share. `he3_low` = min(A, max($floor, min(A, B, C) - w)), `he3_high` = max(A, B, C) + w, so the range always contains A.
- **Floor $floor ppb, with $floor_alt ppb as the stated alternative.** The low bound no longer stops at 0. $floor ppb = the lowest site value (Apollo 16, 1.4 ppb, Slyuta et al. 2007) x the lowest ratio of a single bulk analysis to its site mean (Chang'e-5, 2.53 / 3.74, Li, J. et al. 2023). It is an assumption, not a measurement: the low bound sits at the floor on $floor_area of the area below $maxlat deg and the floor makes up $floor_share of the low total. With the Chang'e-5 mean of both studies the floor would be $floor_alt ppb (low total $low_alt t instead of $tonnes_low t; without any floor $low_nofloor t). Chang'e-6, a test site, is one of the ratios compared for the floor.
- **No data above $maxlat deg.** Every He-3 layer (central, low, high, alt A, quality, fine) is NaN poleward of $maxlat deg in the GeoTIFFs, grids, COGs and tiles. In LHA-1.1 only the tiles were masked. `he3_quality` code 2 is gone. No polar layer: the 2015 to 2026 literature has no peer-reviewed number for He retention in cold polar regolith usable as a bound.
- **Totals for the Moon below $maxlat deg.** Top 3 m at 1660 kg/m3: low $tonnes_low t, central $tonnes t, high $tonnes_high t; alternative A $tonnes_alt_a t. LHA-1.1 below $maxlat deg was 66,632 / 419,273 / 1,254,139 t (whole Moon 66,632 / 423,327 / 1,323,902 t).
- **Validation, nested leave-one-out.** Each calibration site predicted by a fit without it: $loo_cal calibration sites inside the range; Chang'e-6 is outside. For the gate only, Chang'e-5 counted as the span $ce5_low to $ce5_high ppb (inside); since 1.2.1 it is not scored elsewhere. Mean interval score (alpha 0.1) $score against $score11 for LHA-1.1 under the same counting; on the old 12-test counting $score12 against $score12_11 (independent $ind12). In sample the nine calibration sites are $cal_in inside (Apollo 11 tight: high $a11_high ppb against 15.1 measured). Both gate conditions held.
- **Fine near-side product recomputed.** `he3_fine` (400 m, 60 S to 60 N, 90 W to 90 E, tiles z4 to z6) uses the same $version rule; new COG `he3_fine_alt_a`. Averaged back to 0.25 deg it matches the grid within the stated 0.25 ppb tolerance.
- **Not adopted.** A narrower band (w = leave-one-out error of B alone) scored worse. A range built from the TiO2 input error (rule R2) is not settled either way; it is retested with soil-matched TiO2 in LHA-1.3.

## LHA-1.1.1 (2026-12-20)

Documentation only. Model LHA-1.1, GeoTIFFs and grids unchanged (same checksums).

- **Chang'e-5 corrected.** The LHA-1.1 README and changelog said the map reads about 2.2 times high at both held-out sites. That holds at Chang'e-6 only (4.42 ppb measured, 9.9 ppb on the map). At Chang'e-5 the map's 8.3 ppb lies between the two published measurements, 3.74 ppb (Li, J. et al. 2023, doi:10.1038/s43247-023-00937-9) and 11.2 ppb (Zhang, X. et al. 2024, doi:10.1016/j.epsl.2024.118725), as the method page says.
- **Site values against single cells.** The README now says that site values in the manifest are the model at the landing point with TiO2 averaged over 3 x 3 cells of the 0.0625 deg composite, and can differ from the single 0.25 deg GeoTIFF cell (Apollo 11: 11.07 against 10.77 ppb).

## LHA-1.1 (2026-12-19)

- **Calibration on the map's own inputs.** Calibrations A and B are refitted by least squares on the nine Slyuta et al. (2007) site values, using the TiO2 the map itself reads at each station (mean of the 3 x 3 cells of the 0.0625 deg TiO2 composite). LHA-1.0 used idealised Lunar Sourcebook site TiO2, so its quoted statistics did not describe the map.
- **Below the WAC detection limit, Lunar Prospector.** LROC WAC TiO2 sets everything under 2 wt% to 1 wt%. That placeholder is no longer read as data: below 2.5 wt% the map blends linearly to Lunar Prospector GRS TiO2 (Prettyman et al. 2006), fully LP at 1.5 wt% and below. The LP bins are blurred (Gaussian sigma 2 deg) and interpolated, and the blend weight is blurred (sigma 0.25 deg), so there are no blocks or hard edges. New grid `he3_quality`; the range is widened by up to 1 ppb in proportion to the LP share.
- **Magnetotail shielding from Hapgood (2007).** The Moon spends about 4.5 of 29.53 days in the magnetotail around full Moon and meets the plasma sheet for about 25 h of that time, so the tail blocks about 77% of the flux while the Moon is inside it. With the sun-angle weighting this gives the near-side centre 0.65 of the far-side fluence (LHA-1.0: 0.41).
- **Mask above 70 deg.** He-3 tiles and images are transparent poleward of 70 deg, where the model is not constrained. Grids keep the values; manifest entries carry `maskAboveLat: 70`.
- **New fit statistics (n = 9).** A: R2 0.612, RMSE 2.368 ppb, leave-one-out RMSE 3.34 ppb. B: R2 0.739, RMSE 1.944 ppb, leave-one-out RMSE 2.763 ppb. C (Ding et al. 2023, not refitted): R2 0.648, RMSE 2.256 ppb. Range widening = leave-one-out RMSE of A = 3.34 ppb.
- **Independent checks.** Chang'e-5 (3.74 ppb, Li, J. et al. 2023, doi:10.1038/s43247-023-00937-9) and Chang'e-6 (4.42 ppb, Zhang, X.-H. et al. 2026, doi:10.1038/s41561-026-02042-w) are listed in the manifest validation with `independent: true`; the map reads about 2.2 times high at Chang'e-6 (corrected in LHA-1.1.1: at Chang'e-5 it lies between the two published values, see below). A soil-maturity (OMAT) predictor was tested and not adopted (leave-one-out error did not improve).
- **Inventory.** Top 3 m at 1660 kg/m3: low 66,632 t, central 423,327 t, high 1,323,902 t (LHA-1.0 central: about 1.0 million t); intercept sensitivity 240,697 to 685,123 t. The manifest also carries the shares above 70 deg and in low-titanium cells.
- **Second Chang'e-5 measurement and TiO2 counterfactuals.** Chang'e-5 validation now carries `measuredLow`/`measuredHigh` (3.74 ppb, Li, J. et al. 2023; 11.2 ppb, Zhang, X. et al. 2024) and both sites carry a `counterfactual` with the measured soil TiO2.

## LHA-1.0 (2026-12-19)

First release: Fa and Jin type model, coefficients fitted on Lunar Sourcebook site TiO2, LROC WAC TiO2 as input everywhere it exists.
