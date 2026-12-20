# LHA-1.3 candidate (not published)

As of 2026-12-20. Author: data agent. Status: **candidate only**. Nothing in data/grids, tiles, cog, release, web or content changed.

**Section 0 is the amendment R1 rerun** (rules: decisions/log.md, "LHA-1.3 amendment R1", committed alone in a403970 before the run). Sections 1 to 5 describe the first candidate (pipeline/candidate_lha13.py, data/candidate/lha-1.3/), which the science lead held (research/lha-1.3-review.md). Where they disagree, section 0 and the review stand. In particular:
- Section 1: Slyuta's cited sources are Bern papers plus Luna 24; Apollo 14, 15 and Luna 16 have no cited source; Apollo 16 is special soils, Apollo 17 a valley footprint, Luna 20 not the bulk. A size-distribution estimate for 10084 gives about 9 to 13 ppb, not 8 to 10.
- Section 3: the gain was mostly the truth change, and the ensemble's edge rested on Chang'e-6.
- Section 4: the "cell" values are station-averaged LOSO predictions.

## 0. Amendment R1 rerun

- Code: `pipeline/.venv/bin/python -m pipeline.candidate_lha13_r1` (about 70 s with the release check, peak 4.1 GB), then `... candidate_lha13_r1 fine` (85 s).
- Outputs: `data/candidate/lha-1.3-r1/` holds `candidate.json` (every number below), the 0.25 deg layers of the chosen input, `tio2/` (R1 ensemble rasters, masked WAC) and `fine/` (1/76 deg nearside box).
- New rows: `data/calibration/sources/he_r1_bern_eugster.csv`, rebuilt into samples.csv. The R1 rules named this file `he_bern_r1.csv`; the content is the one the rules list. The Bern rows are 4 Apollo 16 bulk soils (Eberhardt 1976) and 70181, 74220, 74241 and 74261 (Eberhardt 1974, preliminary data). The Luna 20 row is the Eugster 1975 bulk. Eberhardt 1972 (Proc. LSC 3) is still not served by ADS.
- Release changes (research/lha-1.3-review.md, "R1 decision", required changes 1 to 8) were added after the decision. They add keys to candidate.json and change no earlier number: every value of the decision run is identical, and the layers are byte-identical.

### 0.1 Truth T\*v2

| ppb | A11 | A12 | A14 | A15 | A16 | A17 | L16 | L20 | L24 | CE-6 |
|---|---|---|---|---|---|---|---|---|---|---|
| T\*v2 | 10.69 | 4.66 | 3.08 | 2.41 | 1.81 | 6.70 | 7.9 (Slyuta) | **2.33** | 3.4 (Slyuta) | 4.45 |
| sigma_truth | 3.03 | 1.32 | 0.87 | 0.48 | 0.16 | 0.53 | 2.24 | 0.66 | 0.96 | 1.26 |
| T\* (held) | 9.75 | 4.66 | 3.08 | 2.41 | 1.82 | 6.72 | 7.9 | 3.1 | 3.4 | 4.45 |
| Old (Slyuta, LHA-1.1 and 1.2) | 15.1 | 7.1 | 5.7 | 4.4 | 1.4 | 8.0 | 7.9 | 3.1 | 3.4 | 4.42 |

- **Rows dropped by the text rule:** only 2, both 10084: the Hintenberger 1970 average row and Hohenberg 1970 (no discrimination correction). No other site has such a row.
- **Weighting:** Apollo 11 is analysis-weighted (10084: 9 analyses, 10010: 2, 10087: 1).
- **Apollo 16, 1.82 to 1.81:** the new Bern rows change the mission median 4He/3He used for ratio-imputed rows, and so the imputed values. This re-imputation alone moves Apollo 16 by -0.01 ppb.
- **sigma_truth:** pooled within-station CV 0.28, median replicate CV 0.105 (25 samples). Apollo 11 gets a wide sigma_truth (3.0 ppb) because it is one station.
  - The Chang'e rows with 2 or more analyses enter cv_rep (rule 5 does not exclude them). Without them cv_rep is 0.097 (22 samples). No score changes (reviewer rerun).
- **Thin truths:** Apollo 12, 14 and 15 are flagged.
- **Sensitivities:**
  - Apollo 11 from 10084 only: 11.43.
  - Analysis weights at every station: A16 1.84, A17 6.74.
  - Hübner 1975 lab offset: median ratio 1.33 over 5 shared Apollo 17 samples, taking A17 to 6.25.
- **Floor:** 0.85 ppb (Apollo 16 Station 11, now with 67941).

### 0.2 Relation and TiO2

- **He-3 relations, full fit, 63 soils (6 sites):**
  - Between-site (Mundlak) central: 1.21 + 0.998 T. b_within is 0.56. REML tau is 0, so tau comes from the between-site residuals (0.61 ppb).
  - REML random intercept, the structural term: 2.29 + 0.69 T.
  - Pooled OLS: 1.70 + 0.82 T.
  - Site-level OLS: 0.96 + 1.27 T.
- **Ensemble with WAC 1.0 removed.** The 1.0 wt% censoring value is 74% of the valid WAC pixels in the nearside box (76 ppd) and 79% globally (64 ppd). Both shares are in candidate.json (`tio2.wacCensoredShare`).
  - WAC now covers 7 sites (fine) or 8 sites (g4).
  - s0 with sites counted once: 0.87 fine, 1.22 g4. Station-weighted it would be 1.27 and 1.87.
  - Station coverage at ±1.645 sigma: 39/49 fine and 35/49 g4; without Apollo 17, 32/33 and 33/33.
  - LOSO site RMSE: 1.26 fine, 1.53 g4.
- **Low-Ti check (LOSO, fine / g4, against sample TiO2):**
  - Luna 24: 2.76 / 3.09 against 1.3.
  - Luna 20: 0.83 / 1.54 against 0.55.
  - Apollo 16: 0.68 / 0.92 against 0.56.
  - The ensemble still reads high at Luna 24. C-MI uses the ensemble only at 65 to 70 deg, where MI has no data, so this bias does not enter C-MI at any test site. C-MI has its own low-Ti reading (g4 / fine): Luna 24 2.48 / 2.53, Luna 20 1.22 / 1.13, Apollo 16 0.84 / 0.76 wt%. Those are not out-of-sample checks (next point).
- **C-MI is not out of sample for TiO2 (review weak point 2).** Yang 2023 and Zhang 2023 were trained by their producers on returned Apollo and Luna soils. Our LOSO removes only our own fit step, not theirs. So C-MI's LOSO RMSE (0.99) and its 9/9 coverage are optimistic. Chang'e-6 is the only clean TiO2 test.

  | Site | Yang 2023 (figshare 24081438) | Zhang 2023 | Status for C-MI |
  |---|---|---|---|
  | Apollo 11, 12, 14, 15, 16, 17 | Apollo soils in training | Apollo soils in training | in training |
  | Luna 16, 20, 24 | Luna soils in training | Luna soils in training | in training |
  | Chang'e-5 | release without Chang'e-5 (R1 rule 15) | in training | contaminated, not gated |
  | Chang'e-6 | not in training | not in training | clean |

  The producers do not list which station soils they used. We did not check this per site, so all 9 sites are counted as in training.
- **Clementine offsets against WAC:** 0.3 to 2.0 km at 8 sites. At Apollo 14 the correlation failed (53 km, peak quality 9.4), and the pre-registered rule enlarged its disc to 53 km. This affects C-ens only. A rerun with the Apollo 14 offset set to 0 changes no output (C-ens and C-MI scores and the layers identical). The next amendment adds a peak-quality threshold to rule 13.
- **Yang 2023:** figshare 24081438 is the release without Chang'e-5. Zhang 2023 trained on Chang'e-5 soils, so Chang'e-5 stays out of the gate.

### 0.3 Comparison (T\*v2, interval scores with sigma_truth)

Columns:
- LOSO RMSE covers the 9 sites.
- IS10 is the mean over 9 sites (LOSO) plus Chang'e-6, at alpha 0.1. IS9 is the same mean over the 9 sites only, without Chang'e-6.
- Coverage is of 9 sites, with sigma_truth (95% Clopper-Pearson interval 0.66 to 1 for 9/9, 0.52 to 1 for 8/9) and without it.
- Chang'e-6 shows two intervals:
  - The **scoring interval**: the product band widened by sigma_truth (1.26 ppb), used in IS.
  - The **product band**: what the map publishes at Chang'e-6.
- Inventory is the top 3 m below 70 deg, in kt: low / central / high of the between-site relation, then [the range of central totals over between-site, REML and site-level OLS].

**Global product (g4: global grid, inventory)**

| Model | LOSO RMSE | IS10 | IS9 | Coverage with / without sigma_truth | Chang'e-6 (4.45) central | scoring interval (widened by sigma_truth) | product band | Chang'e-6 IS | Inventory |
|---|---|---|---|---|---|---|---|---|---|
| LHA-1.2 (live) | 1.93 | 9.23 | 9.19 | 9/9 / 9/9 | 9.57 | [4.17, 13.79] | [4.59, 13.24] | 9.61 | 197 / 449 / 1,254 |
| LHA-1.2 form refit on T\*v2 | 1.28 | 7.30 | **6.53** | 9/9 / 9/9 | 7.51 | [4.88, 10.41] | [5.90, 9.54] | 14.26 | n/a |
| C-blend | 1.19 | **7.01** | 6.95 | 9/9 / 9/9 | 7.05 | [3.26, 10.83] | [3.88, 10.21] | 7.57 | 191 / 359 / 930 [354-506] |
| C-ens | 0.98 | 9.16 | 9.21 | 8/9 / 8/9 | 5.17 | [0.82, 9.51] | [1.34, 8.99] | 8.70 | 187 / 427 / 899 [427-553] |
| **C-MI (chosen)** | **0.99** | **7.07** | 7.02 | **9/9 / 9/9** | **4.82** | **[1.09, 8.55]** | **[1.72, 7.92]** | **7.46** | **172 / 448 / 1,014 [448-568]** |

**Fine product (nearside box; Chang'e-6 at g4)**

| Model | LOSO RMSE | IS10 | IS9 | Coverage with / without sigma_truth | Chang'e-6: as g4 |
|---|---|---|---|---|---|
| C-ens | 0.86 | 6.25 | 5.98 | 9/9 / 9/9 | 5.17, IS 8.70 |
| **C-MI (chosen)** | **1.03** | **6.31** | **6.18** | **9/9 / 8/9** | 4.82, IS 7.46; box mean 2.89 ppb |

LHA-1.2, the refit and C-blend have no fine path; their fine scores are their g4 scores. The fine box averaged back to 0.25 deg differs from the global grid by -0.005 ppb on average, with 99.3% of cells within 0.5 ppb.

**Coverage cannot show calibration (review weak point 3).** Without sigma_truth C-MI covers 9/9 at g4 and 8/9 in the fine box. A test of 9 sites cannot tell a 90% band from a 99% band: 9/9 has a 95% interval of 0.66 to 1. tau rests on 4 degrees of freedom (6 sites minus 2). Every C-MI interval covers its site, so the interval score mostly ranks band widths.

**Structural alternatives (rule 9), every input.** The central relation stays between-site because it was pre-registered (R1 rule 8) and has the lowest point error (C-MI g4 LOSO RMSE 0.99, against 1.42 for REML). The best-scoring relation, REML, gives the top of the inventory range (568 kt).

| IS10 (LOSO RMSE) | Between-site (central) | REML | Pooled OLS | Site-level OLS |
|---|---|---|---|---|
| C-MI, g4 | 7.07 (0.99) | **6.41** (1.42) | 6.89 (1.20) | 7.76 (1.68) |
| C-MI, fine | 6.31 (1.03) | **5.90** (1.40) | 6.37 (1.20) | 6.62 (1.75) |
| C-blend, g4 | 7.01 (1.19) | 6.42 (1.66) | 6.85 (1.43) | 7.74 (1.16) |
| C-ens, g4 | 9.16 (0.98) | 8.31 (1.47) | 8.94 (1.22) | 9.92 (1.70) |
| C-ens, fine | 6.25 (0.86) | 5.83 (1.29) | 6.30 (1.07) | 6.55 (1.55) |

Chang'e-6 for the C-MI alternatives (central, product band, IS): REML 4.79 [2.33, 7.24] 6.43; pooled 4.68 [1.72, 7.63] 7.21; site-level OLS 5.54 [1.82, 9.27] 8.53.

**Inventory (review weak point 4).** C-MI central 448 kt, range over relations 448 to 568 kt.
- Leave-one-site-out central totals (each fold's relation and floor on the full-fit TiO2 grid): 445 to 470 kt for the between-site relation and 470 to 641 kt for REML. Apollo 17 sets the between-site top, Apollo 16 the REML top. The Luna folds do not change the relation (it is fitted on Apollo soils only).
- That range is narrow for a relation fitted on 6 Apollo sites. It does not include TiO2 map error at scale.
- The low total depends on the floor: 172 kt with the 0.85 ppb floor, 41 kt with no floor. Without Apollo 16 the floor rises and the low total is 273 kt.
- Low and high are sums of the cell bounds, not quantiles of the total: the sum puts every cell at its own 5% or 95% end at once.

**Sensitivities for C-MI at g4** (LOSO RMSE / IS10), against LHA-1.2 and the refit:

| Sensitivity | C-MI | LHA-1.2 | Refit |
|---|---|---|---|
| Without sigma_truth | 0.99 / 5.72 | 1.93 / 8.28 | 1.28 / 7.64 |
| Absolute sigma_truth | 0.99 / 6.72 | 1.93 / 8.82 | 1.28 / 6.91 |
| Without Luna 16 and 24 | 0.55 / 6.78 | 1.68 / 8.77 | 1.39 / 7.38 |
| Old truth (Slyuta) | 2.06 / 7.22, 7/9 | 2.66 / 15.23, 7/9 | 2.85 / 19.93 |
| Hübner offset | 0.96 / 7.07 | 1.99 / 9.23 | 1.30 / 7.30 |
| Apollo 11 = 10084 only | 0.98 / 7.07 | 2.00 / 9.23 | 1.45 / 7.30 |

With the absolute sigma_truth, C-MI's lead over the refit narrows to 0.19 (6.72 against 6.91). Without sigma_truth it widens to 1.9.

**No-Shorty-glass release check (earlier rules 3 and 4; review required change 1).** The whole R1 gate is rerun in code with the Shorty glass left out of the He-3 fit set: soil 74220 (orange glass, Station 4) and the 74001/74002 core (already out as a core). The truth is unchanged. Result in candidate.json `sensitivityNoShortyGlass`:
- Fit set 62 soils. Between-site 1.16 + 1.07 T; REML 2.08 + 0.80 T.
- Choice: C-MI again (C-blend bootstrap win rate 0.635, below 0.70; lowest Chang'e-6 IS C-MI 7.60 against C-blend 7.66).
- g4: C-MI IS10 7.15 against LHA-1.2 9.23 and the refit 7.30 (margin 0.16); IS9 7.10 against the refit 6.53. Chang'e-6 5.04, IS 7.60 against 9.61. In-sample Apollo 16 2.06, Luna 20 2.47. **(a), (b), (c) pass.**
- Fine: IS10 6.25 (margin over the refit 1.05). **(a), (b), (c) pass.**
- Inventory: central 458 kt, range over relations 458 to 555 kt; low / high 175 / 1,032 kt.
- **The release is not blocked.**

### 0.4 Choice and gate (R1 items 19 to 21)

- **Choice.** C-blend has the lowest g4 IS10 (7.01), but it is lowest in only 60% of the paired bootstrap resamples, below the 70% bar. By the rule, the choice goes to the lowest Chang'e-6 IS: **C-MI** (7.46, against C-blend 7.57 and C-ens 8.70). This is weak evidence: C-MI and C-blend are tied on these tests.
- **Gate, global product (g4): PASS.**
  - (a) IS10 7.07 is below LHA-1.2 (9.23) and the refit (7.30). The margin against the refit is **0.24** (0.238, `gate.g4.marginOverRefit`).
  - (b) Chang'e-6: IS 7.46 against 9.61, error +0.37 against +5.12 ppb.
  - (c) In-sample central: Apollo 16 2.05 against 1.81 (tolerance 0.66); Luna 20 2.43 against 2.33 (tolerance 1.16).
- **Gate, fine box: PASS.**
  - (a) 6.31 against 9.23 and 7.30 (margin 0.99).
  - (b) As for g4.
  - (c) Apollo 16 1.96, Luna 20 2.34.
- **Refit fallback:** not reached. The refit would itself fail (b), with Chang'e-6 IS 14.26, and (c), with Apollo 16 in-sample at 1.10.
- **9-site means (IS9, without Chang'e-6):** at g4 the refit 6.53, C-MI 7.02, LHA-1.2 9.19. The g4 margin of 0.24 comes from Chang'e-6 alone: the refit's Chang'e-6 interval [4.88, 10.41] misses 4.45 (IS 14.26). In the fine box C-MI is ahead without Chang'e-6 too (6.18 against 6.53).
- **Inventory, stated only with its range:** central 448 kt (LHA-1.2: 449), low 172, high 1,014. Across defensible relations on the same TiO2 the central is **448 to 568 kt**; leave-one-site-out 445 to 470 kt (between-site) and 470 to 641 kt (REML). No +24% claim: the between-site central is flat against LHA-1.2.

**Result: R1 passes for both products, with C-MI. The no-Shorty-glass check passes too.**

Weak points for the sign-off (the order of research/lha-1.3-review.md, "R1 decision"):
1. **"Beats the refit" rests on one site at map scale.** At g4 the refit is better on the 9 LOSO sites (IS9 6.53 against 7.02). Chang'e-6 settles both the input choice and (a) against the refit. A paired bootstrap against the refit gives a win in 59% of resamples (reviewer check, not a rule). What holds without Chang'e-6: C-MI is much better than LHA-1.2, and better than the refit in the fine box.
2. **C-MI's LOSO is not out of sample for TiO2.** Yang 2023 and Zhang 2023 were trained on Apollo and Luna soils (table in 0.2). Chang'e-6 is the only clean TiO2 test. The LOSO RMSE of 0.99 and the 9/9 coverage are optimistic.
3. **Coverage of 9 cannot show calibration.** Without sigma_truth, g4 covers 9/9 and the fine box 8/9. tau rests on 4 df. Every C-MI interval covers, so IS ranks band widths.
4. **The inventory range is narrow for 6 Apollo sites.** Leave-one-site-out central totals run 445 to 470 kt (between-site) and 470 to 641 kt (REML). The low total depends on the floor (41 kt without it). Low and high are summed cell bounds, not quantiles of the total.
5. The choice among the inputs is a tie decided by Chang'e-6, a single point.
6. sigma_truth is large at Apollo 11 and Luna 16 and sets much of the IS there.
7. On the old truth, C-MI covers 7/9 at g4 and 5/9 fine.
8. The Apollo 14 Clementine offset failed (no effect on any output, see 0.2).

Not done in this run: review items 22 (tio2-ensemble.md lines 49 and 86) and 23 (maturity estimator). Next amendment (not blocking): same-lab deduplication (Eberhardt 1974 against Eugster 1977; 74220,47 in Hintenberger 1973 and 1974), and a rule 13 peak-quality threshold.

Release text draft: research/lha-1.3-release-notes.md. Promotion (prepared, not run): pipeline/promote_lha13.py.

## 1. Which truth (decided before the fit)

The plain per-sample site means are 35 to 45% below Slyuta et al. (2007) at Apollo 11, 12, 14 and 17. The evidence, checked one cause at a time (full reasoning in the log):

- **Not units.** Slyuta's Table 1 is ppb of 3He, described as "direct measurements". Our conversion and our ratio-derived rows are the same quantity. The Slyuta / per-sample ratio runs from 0.7 to 1.85 by site, so no constant factor explains it.
- **Not bulk vs < 1 mm.**
  - At Apollo 11, Slyuta's 15.1 ppb is above 10 of the 11 bulk analyses of 10084 (9.4 to 12.7 ppb).
  - Slyuta's own Apollo 11 source (Eberhardt 1970) has only sieve fractions and ilmenite. Any plausible size distribution of those gives about 8 to 10 ppb.
  - So 15.1 matches a fines- or ilmenite-weighted level, not a bulk value. Slyuta themselves warn that their data "frequently do not correspond to the representative requirements".
- **Which samples Slyuta used is undocumented.** No Apollo 12 or 14 bulk soil we could open reaches their values. Our Apollo 12 and 14 values come from one laboratory, which reads about 10% low at 10084: a lab offset of 10%, not 35 to 45%.
- **Cores and sample weighting** distort the plain mean, which is a footprint problem:
  - Apollo 17: 11 orange-glass core sections at 0.02 to 0.9 ppb.
  - Apollo 16: 114 drill sections.
  - Apollo 15: deep core sections.

**Chosen truth T\*.** For each station, the mean of its bulk surface and trench soils; for each site, the mean of its stations. This covers Apollo 11, 12, 14, 15, 16 and 17. Slyuta's values are kept at Luna 16 and Luna 20 (nothing else exists) and at Luna 24 (a documented whole-core average). Each model is predicted at the same stations it is scored on.

| ppb | A11 | A12 | A14 | A15 | A16 | A17 | L16 | L20 | L24 | CE-6 |
|---|---|---|---|---|---|---|---|---|---|---|
| T\* (new) | 9.75 | 4.66 | 3.08 | 2.41 | 1.82 | 6.72 | 7.9 | 3.1 | 3.4 | 4.45 |
| Slyuta (old) | 15.1 | 7.1 | 5.7 | 4.4 | 1.4 | 8.0 | 7.9 | 3.1 | 3.4 | 4.42 |

## 2. Model

- **He-3 relation.** He3 = a + b T + u_site + e, fitted by REML on 62 bulk surface and trench soils from 6 Apollo sites, each with its own Handbook TiO2. Result: a = 2.33, b = 0.688 ppb per wt%, between-site sd tau 0.78, within-site sd 1.69. The site random effect stops 6 sites from counting as 62 independent points.
- **Maturity term: rejected.**
  - In the random-effects fit, the T x Is/FeO term makes leave-one-site-out (LOSO) worse in every check: primary +2.4 ppb, without the Shorty glass +2.7, with proxy chemistry +0.4.
  - With proxy chemistry its bootstrap interval also includes 0.
  - There is still no orbital maturity input with station skill.
- **TiO2 inputs** (every correction, weight and sigma is refitted inside each LOSO fold):
  - C-blend: the LHA-1.2 blend, corrected at the stations (T = -0.44 + 1.03 T_map), sigma_T 1.74 wt%.
  - **C-ens: the TiO2 ensemble**, with its own sigma per cell.
  - C-MI: the mean of raw Yang 2023 and Zhang 2023, sigma_T 1.25 wt% (fine box) and 1.77 wt% (0.25 deg).
- **Range.** low/high = c -/+ 1.645 s, with s^2 = tau^2 + Var(a + b T) + b^2 sigma_T^2. The TiO2 sigma is propagated cell by cell, and nothing is tuned on the test sites.
- **Floor.** 0.87 ppb, the lowest Apollo station mean (Apollo 16 Station 11, North Ray).
  - With a floor of 0.38 or none at all, the T\* score is 4.73, against 4.70 with the 0.87 floor.
  - Close to LHA-1.2's assumed 0.85, but now taken from station data.
- **Local residual correction: not adopted.** Distance decay over 150 km changes LOSO RMSE by -0.03 ppb, below the 0.2 ppb rule.
- **Polar mask.** Nothing above 70 deg.

## 3. Comparison

Columns:
- LOSO RMSE covers the 9 sites.
- Interval score (IS) is the mean over 10 tests (9 sites by LOSO plus Chang'e-6), at alpha 0.1; lower is better.
- Chang'e-6 is the clean test: never fitted, and no product was trained on it.
- Chang'e-5 is not in the gate: Zhang 2023, and possibly Yang 2023, trained on Chang'e-5 soils.
- Inventory is the top 3 m below 70 deg, in thousands of tonnes.

| Model | LOSO RMSE T\* / old | IS T\* / old | Coverage 9, T\* / old | Mean width | Chang'e-6 (4.45): central [range] | Chang'e-5 (span 3.7 to 11.2) | Inventory low / central / high (kt) |
|---|---|---|---|---|---|---|---|
| LHA-1.1 | 2.22 / 3.32 | 8.67 / 15.61 | 9 / 7 | 8.39 | 9.89 [4.59, 13.24], out | 8.33, overlaps | 67 / 419 / 1,254 |
| LHA-1.2 (live) | 1.83 / 2.66 | 8.28 / 15.23 | 9 / 7 | 8.00 | 9.57 [4.59, 13.24], out | 10.54, overlaps | 197 / 449 / 1,254 |
| LHA-1.2 form refit on T\* (reference) | 1.07 / 2.83 | 7.21 / 20.22 | 9 / 7 | 4.23 | 7.24 [5.94, 9.23], out | 7.96 | n/a |
| C-blend | 1.41 / 3.18 | 5.34 / 17.64 | 8 / 6 | 4.93 | 6.35 [3.84, 8.86], in | 6.83 | 203 / 513 / 958 |
| **C-ens (chosen)** | **1.14 / 2.76** | **4.70 / 14.44** | **9 / 5** | 4.70 | **5.07 [1.70, 8.44], in** | 5.82 (contaminated) | **188 / 558 / 1,040** |
| C-MI | 1.29 / 2.58 | 5.93 / 14.11 | 8 / 5 | 4.29 | 4.82 [2.32, 7.32], in | 5.66 (contaminated) | 193 / 573 / 1,021 |

Other results:
- LHA-1.2's LOO computed at the landing point, as published, reproduces 2.76 ppb.
- Without the Shorty glass 74220 in the fit, C-ens has a LOSO RMSE of 0.97 on T\*.
- On the plan's plain per-sample truth: C-ens 1.04, LHA-1.2 2.13.

**Gate (rule 10): C-ens passes.** Against LHA-1.2 on T\*:
- Its interval score is lower on both truths (4.70 vs 8.28 on T\*, 14.44 vs 15.23 on the old truth).
- Its LOSO RMSE is lower (1.14 vs 1.83).
- Its Chang'e-6 error is far smaller (+0.62 vs +5.12 ppb).
- Its published range contains all 9 sites on T\*.

C-MI has the lowest interval score on the old truth. The pre-registered choice is by T\*, which picks C-ens.

## 4. What changes on the map (if adopted)

- **Range half as wide.** Mean width 4.7 ppb against 8.0 ppb.
- **Chang'e-6 back inside its range** for the first time. Chang'e-5 at 5.8 ppb.
- **Mare lower.** Apollo 11 cell 8.7 ppb against 9.3; Luna 16 5.6 against 10.5.
- **Highlands higher.** About 2.7 to 3.0 ppb against 1.5 to 2.2.
- **Central total up 24%** (558 kt against 449 kt), because highlands are 85% of the area below 70 deg. The high total falls 17% and the low total 5%.
- **Fine box.**
  - Mean central 3.36 ppb.
  - Averaged back to 0.25 deg, it differs from the global grid by -0.14 ppb on average, with 91% of cells within 0.5 ppb.
  - The difference arises because the fine ensemble uses 4 products and the 0.25 deg one uses 6.

## 5. Risks for the review

1. **Highland bias.**
   - C-ens reads high at every low-titanium site with per-sample data: Apollo 16 +1.4, Apollo 15 +1.0, Luna 24 +0.9, Apollo 14 +0.5 ppb.
   - The REML intercept (2.33) rests mainly on within-site slopes.
   - The +24% central total comes from this.
   - Exploratory central totals on the same ensemble TiO2:

     | Relation | Central total |
     |---|---|
     | Pooled OLS (1.70 + 0.82 T) | 474 kt |
     | Without 74220 | 538 kt |
     | LHA-1.2 B | 447 kt |

   - Apollo 16 is the only highland site with many soils. The skeptic should attack this before the truth change.
2. **The truth change carries much of the gain.** On the old truth, C-ens covers only 5 of 9 sites (LHA-1.2: 7) and passes on interval score alone, because its band is narrower.
3. **The products are trained on these sites.** Every optical product was calibrated by its producers on the Apollo and Luna soils. LOSO removes only our correction step, so Chang'e-6 is the only clean test, and it is one point.
4. Luna 16, 20 and 24 still use Slyuta. Apollo 12 and 14 rest on one laboratory and 1 to 3 soils.
5. Not built:
   - The pyroclastic (dark mantle) flag: no dark mantle deposit map is on disk.
   - Alternative A as a layer.
   - A fine C-blend path, because C-blend was not chosen.
6. The coverage of a nominal 90% band on 10 tests is weak evidence either way.
