# LHA-1.3 plan: what a per-sample calibration can buy

As of 2026-12-20. Author: data agent. Status: **research only, step 1 of LHA-1.3**. Nothing in data/grids, tiles, cog, release, web or content changed. Dataset: `data/calibration/` (README there). Code: `pipeline/calibration_samples.py`, `pipeline/calibration_analysis.py`. All numbers below are in `data/calibration/analysis.json`. The analyses were pre-registered in decisions/log.md ("LHA-1.3 step 1") before any per-sample value was compiled; the outcome is a separate entry. Analysis (c), the TiO2 map ensemble, belongs to another agent (data/tio2/, research/tio2-ensemble.md, not written yet when this was finished); here the live LHA-1.2 TiO2 blend is used.

## 1. The dataset

- **685 helium analyses, 106 samples or core sections, 32 papers**, every row with the URL opened, page and table. Bulk, size fractions, core sections, duplicates and mineral separates are separate rows.
- **104 bulk samples with He-3**:
  - Apollo 11: 3. Apollo 12: 3. Apollo 14: 1.
  - Apollo 15: 20, of them 16 drill-core sections.
  - Apollo 16: 29 surface and trench soils plus 114 drill-core sections.
  - Apollo 17: 37, of them 11 drive-tube sections.
  - Luna 24: 5 core levels. Chang'e-5: 2 scoops (Li 2023, Zhang 2024). Chang'e-6: 1 scoop.
- **62 samples have their own TiO2 and Is/FeO** (Handbook of Lunar Soils, Morris et al. 1983). All 62 are from 6 Apollo sites.
- Station coordinates are in `data/calibration/stations.csv` (62 stations). Apollo 17 comes from Haase et al. 2019 (about 50 m). Apollo 15 and 16 are placed on named features (0.5 to 1.5 km).
- **Gaps:**
  - No per-sample helium for Luna 16 or Luna 20. The papers are in Elsevier journals the tools could not open, so Slyuta 2007 stays the truth there.
  - Apollo 12 and 14 are thin: the Proc. LSC 3 papers are not on ADS.
  - "Every published sample" is not reached. The missing papers are listed in the README.

## 2. Findings

### (a) He-3 against sample TiO2, and maturity

Per-sample fit (62 samples, 6 sites, leave-one-site-out = LOSO):

| Model | Coefficients | LOSO RMSE (ppb) | Maturity term, 95% site bootstrap | Significant under the rule? |
|---|---|---|---|---|
| M0: a + b TiO2 | 1.70 + 0.82 T | 2.28 | | |
| M1: + c Is/FeO | c = 0.048 | 2.12 | 0.018 to 0.088 | no (LOSO gain 0.17 < 0.3) |
| M2: a + b T + c T x Is/FeO | 1.20 + 0.32 T + 0.0138 T x Is/FeO | **1.40** | 0.012 to 0.036 | **yes** (gain 0.88) |

- **Maturity matters in the samples.** With about 60 points, a titanium-times-maturity term (the form Jordan 1989 proposed) passes both tests.
- It is fragile, for three reasons:
  - It rests on 6 sites.
  - With Luna 24 added, using chemistry from neighbouring core levels, it fails (M2 LOSO 2.78).
  - Most of its gain comes from the Shorty crater pyroclastic glass (74220: 8.8 wt% TiO2, Is/FeO 1, 0.63 ppb). Without those samples (exploratory) the gain falls to 0.33 ppb.
- Read plainly, much of what "maturity" catches is high-titanium glass that holds no helium, rather than a smooth exposure effect.
- **The per-sample slope is about half the site-level slope:** 0.82 ppb per wt% against 1.43 in LHA-1.2. Samples of one site span titanium and helium together (Apollo 17: 1.4 to 10 wt%). The site-level fit leans on two high-titanium sites whose Slyuta values are high.

### (b) How much is irreducible at 7.6 km

| Level (pooled SD) | ppb | groups |
|---|---|---|
| Same sample, different analyses | 1.27 (median CV 11%) | 25 samples |
| Samples within one 0.25 deg cell | 1.40 | 12 cells |
| Within one cell, after M0 | 1.63 | 10 cells |
| Within one landing site | 1.71 | 6 sites |

- A single soil differs from its 7.6 km cell mean by about 1.4 ppb SD, roughly 30 to 50% at typical values. Most of that is already present between replicate analyses of the same soil (aliquot size, fines content, lab).
- No cell-scale map can predict a single soil better than about ±1.4 ppb.
- The site truths are uncertain too: about 1.4 ppb divided by the square root of the sample count. Over the 9 sites (Apollo 14 has 1 sample, Luna 16 and 20 have one value each), that is about **0.9 ppb RMS**. A LOSO RMSE much below about 1 ppb cannot be demonstrated with these sites.

### (c) Map TiO2 at the stations (live blend only; the ensemble is the other agent's)

- The live blend reads **+1.07 wt% high on average at the 9 sites, RMSE 1.54 wt%**.
- A linear bias correction fitted on 49 stations (T_true = -0.44 + 1.03 T_map) gives a LOSO RMSE of 1.41 wt%, a small gain.
- It does not fix Chang'e-6: 6.1 wt% becomes 5.85, against 2.7 measured. A single linear correction cannot see ejecta dilution.
- Whether the product ensemble does better is for research/tio2-ensemble.md.

### (d) Projected LHA-1.3 error

All candidates are scored against the same truth: the per-sample site mean (Slyuta for Luna 16 and 20), 9 sites, by LOSO with every fit refitted.

| Candidate | LOSO RMSE (ppb) | median abs. error | 2 in 3 / 9 in 10 half-width (ppb) | Chang'e-6 (meas. 4.45) | Chang'e-5 (span 3.7 to 11.2) |
|---|---|---|---|---|---|
| D0 = LHA-1.2 as published (fit to Slyuta) | 2.49 (2.76 vs Slyuta) | 28% | 1.9 / 3.4 | 9.57 (2.2x) | 10.54, inside |
| D1 = B refitted on per-sample site means | 1.70 | 16% | 1.6 / 2.9 | 6.79 (1.5x) | 7.39, inside |
| **D2 = per-sample slope, station-corrected map TiO2** | **1.32** | 22% | **1.4 / 2.2** | **6.53 (1.5x)** | 7.10, inside |
| D2 with true (sample) TiO2 | 1.78 | 30% | 1.9 / 2.8 | 3.93 | 5.82 |
| D3 = M2 with orbital maturity (OMAT) | 2.84 | 22% | 1.1 / 3.0 | 8.00 | 7.61 |

Sensitivity runs:
- Surface and trench only: D0 2.15, D1 1.20, D2 1.16.
- Without the pyroclastic glass (exploratory): D2 0.90.
- Without imputed ratios: unchanged.

What the table says:
- **D2 meets the pre-registered gain threshold.** It is 47% below D0 on the same truth, and Chang'e-6 improves from +5.1 to +2.1 ppb.
- **Maturity from orbit makes it worse.** D3 puts Apollo 11 8 ppb too high: OMAT reads very "mature" (0.079) on dark, titanium-rich soil, so the orbital index does not stand in for Is/FeO across compositions.
- **Perfect TiO2 would not help at site scale.** D2 with sample TiO2 (1.78) is not better than D2 on the map (1.32): once the calibration uses per-sample data, the remaining site error is not mainly the TiO2 input. The error budget sqrt(1.78² + (0.82 σT)²) gives 2.2 ppb at today's TiO2 error and 1.8 at σT = 0.
- **Much of the D0 to D1 gain is the change of truth, not the model.** The per-sample means are 35 to 45% below Slyuta's "most representative" values at Apollo 11 (9.8 vs 15.1), 12 (4.7 vs 7.1), 14 (3.1 vs 5.7) and 17 (4.4 vs 8.0). Neither is proven to be the 3 m regolith value. The per-sample mean is reproducible and auditable; Slyuta's selection is not documented. This choice moves mare values by a third.

## 3. Realistic accuracy gain

- **At landing sites:** LOSO error from about 2.5 to about 1.3 ppb, roughly 45% lower. Median relative error goes from 28% to about 20%.
- **Range:** half-widths of about 1.4 ppb (2 in 3) and 2.2 ppb (9 in 10), against today's 3.34 ppb plus the A/B/C envelope. On these 9 sites the range could be about half as wide with the same coverage.
- **Chang'e-6:** from 2.2x to about 1.5x the measured value.
- **Floor:** about 1 ppb of the 1.3 is noise in the site truths themselves. Gains below about 1 ppb cannot be shown until more sites have many samples.
- **What changes on the map (D2 central ≈ 1.34 + 0.85 T_map):**
  - Mare cells at 4 wt% or more (7% of the area): about 32% lower.
  - Highlands: slightly higher (crossover at 0.9 wt%).
  - Central total below 70 deg: about 7% lower, around 418,000 t instead of 449,000 t.

## 4. What stays impossible from orbit

- **Maturity across compositions.** OMAT cannot stand in for Is/FeO from mare to highland (D3).
- **Glass versus ilmenite.** Titanium in pyroclastic glass holds almost no helium: Shorty glass 0.02 to 0.9 ppb at 8 to 9 wt% TiO2. The map can only flag dark mantle deposits, not grade them.
- **Sub-cell scatter.** About 1.4 ppb between soils within one 7.6 km cell, half of it already between replicate analyses.
- **Ejecta dilution on the far side.** Chang'e-6 still reads 1.5x high. A station-fitted linear correction cannot see it; a mixing term would need far-side samples to fit.
- **Handling loss and in-situ depth profile.** Not visible from orbit.
- **The poles.** Nothing new here.

## 5. LHA-1.3 build plan

1. **Close the data gaps before building.** Each item is a transcription job, not a model change.
   - Luna 16 and Luna 20 per-sample helium: Heymann 1972, Eugster 1973, Schultz 1973, Kaiser 1972. These need library access by the owner.
   - Apollo 14 and 12 from Proc. LSC 3 (Bogard and Nyquist 1972, Kirsten 1972, Heymann 1972, Eberhardt 1972).
   - Eugster 1981 (74001/2) and Bogard et al. 1973 (EPSL drill cores).
   - TiO2 for 10087, 65510, 70051, 75120.
   - Rerun `calibration_samples samples` and `calibration_analysis`. If Luna 16 or 20 stay without per-sample data, keep Slyuta there and say so.
2. **Pre-register LHA-1.3 (own commit, before the run):**
   - **Truth:** the per-sample site mean. Report the station-weighted mean and Slyuta as sensitivities.
   - **Central:** D2, He-3 = a + b · T_corr.
     - a and b come from per-sample bulk soils with their own TiO2 (proxy chemistry excluded).
     - T_corr is the TiO2 ensemble if research/tio2-ensemble.md shows a lower station LOSO than the linear correction (1.41 wt%), else the linear station correction.
     - No maturity term: D3 failed.
     - Keep alternative A as a layer if the gate is not worse with it in the envelope.
   - **Width:** the LOSO residual quantiles of D2, at 2 in 3 and 9 in 10, with the Lunar Prospector term. The published band uses the 9 in 10 width.
   - **Floor:** rederived from per-sample data. Apollo 16 lowest mature surface soil over the site mean, excluding immature trench bottoms. Report the 61220 trench-bottom value (0.38 ppb) as the lower sensitivity.
   - **Quality flags:** a pyroclastic flag from a published dark mantle deposit map. On these cells "He from TiO2 overestimates; Shorty glass holds under 1 ppb".
   - **Unchanged:** the 45 to 70 deg latitude note and nothing above 70 deg.
   - **Gate:** the mean interval score on the 11 tests (Chang'e-5 as a span), against LHA-1.2 scored on the same new truth. It must not be worse. All 9 sites must stay inside the published range, and Chang'e-6 must not be worse.
3. **Build** as a candidate in data/candidate/lha-1.3/, as for 1.2: 0.25 deg plus the fine nearside. Science review with geochemistry, statistics and a skeptic. The skeptic must attack the truth change (section 2d), because it moves mare values by a third.
4. **Release** only after the gate and the review. All locales, the method page (new calibration table: 104 samples instead of 9 site values), the release README and CHANGELOG, place pages and scoreboard comparison, one version.

## 6. Risks

1. The gain comes partly from redefining the target values. A reviewer could argue Slyuta's selection is closer to undisturbed regolith; per-sample means include cores and immature soils.
2. Six to seven sites carry the per-sample fit; Apollo 16 dominates the sample count, and Apollo 14 has a single soil.
3. Apollo 15 and 16 station positions are approximate (0.5 to 1.5 km), so the station-level bias correction is too.
4. Handbook chemistry was read from OCR text. It was spot-checked on 5 sheets, not all of them.
5. The maturity result flips with one site's proxy chemistry; it should not be used to justify any maturity layer.
