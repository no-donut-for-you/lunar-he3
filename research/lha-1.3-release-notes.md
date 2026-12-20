# LHA-1.3 release text (draft, not published)

As of 2026-12-20. Status: **draft**. Source of every number: data/candidate/lha-1.3-r1/candidate.json and fine/fine.json (pipeline/candidate_lha13_r1.py), research/lha-1.3-candidate.md section 0, research/lha-1.3-review.md "R1 decision". Nothing here is live. LHA-1.2 stays live until the promotion (pipeline/promote_lha13.py) runs.

Use:
- Part A is the site text (method page "What changed in 1.3", validation table, a short "how sure" block).
- Part B is the CHANGELOG entry for the release package (pipeline/release_docs/CHANGELOG.md).
- Part C is the science sign-off.
- Part D lists the minor fixes.

Copy rules for the site: no em dashes; every headline number is given with its range; "LOSO" is written out as "leave one site out" for readers.

---

## A. Site text

### What changed in 1.3

**1. The measured values we test against changed.** LHA-1.1 and LHA-1.2 were scored against site values compiled by Slyuta et al. (2007). For six Apollo sites and Luna 20 those values are not bulk-soil means. For example, at Apollo 11 the 15.1 ppb value sits above 10 of the 11 bulk analyses of soil 10084. LHA-1.3 uses the mean of the published bulk analyses of surface and trench soils, station by station (we call it T\*v2). Luna 16 and Luna 24 stay on Slyuta's values, because no other bulk value is available. Each site now also carries its own measurement uncertainty.

| Site | Old value (Slyuta 2007) | New value (bulk-soil mean) | Uncertainty of the new value |
|---|---|---|---|
| Apollo 11 | 15.1 | 10.7 | 3.0 |
| Apollo 12 | 7.1 | 4.7 | 1.3 |
| Apollo 14 | 5.7 | 3.1 | 0.9 |
| Apollo 15 | 4.4 | 2.4 | 0.5 |
| Apollo 16 | 1.4 | 1.8 | 0.2 |
| Apollo 17 | 8.0 | 6.7 | 0.5 |
| Luna 16 | 7.9 | 7.9 (Slyuta, unchanged) | 2.2 |
| Luna 20 | 3.1 | 2.33 (Eugster et al. 1975, one bulk aliquot) | 0.7 |
| Luna 24 | 3.4 | 3.4 (Slyuta, unchanged) | 1.0 |
| Chang'e-6 (test, never fitted) | 4.42 | 4.45 | 1.3 |

All values in ppb (parts per billion by mass). Apollo 12, 14 and 15 rest on few soils or one laboratory. Chang'e-5 is shown as its published span, 3.74 to 11.2 ppb, and is not scored (see "how sure").

**2. LHA-1.2, scored on the new values.** On the method page the LHA-1.2 errors are recomputed against the new values. The map value is the LHA-1.2 point value as published, so only the truth changes:

| Site | LHA-1.2 map | Error on the old value | Error on the new value |
|---|---|---|---|
| Apollo 11 | 11.82 | -3.28 | +1.13 |
| Apollo 12 | 3.98 | -3.12 | -0.68 |
| Apollo 14 | 5.77 | +0.07 | +2.69 |
| Apollo 15 | 3.71 | -0.69 | +1.31 |
| Apollo 16 | 1.74 | +0.34 | -0.07 |
| Apollo 17 | 9.86 | +1.86 | +3.16 |
| Luna 16 | 9.83 | +1.93 | +1.93 |
| Luna 20 | 3.64 | +0.54 | +1.31 |
| Luna 24 | 5.75 | +2.35 | +2.35 |
| Chang'e-6 | 9.57 | +5.15 | +5.12 |

Why: LHA-1.2 was fitted to the old values, which were too high at the mare sites. On bulk-soil means it reads high almost everywhere.

**3. A new relation between helium-3 and titanium.** The central map is now He-3 = 1.21 + 1.00 x TiO2 (ppb, wt%). It is fitted on 63 bulk soils from 6 Apollo sites so that the slope comes from differences between sites, the scale the map works at. The relation fitted within sites (REML, He-3 = 2.29 + 0.69 x TiO2) is the declared alternative and widens the range where the two disagree.

**4. A new titanium map.** TiO2 now comes from the mean of two Kaguya Multiband Imager maps (Yang et al. 2023; Zhang et al. 2023), in place of the LROC WAC and Lunar Prospector blend. Between 65 and 70 deg, where those maps have no data, a TiO2 ensemble of six products fills the gap.

**5. What you see on the map.**
- **Mare lower, highlands about the same.** At Chang'e-6 the central value falls from 9.6 to 4.8 ppb (4.45 measured). The band there is 1.7 to 7.9 ppb, and it now contains the measurement.
- **Ranges narrower overall.**
- **Nothing above 70 deg latitude**, as before.
- The 400 m near-side detail (60 S to 60 N, 90 W to 90 E) uses the same model on the 400 m titanium maps. Its mean is 2.89 ppb. Averaged back to 0.25 deg it matches the global grid within 0.5 ppb in 99.3% of cells.

**6. Totals (top 3 m, Moon below 70 deg).**
- Central about **448 kt**, against 449 kt for LHA-1.2. Depending on which defensible relation is used, the central is **448 to 568 kt**.
- Low 172 kt, against 197 kt for LHA-1.2.
- High **1,014 kt**, against **1,254 kt** for LHA-1.2.

Low and high add up each cell's own low or high end, so they are not the range of the total. The low total depends on an assumed floor of 0.85 ppb (41 kt with no floor).

### How sure are we (short block for the method page)

- **The gain over LHA-1.2 is clear.** Scored the same way on the new values, LHA-1.3 is better on every summary: lower error when each site is left out of the fit (0.99 against 1.93 ppb), a better interval score (7.07 against 9.23), and a much smaller Chang'e-6 error (+0.37 against +5.12 ppb).
- **The gain over a refit of LHA-1.2 rests on Chang'e-6.**
  - We also refitted the LHA-1.2 formula to the new values. On the 9 Apollo and Luna sites alone, that refit scores better than LHA-1.3 at 0.25 deg (6.53 against 7.02).
  - LHA-1.3 comes out ahead (7.07 against 7.30) only because the refit's range at Chang'e-6 misses the measurement.
  - On the 400 m near-side detail, LHA-1.3 is ahead with or without Chang'e-6.
- **The titanium maps learned from these sites.** Both Kaguya titanium maps were trained by their authors on returned Apollo and Luna soils, and Zhang et al. 2023 also on Chang'e-5. So the 9 site tests are not independent for titanium, and the scores above flatter the model. Chang'e-6 is the only clean test, and it is one point. That is also why Chang'e-5 is not scored.
- **Nine sites cannot show that a 90% range is a 90% range.**
  - Without the measurement uncertainty, the map's range contains 9 of 9 sites at 0.25 deg and 8 of 9 on the 400 m detail.
  - Nine out of nine is what a 66% range and a 99% range would both often give. The site-to-site spread rests on 6 sites.
- **The Chang'e-6 range has two versions, and they differ.**
  - The map publishes **1.7 to 7.9 ppb** there.
  - To score models fairly we widen each range by the measurement's own uncertainty (1.26 ppb at Chang'e-6). That gives 1.1 to 8.6 ppb for LHA-1.3.
  - The wider interval is used only for scoring. Quote 1.7 to 7.9.
- **The total moves less than it should.** Leaving out one site at a time, the central total runs from 445 to 470 kt with the chosen relation, and from 470 to 641 kt with the alternative. Six Apollo sites do not pin a global total better than that.
- **Without the Apollo 17 orange glass.** Refitting without the volcanic orange glass soil 74220 gives the same choice and the same result: central 458 kt, 458 to 555 kt across relations. Every pass condition still holds.

---

## B. CHANGELOG entry (release package)

## LHA-1.3 (2026-12-xx), dataset version 1.3.0

Model change. LHA-1.1 and LHA-1.2 stay downloadable unchanged at https://helunar.com/downloads/lha-1.1/ and https://helunar.com/downloads/lha-1.2/ . The rules were committed before the run (decisions/log.md, 2026-12-20, "LHA-1.3 amendment R1", commit a403970; rerun d14bfcd; decision da828fe).

- **Validation truth changed to bulk-soil means (T\*v2).** LHA-1.1 and 1.2 were scored against site values compiled by Slyuta et al. (2007), not against bulk-soil means. The new value per site is the mean, station by station, of the published bulk analyses of surface and trench soils. Average rows and one analysis printed without discrimination correction are dropped. Old -> new (ppb): Apollo 11 15.1 -> 10.69, Apollo 12 7.1 -> 4.66, Apollo 14 5.7 -> 3.08, Apollo 15 4.4 -> 2.41, Apollo 16 1.4 -> 1.81, Apollo 17 8.0 -> 6.70, Luna 20 3.1 -> 2.33 (Eugster et al. 1975), Chang'e-6 4.42 -> 4.45. Luna 16 (7.9) and Luna 24 (3.4) stay on Slyuta. Each site carries sigma_truth, which `manifest.json` lists. LHA-1.2's errors are recomputed on the new values in `sites.csv`.
- **Central relation: between sites.** `he3` = 1.207 + 0.998 TiO2 (Mundlak between-site slope, REML on 63 bulk soils at 6 Apollo sites; tau 0.61 ppb). The within-site REML random-intercept relation (2.286 + 0.691 TiO2) is the declared alternative, `he3_alt_a`. It also enters the range as a structural term.
- **TiO2 input: Kaguya MI.** Mean of Yang et al. (2023) and Zhang et al. (2023), as published, sigma 1.77 wt% at 0.25 deg and 1.25 wt% in the near-side box. Between 65 and 70 deg, where MI has no data, an ensemble of six TiO2 products is used with its own sigma. `he3_quality`: 0 = MI mean, 1 = ensemble fill.
- **Range.** s^2 = tau^2 + Var(a + b T) + b^2 sigma_T^2 + s_struct^2. `he3_low` = max(0.85, c - 1.645 s) and `he3_high` = c + 1.645 s. The 0.85 ppb floor is the lowest Apollo station mean (Apollo 16 Station 11). New grid `he3_sigma`.
- **Totals for the Moon below 70 deg** (top 3 m, 1660 kg/m3): low 172,319 t, central 448,335 t, high 1,014,375 t (LHA-1.2: 197,183 / 449,487 / 1,254,153 t).
  - The central over the defensible relations runs from 448,335 t (between-site) to 567,763 t (REML), with 467,346 t for site-level OLS.
  - Leaving one site out, the central runs from 445 to 470 kt (between-site) and 470 to 641 kt (REML).
  - The low total depends on the floor (40,945 t without it).
  - Low and high are sums of cell bounds, not quantiles of the total.
- **Validation** (leave one site out, 9 sites plus Chang'e-6, interval score at alpha 0.1, scored with sigma_truth, at the 0.25 deg product):
  - LHA-1.3 7.07, LHA-1.2 9.23, LHA-1.2 form refit on T\*v2 7.30.
  - Mean over the 9 sites without Chang'e-6: LHA-1.3 7.02, refit 6.53, LHA-1.2 9.19. **The margin over the refit (0.24) comes from Chang'e-6 alone.**
  - LOSO RMSE: LHA-1.3 0.99, LHA-1.2 1.93, refit 1.28 ppb.
  - Coverage of 9: 9/9 with and without sigma_truth (near-side box: 9/9 and 8/9). Nine tests cannot show calibration.
  - Near-side box: IS 6.31.
- **Chang'e-6** (4.45 ppb, never fitted): central 4.82 ppb. The product band is [1.72, 7.92]. The scoring interval, widened by sigma_truth 1.26 ppb, is [1.09, 8.55]. LHA-1.2: 9.57 [4.59, 13.24].
- **Chang'e-5 not scored.** Zhang et al. (2023) trained on Chang'e-5 soils. The figshare release of Yang et al. (2023) used here (24081438) is the one without Chang'e-5. LHA-1.3 reads 6.00 ppb against the published span 3.74 to 11.2.
- **TiO2 caveat.** Both MI maps were trained by their producers on returned Apollo and Luna soils. The leave-one-site-out scores are therefore not out of sample for TiO2. Chang'e-6 is the only clean test.
- **Sensitivity without the Shorty glass** (Apollo 17 orange soil 74220 out of the fit): same input chosen and every pass condition met. IS 7.15 against 7.30 (refit) and 9.23 (LHA-1.2). Central 457,521 t, range over relations 457,521 to 555,228 t.
- **Fine near-side product recomputed** (`fine/he3_fine*.tif`, 400 m, 60 S to 60 N, 90 W to 90 E, tiles z4 to z6). It uses the same model on the 400 m MI mean. Averaged back to 0.25 deg it differs from the grid by -0.005 ppb on average, with 99.3% of cells within 0.5 ppb. It has no `he3_fine_alt_a`.
- **No data above 70 deg**, unchanged.

---

## C. Science sign-off (short, for the method page and the release README)

LHA-1.3 replaces LHA-1.2 because it passes a gate committed before the run, against LHA-1.2 and a refit of LHA-1.2 on the same truth. Both reviewers reproduced the result. Four limits come with it:

1. **"Better than a refit of LHA-1.2" rests on one site at map scale.** At 0.25 deg the refit is better on the 9 leave-one-site-out sites (6.53 against 7.02). Chang'e-6 settles both the input choice and the margin of 0.24. A paired bootstrap against the refit wins in 59% of resamples. What holds without Chang'e-6: LHA-1.3 is much better than LHA-1.2, and better than the refit in the near-side box (6.18 against 6.53).
2. **The leave-one-site-out scores are not out of sample for TiO2.** The MI maps (Yang 2023, Zhang 2023) were trained on Apollo and Luna soils, and Zhang 2023 on Chang'e-5 too. The LOSO RMSE of 0.99 ppb and the 9/9 coverage are optimistic.
3. **Coverage of 9 cannot show calibration.** Without sigma_truth: 9/9 at 0.25 deg and 8/9 in the near-side box. tau rests on 4 degrees of freedom. Every interval covers, so the interval score ranks band widths.
4. **The inventory range is narrow for 6 Apollo sites.** Leave-one-site-out central totals run 445 to 470 kt (between-site) and 470 to 641 kt (REML). The low total depends on the floor. Low and high are summed cell bounds.

---

## D. Minor fixes and notes (release README, "Notes")

- **WAC censoring.** LROC WAC TiO2 values of exactly 1.0 wt% (the producers' value below the 2 wt% detection limit) are treated as no data in the TiO2 ensemble. They are 74% of valid WAC pixels in the near-side box and 79% globally. WAC is no longer a direct He-3 input.
- **File name.** The new He rows are in `data/calibration/sources/he_r1_bern_eugster.csv`; the R1 rules called it `he_bern_r1.csv`.
- **Re-imputation.** The added Bern rows change the Apollo 16 mission ratio used for ratio-imputed rows. Apollo 16 moves from 1.82 to 1.81 ppb.
- **Chang'e rows in the replicate CV.** They enter cv_rep (0.105 with them, 0.097 without). No score changes.
- **Apollo 14 Clementine co-registration failed** (53 km, peak quality 9.4). Its disc was enlarged by rule. A rerun with offset 0 changes no output. Clementine enters only the ensemble.
- **Next amendment (not in 1.3):** deduplicate same-lab rows split across papers (Eberhardt 1974 against Eugster 1977; 74220,47 in Hintenberger 1973 and 1974). Without the 1974 rows the verdict does not change (IS 7.12 against 7.30). Add a peak-quality threshold to rule 13.
- **The optional methodology wording fix** (lines 87, 147, 165: Slyuta's values compiled, not bulk; "11 bulk analyses, 11.8" dropped; 17.9 ppb printed without discrimination correction) is folded into the 1.3 method page.
