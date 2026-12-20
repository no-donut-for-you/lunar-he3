## $version ($date), dataset version $cff_version

Model change. LHA-1.1 and LHA-1.2 stay downloadable unchanged at https://helunar.com/downloads/lha-1.1/ and https://helunar.com/downloads/lha-1.2/ . The rules were committed before the run (decisions/log.md, 2026-12-20, "LHA-1.3 amendment R1", commit a403970); the gate and the review are in research/lha-1.3-candidate.md and research/lha-1.3-review.md.

- **Validation truth changed to bulk-soil means (T\*v2).** LHA-1.1 and 1.2 were scored against site values compiled by Slyuta et al. (2007), not bulk-soil means. The new value per site is the mean, station by station, of the published bulk analyses of surface and trench soils (average rows and one analysis without discrimination correction dropped). Luna 16 and Luna 24 stay on Slyuta. Per site, old -> new, with sigma_truth (ppb):

| Site | Old | New | sigma_truth |
|---|---|---|---|
$truth_rows

- **Central relation between sites.** `he3` = $central (REML on 63 bulk soils at 6 Apollo sites, slope from differences between sites). Declared alternative, layer `he3_alt_a`: $alt.
- **TiO2 input:** $tio2. `he3_quality`: 0 = MI mean, 1 = ensemble.
- **Range.** $bounds. New layer `he3_sigma`. Floor $floor ppb, the lowest Apollo station mean.
- **Totals for the Moon below $maxlat deg** (top 3 m, 1660 kg/m3): low $tonnes_low t, central $tonnes t, high $tonnes_high t (LHA-1.2: $prev_low / $prev / $prev_high t).
  - The central over the defensible relations runs from $range_lo to $range_hi t.
  - Leaving one site out, it runs $loso_b t (between-site) and $loso_r t (REML).
  - The low total depends on the floor ($low_nofloor t without it).
  - Low and high are sums of cell bounds, not quantiles of the total.
- **Validation** (leave one site out, 9 sites plus Chang'e-6, interval score at alpha 0.1 with sigma_truth, 0.25 deg product):
  - $version $is10, LHA-1.2 $is_l12, LHA-1.2 form refit on T\*v2 $is_rf.
  - On the 9 sites without Chang'e-6: $is9, $is9_l12 and $is9_rf. **The margin over the refit ($margin) comes from Chang'e-6 alone.**
  - LOSO RMSE $rmse ppb (LHA-1.2 $rmse_l12, refit $rmse_rf).
  - Coverage of 9: $cov with sigma_truth, $cov_ns without (near-side box $cov_fine_ns). Nine tests cannot show calibration.
  - Near-side box: IS $is_fine, $is9_fine on the 9 sites.
- **Chang'e-6** (4.45 ppb, never fitted): central $ce6 ppb, product band $ce6_band. The scoring interval, widened by sigma_truth $ce6_sig ppb, is $ce6_score. LHA-1.2: $ce6_l12.
- **Chang'e-5 not scored.** $tio2_caveat. The map reads $ce5 ppb against the published span 3.74 to 11.2.
- **Without the Shorty glass** (Apollo 17 orange soil 74220 out of the fit): same input chosen, every pass condition met. IS $shorty_is; central $shorty.
- **Fine near-side product recomputed** (`fine/he3_fine*.tif`, 400 m, 60 S to 60 N, 90 W to 90 E): same model on the 400 m MI mean, mean $fine_mean ppb. New `fine/he3_fine_sigma.tif`; `he3_fine_alt_a` is gone.
- **Minor.**
  - WAC TiO2 1.0 wt% (the censoring value) is no data in the TiO2 ensemble: 74% of valid WAC pixels in the near-side box, 79% globally.
  - Re-imputation with the Bern rows moves Apollo 16 from 1.82 to 1.81 ppb.
  - The Chang'e rows in the replicate CV change no score.
  - The Apollo 14 Clementine co-registration failed (53 km). A rerun with offset 0 changes no output.
