# Changelog

## $release ($date)

Documentation only. Model $version, GeoTIFFs and grids unchanged (same checksums).

- **Chang'e-5 corrected.** The $version README and changelog said the map reads about 2.2 times high at both held-out sites. That holds at Chang'e-6 only ($ce6 ppb measured, $ce6_map ppb on the map). At Chang'e-5 the map's $ce5_map ppb lies between the two published measurements, $ce5_low ppb (Li, J. et al. 2023, doi:10.1038/s43247-023-00937-9) and $ce5_high ppb (Zhang, X. et al. 2024, doi:10.1016/j.epsl.2024.118725), as the method page says.
- **Site values against single cells.** The README now says that site values in the manifest are the model at the landing point with TiO2 averaged over 3 x 3 cells of the 0.0625 deg composite, and can differ from the single 0.25 deg GeoTIFF cell (Apollo 11: $a11_map against $a11_cell ppb).

## $version ($model_date)

- **Calibration on the map's own inputs.** Calibrations A and B are refitted by least squares on the nine Slyuta et al. (2007) site values, using the TiO2 the map itself reads at each station (mean of the 3 x 3 cells of the 0.0625 deg TiO2 composite). LHA-1.0 used idealised Lunar Sourcebook site TiO2, so its quoted statistics did not describe the map.
- **Below the WAC detection limit, Lunar Prospector.** LROC WAC TiO2 sets everything under 2 wt% to 1 wt%. That placeholder is no longer read as data: below 2.5 wt% the map blends linearly to Lunar Prospector GRS TiO2 (Prettyman et al. 2006), fully LP at 1.5 wt% and below. The LP bins are blurred (Gaussian sigma 2 deg) and interpolated, and the blend weight is blurred (sigma 0.25 deg), so there are no blocks or hard edges. New grid `he3_quality`; the range is widened by up to 1 ppb in proportion to the LP share.
- **Magnetotail shielding from Hapgood (2007).** The Moon spends about 4.5 of 29.53 days in the magnetotail around full Moon and meets the plasma sheet for about 25 h of that time, so the tail blocks about 77% of the flux while the Moon is inside it. With the sun-angle weighting this gives the near-side centre $nearside of the far-side fluence (LHA-1.0: 0.41).
- **Mask above 70 deg.** He-3 tiles and images are transparent poleward of 70 deg, where the model is not constrained. Grids keep the values; manifest entries carry `maskAboveLat: 70`.
- **New fit statistics (n = 9).** A: $fit_a. B: $fit_b. C (Ding et al. 2023, not refitted): $fit_c. Range widening = leave-one-out RMSE of A = $widen ppb.
- **Independent checks.** Chang'e-5 (3.74 ppb, Li, J. et al. 2023, doi:10.1038/s43247-023-00937-9) and Chang'e-6 (4.42 ppb, Zhang, X.-H. et al. 2026, doi:10.1038/s41561-026-02042-w) are listed in the manifest validation with `independent: true`; the map reads about 2.2 times high at Chang'e-6 (corrected in $release: at Chang'e-5 it lies between the two published values, see below). A soil-maturity (OMAT) predictor was tested and not adopted (leave-one-out error did not improve).
- **Inventory.** Top 3 m at 1660 kg/m3: low $tonnes_low t, central $tonnes t, high $tonnes_high t (LHA-1.0 central: about 1.0 million t); intercept sensitivity $sens_low to $sens_high t. The manifest also carries the shares above 70 deg and in low-titanium cells.
- **Second Chang'e-5 measurement and TiO2 counterfactuals.** Chang'e-5 validation now carries `measuredLow`/`measuredHigh` (3.74 ppb, Li, J. et al. 2023; $ce5_high ppb, Zhang, X. et al. 2024) and both sites carry a `counterfactual` with the measured soil TiO2.

## LHA-1.0 (2026-12-19)

First release: Fa and Jin type model, coefficients fitted on Lunar Sourcebook site TiO2, LROC WAC TiO2 as input everywhere it exists.
