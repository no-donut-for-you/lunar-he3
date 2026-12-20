# LHA-1.2 candidate (not published)

As of 2026-12-20. Author: data agent. Status: **candidate only**. Nothing in data/grids, data/tiles, data/cog, data/release, web/ or content/ changed. Outputs: `data/candidate/lha-1.2/` (0.25 deg GeoTIFF + Int16 grids, 16 ppd GeoTIFFs, `candidate.json` with every number below) and `data/candidate/lha-1.2/fine/` (400 m nearside box). Code: `pipeline/candidate_lha12.py`, run `pipeline/.venv/bin/python -m pipeline candidate` (10 s) and `... candidate fine` (35 s). Decision rules were written to decisions/log.md (2026-12-20, "LHA-1.2 candidate, pre-registered rules") before any new number was computed. Needs science review before it can replace LHA-1.1.

**Update 2026-12-20, after the science review (research/lha-1.2-review.md): the candidate as first built is on hold. Candidate v2 (amendment R1b, pre-registered in decisions/log.md before it ran) is in section 9 and `data/candidate/lha-1.2-v2/`. Sections 1 to 8 describe the first candidate and carry the review's corrections.**

## 1. Decisions (as the pre-registered rules came out)

| # | Rule | Outcome |
|---|---|---|
| 1 | B central unless A's LOO RMSE is 0.1 ppb lower or A's mean abs. error on the 3 independent values is 1 ppb lower | **B central.** LOO: A 3.34, B 2.76 ppb. Independent MAE: A 4.31, B 4.20 ppb. A stays as the declared alternative (`he3_alt_a`). Not blind: this rule was written with the A and B LOO values already known (only rules 2 to 5 were blind). Shielding scan: A with s = 0 has a LOO of 2.68, so the 9 sites cannot tell fluence shapes apart. The independent-MAE test is weak: Chang'e-5 is counted twice with values that bracket every prediction, so it reduces to Chang'e-6 alone. |
| 2 | Range R2 (explicit TiO2 error, nominal 90%) adopted only if its mean interval score is not worse than R1 (the LHA-1.1 envelope rule) | **R2 not adopted, R1 kept** (with B central): interval score 22.25 vs 19.05. Same 8/12 coverage, R2 narrower where it misses. R2 is "not decided", not rejected: its nominal 90% did not hold (8/12), and with Apollo 17 mare-soil TiO2 it would win (section 3). Retest in LHA-1.3 with soil-matched TiO2. |
| 3 | Floor = lowest site value x lowest (lowest analysis / mean) ratio | **0.85 ppb** = 1.4 (Apollo 16) x 0.61 (Chang'e-6: 2.69 / 4.42). Below all 12 measured values. An assumption, not a measurement (section 4). |
| 4 | Polar layer only if (a) a quantitative peer-reviewed number for cold/polar He and (b) an observation constraining implanted species above 70 deg | **No polar layer**: (b) met, (a) not met (section 5) |
| 5 | Fine nearside if cheap | done, no new download (section 6) |

Candidate formula: central C = 0.825 + 1.430 T (B). Alternative A = (0.641 + 1.300 T) Fn / 0.649 (unchanged from LHA-1.1). low = max(0.85, min(A, B, C) - w), high = max(A, B, C) + w, w = 2.76 ppb (LOO RMSE of B) + 1 ppb x Lunar Prospector share. Same inputs, same 9 sites, same coefficients as LHA-1.1: only the choice of central, the widening and the floor change.

## 2. TiO2 input error at the 11 sites

Sample TiO2: Lunar Sourcebook (Heiken, Vaniman and French 1991), ch. 7, Table 7.15, site-average soils (opened: https://www.lpi.usra.edu/publications/books/lunar_sourcebook/pdf/Chapter07.pdf); Chang'e-5 5.0 and Chang'e-6 2.7 wt% as in LHA-1.1 (Li C. et al. 2022, 2024). Map = 3 x 3 mean of the LHA-1.1 TiO2 blend.

| Site | Map TiO2 | Sample TiO2 | Map - sample |
|---|---|---|---|
| Apollo 11 | 7.69 | 7.8 (soil 10002) | -0.11 |
| Apollo 12 | 2.21 | 3.0 | -0.79 |
| Apollo 14 | 3.46 | 1.7 | +1.76 |
| Apollo 15 | 2.02 | 1.4 | +0.62 |
| Apollo 16 | 0.64 | 0.54 | +0.10 |
| Apollo 17 | 6.31 | 4.2 (all soils; mare soils 8.4) | +2.11 |
| Luna 16 | 6.30 | 3.4 | +2.90 |
| Luna 20 | 1.97 | 0.55 | +1.42 |
| Luna 24 | 3.45 | 1.3 | +2.15 |
| Chang'e-5 | 6.79 | 5.0 | +1.79 |
| Chang'e-6 | 6.12 | 2.7 | +3.42 |

- The map reads high: mean +1.13 wt% at the 9 calibration sites, spread around that 1.27 wt% over all 11 (Chang'e-6 is the largest).
- **Finding.** LOO RMSE falls from 2.76 to 0.84 ppb with site-average soil TiO2. The size of this effect depends on the Apollo 11 and Apollo 17 inputs (with Apollo 17 mare soils it reverses: B 3.66, A 3.41 ppb). It is a ratio of two refits, not a variance decomposition, and He-3 and TiO2 come from different soils at some sites (Apollo 11: He-3 from 10084, TiO2 from 10002). If the effect holds, it means the LHA-1.1 widening (LOO RMSE on map TiO2) already contains the TiO2 error as large as it is at the 9 near-side sites. What it does not contain is the larger error at sites like Chang'e-6 (far-side mare soil diluted by highland ejecta, +3.4 wt%).
- Propagating it explicitly (R2: sqrt(0.84^2 + (1.43 x 1.27)^2) = 2.0 ppb, x 1.645) gives a band of about +/-3.3 ppb on mare: no wider than R1, and it misses the same four values by more, so its interval score is worse. Under the pre-registered rule it is not adopted.

## 3. Validation: A vs B vs LHA-1.1

Coverage = 12 test values: the 9 calibration sites by nested leave-one-out (coefficients and widening refitted without the site), plus Chang'e-5 (Li 2023), Chang'e-5 (Zhang 2024) and Chang'e-6 (never fitted). Interval score at alpha = 0.1 (lower is better). Inventory top 3 m, whole Moon.

| | LHA-1.1 (A central) | 1.2 candidate, B central | 1.2 alternative A (floor) |
|---|---|---|---|
| R2 (9 sites, in sample) | 0.61 | 0.74 | 0.61 |
| LOO RMSE (ppb) | 3.34 | 2.76 | 3.34 |
| Coverage, 12 tests | 8/12 (7/9 LOO + 1/3) | 8/12 (7/9 + 1/3) | 8/12 (7/9 + 1/3) |
| Coverage of the 9 sites in the published range | 9/9 (by construction) | 7/9 (Apollo 11, 12 above) | 9/9 |
| Mean interval score / mean width (ppb) | 16.6 / 8.5 | 19.1 / 7.3 | 16.3 / 8.2 |
| Chang'e-5, Li 2023 (3.74) | 8.34 (4.98-13.89), 2.2x, out | 10.54 (5.56-13.32), 2.8x, out | 8.34, out |
| Chang'e-5, Zhang 2024 (11.2) | 8.34, 0.74x, in | 10.54, 0.94x, in | 8.34, in |
| Chang'e-6 (4.42) | 9.90 (4.59-13.24), 2.2x, out | 9.57 (5.16-12.66), 2.2x, out | 9.90, out |
| Inventory low / central / high (t) | 66,632 / 423,327 / 1,323,902 | 221,002 / 465,034 / 1,214,957 | 209,238 / 423,306 / 1,323,918 |

Other numbers (B central): central intercept sensitivity 297,682 to 688,520 t; central without cells above 70 deg 449,487 t; medians Mare Tranquillitatis 12.0 ppb (was 11.3), western Procellarum 9.7 (10.3), far-side highlands 1.3 (1.6).

Read plainly:
- B is the better point predictor (LOO 2.76 vs 3.34) and the data do not prefer the far-side fluence term. The candidate follows the panel and the rule.
- The honest coverage of the range is about **two in three**, for LHA-1.1 and for the candidate alike (8/12 under leave-one-out). LHA-1.1's "9 of 9 inside" was by construction. The range should be described as "about two in three measured values fall inside", not as a confidence interval.
- B's band is narrower (w 2.76 instead of 3.34), so its interval score is worse than LHA-1.1's even though its centre is better. Two calibration sites (Apollo 11, Apollo 12) fall just outside the candidate's own range.
- Neither model passes Chang'e-6, and B moves Chang'e-5 toward Zhang 2024 and away from Li 2023. Same-laboratory ratio Chang'e-6 / Chang'e-5: measured 0.39, B 0.91, A 1.19. Most of that gap is map TiO2 (section 2), which no choice of central fixes.
- Latitude: B has no cos(lat) term. It assumes that the He held in mature soil is supply-saturated, so it does not vary with latitude (Slyuta 2007 supports this). This is untested between 26 and 70 deg: the 9 calibration sites are all within 26 deg of the equator, and only A carries a cos(lat) case. Area-mean B/A is 0.93, 1.12, 1.47 and 2.14 at 0-30, 30-45, 45-60 and 60-70 deg (v2), so cells at 45 to 70 deg need a quality note.
- Sensitivity: with the Apollo 17 mare-soil TiO2 (8.4 wt%) instead of the site average, R2 covers 12/12 with interval score 12.6 and would have won. The range-rule outcome depends on one sample-TiO2 choice. The site average was used for all sites alike, but the pre-registration did not fix that choice in advance (it says only "published bulk-soil values").

## 4. Floor

low = max(0.85 ppb, ...) instead of max(0, ...). Traceable: Apollo 16 highland site value 1.4 ppb times the largest relative low seen between single bulk analyses and their site mean (Chang'e-6, 0.61). Effect: the low inventory rises from 66,632 t to 221,002 t (highland cells no longer at zero). No measured value is below it. It is a cell-mean floor; single fresh-crater soils can be lower.

- **The floor is an assumption, not a measurement.** It sets most of the low layer (v2: 66% of the low total below 70 deg, 82% of the low area; section 9).
- Its value depends on using Li 2023 alone as the Chang'e-5 mean. With both Chang'e-5 studies (mean 7.47 ppb) the ratio is 2.53 / 7.47 and the floor is **0.47 ppb**.
- Chang'e-6, a test site, is one of the floor's inputs.

## 5. Polar question

**Decision: no polar layer.** `he3_polar_experimental` is not built. Criterion (b) holds; criterion (a) fails.

Literature 2015 to 2026, searched 2026-12-20 (a literature agent opened the pages; Nenon and Poppe rechecked by me). Only sources whose page was opened are cited:

| Source (DOI) | What it shows | Number |
|---|---|---|
| Nenon and Poppe 2021, PSJ 2, 116, doi:10.3847/PSJ/abfda2 | ARTEMIS ions reaching polar crater interiors | "a flux of out-of-ecliptic ions of 10^-3 times the solar wind flux"; deflected ions reach much of the south-polar crater area at 10^-2 to 10^-1 |
| Hurley et al. 2016, Icarus 273, 45, doi:10.1016/j.icarus.2015.09.011 | LAMP + LADEE + ARTEMIS helium exosphere | solar wind gives 64 +/- 5% of exospheric He; about 63% of incident alphas come back out promptly as thermal He |
| Grava et al. 2021, MNRAS 501, 4438, doi:10.1093/mnras/staa3884 | LAMP He exosphere, mostly northern high latitudes | alphas are 79% of the source; 58% of the alpha flux is not seen by LAMP (retained or lost otherwise) |
| Li and Milliken 2017, Sci. Adv. 3, e1701471, doi:10.1126/sciadv.1701471 | M3 surface OH vs latitude | OH rises with latitude to about 500 to 750 ppm (solar-wind origin); unreliable beyond 85 deg |
| Song et al. 2021, Minerals 11, 319, doi:10.3390/min11030319 | molecular dynamics of He-3 release from ilmenite | 0 to 16% released at 300 K; no cryogenic case |
| Wang et al. 2023, Natl Sci. Rev. 11, nwad329, doi:10.1093/nsr/nwad329 | Chang'e-7 payloads | rover mass spectrometer (2 to 150 amu) lists He; He-3 not claimed |
| Crawford 2015, doi:10.1177/0309133314567585 (arXiv 1410.6865) | review | polar enhancement of He-3 retention "is not currently known" |

- (a) fails: no peer-reviewed 2015 to 2026 paper gives a polar or PSR He or He-3 content, and no lab or modelling study gives He diffusion or retention below about 300 K. The only polar number found (Cocks 2010, Icarus 206, 778, "50 ppb or more" in PSRs) is older than the window and its page could not be opened, so it is not used. The "up to 44 ppb" figure in the method page is in Slyuta et al. 2007, LPSC XXXVIII #2175, p.2 (correction: the first version of this write-up said no source was found). It is a theoretical estimate of weakly bound He in an abstract, given without a reference. It is not a peer-reviewed quantitative result, so it fails criterion (a) too, and the no-polar-layer decision stands.
- (b) holds: LAMP sees solar-wind helium in the high-latitude exosphere, ARTEMIS measures the ion flux into polar craters, and M3 shows implanted OH rising toward the poles. All three constrain supply or recycling, none the helium held in the soil.
- What a band would look like from these constraints (reasoning, not a published number): sunlit cells above 70 deg about 0.3 to 5 ppb (highland intercept scaled by cos(lat) if supply-limited, a few times the highland value if retention-limited); PSR floors about 0.01 to 50 ppb (10^-3 to 10^-1 ion access at the low end, Cocks's unchecked figure at the top). A band of three to four orders of magnitude is not information and would look like an estimate on a map. That is the reason for "no".
- **What would allow it:** a measured He-3/He-4 content of south-polar regolith by evolved-gas mass spectrometry, sunlit and cold-trap soil side by side, with enough mass resolution to tell He-3 from HD at mass 3. The nearest candidate is the Chang'e-7 rover mass spectrometer (lists He, 2 to 150 amu). It is not known whether it can resolve He-3, and launch status is unverified. For PSR floors, a cold-preserved returned sample; no mission with a date was found. A laboratory measurement of He diffusion in ilmenite and glass at 40 to 100 K would allow a retention-limited bound without a polar sample.
- Product consequence: keep "not estimated above 70 deg". For Griffin-1 and Chang'e-7 the scoreboard can record "no prediction, and why" with this table.

## 6. Fine nearside (400 m)

Same candidate rule on the he3_fine box (60 S to 60 N, 90 W to 90 E), at `data/candidate/lha-1.2/fine/he3_fine{,_low,_high,_alt_a}.tif` (Float32, deflate). No new input: TiO2 and the Lunar Prospector share per pixel are recovered exactly from the LHA-1.1 fine rasters (A is invertible in T; high minus the A/B/C envelope minus 3.34 is the LP share). Check against the candidate 0.25 deg grid (19 x 19 block means), same tolerance as LHA-1.1 fine: he3 mean diff -0.0001 ppb, 99.99% within 0.25; low +0.014, 99.62%; high -0.002, 99.99%; alt A 0.0000, 99.99%. Passed. No tiles or COGs made.

## 7. What changes for users (if adopted)

- Mare values move with titanium only: Tranquillitatis a little higher (median 12.0), western Procellarum and far-side maria a little lower. Far-side highlands 1.3 instead of 1.6.
- The low end is never 0: at least 0.85 ppb everywhere it is estimated. Low total 221,000 t instead of 67,000 t; central 465,000 t; high 1,215,000 t.
- The range is a bit narrower and must be described as covering about two in three measured soils.
- Chang'e-6 still reads about 2.2x high; Chang'e-5 now sits close to the higher study (0.94x) and 2.8x the lower one.
- All 8 locales, the method page (central = B, A as alternative, range wording, floor), release README/CHANGELOG, place pages and the prediction scoreboard values would change in one version.

## 8. Risks

1. Nine sites. Every difference between A and B rests on them; the A vs B LOO gap (0.6 ppb) is smaller than the scatter of single analyses at one site.
2. Sample TiO2 values are site averages from one compilation (Sourcebook 1991); Apollo 17 alone flips the R1/R2 outcome. A per-station table (Blewett et al. 1997) should replace them.
3. Two calibration sites fall outside the candidate's own range; a reviewer will notice that the published range is no longer "9 of 9".
4. The floor uses the Chang'e-6 spread, a single study.
5. Dropping A as central drops the only physical exposure term; the magnetotail physics is real even if these samples do not see it. The rule to bring A back is pre-registered.
6. The dominant error (map TiO2 vs soil TiO2, especially ejecta-diluted far-side mare) is unchanged by any of this. A TiO2 correction (for example Kaguya MI or a mixing term) is the next model change worth testing, with its own pre-registration.

## 9. Candidate v2 (amendment R1b, 2026-12-20)

Rules pre-registered in decisions/log.md ("LHA-1.2 amendment R1b") before the run; a departure from the 2026-12-20 rules, made after review. Code `pipeline/candidate_lha12_v2.py`, run `pipeline/.venv/bin/python -m pipeline candidate2` (5 s) and `... candidate2 fine` (38 s). Outputs `data/candidate/lha-1.2-v2/` (same layout as v1, plus `candidate.json` with every number below).

Rule: central B; w = max(LOO_A, LOO_B) + 1 ppb x LP share = 3.34 ppb; A/B/C envelope; low = min(A, max(0.85, rule low)); every layer (central, low, high, alt A, quality, fine) NaN above 70 deg.

**Gate: passes.**

| | LHA-1.1 | v2 (R1b) | v1 (w = LOO_B) |
|---|---|---|---|
| Mean interval score, 11 tests (Chang'e-5 once as the span 3.74 to 11.2) | 15.04 | **14.70** | 16.78 |
| Same, 12 tests (old counting) | 16.60 | **16.29** | 19.05 |
| Median interval score, 11 tests | 8.97 | 8.91 | 8.64 |
| Mean interval score at alpha = 1/3, 11 tests | 10.45 | 10.11 | 10.09 |
| Sensitivity: band must contain the whole Chang'e-5 span | 17.30 | 16.96 | 20.08 |
| Coverage, 11 tests | 8/11 (7/9 LOO + 1/2) | 8/11 (7/9 + 1/2) | 8/11 |
| Calibration sites inside the published range | 9/9 | **9/9** (Apollo 11: high 15.16 vs 15.1 measured) | 7/9 |
| Mean width, 11 tests (ppb) | 8.48 | 8.14 | 7.23 |

Per-site interval scores, v2, 11 tests: Apollo 11 72.46, Apollo 12 8.12, Apollo 14 9.51, Apollo 15 7.10, Apollo 16 5.90, Apollo 17 10.51, Luna 16 10.62, Luna 20 8.00, Luna 24 8.61, Chang'e-5 span 8.91, Chang'e-6 12.00. Apollo 11 alone carries most of the mean. Outside under LOO: Apollo 11, Apollo 12, Chang'e-6.

Coverage wording: 7 of 9 landing sites inside under leave-one-out, 1 of 3 independent values. With this few sites, true coverage could be anywhere from about one third to nine tenths, and is likely lower on young mare and the far side.

Totals, top 3 m, below 70 deg only (nothing is estimated above 70 deg):

| | low | central | high |
|---|---|---|---|
| v2 | 197,183 t | 449,487 t | 1,254,153 t |
| LHA-1.1, below 70 deg | 66,632 t | 419,273 t | 1,254,139 t |
| LHA-1.1, whole Moon (as published) | 66,632 t | 423,327 t | 1,323,902 t |

- The central change (+7%) is not material: it lies inside the intercept sensitivity range (v2, below 70 deg: 292,227 to 659,496 t). Alternative A below 70 deg: 419,253 t.
- Floor: without it the v2 low total is 66,627 t, so the 0.85 ppb floor is **66%** of the low total (82% of the low area below 70 deg). With the 0.47 ppb alternative the low total is 139,617 t (interval score 14.87 on 11 tests, still passes).
- Alternative A is now inside the range everywhere (0% of area below the low at every latitude band).
- Fine nearside (60 S to 60 N, already inside the mask): means central 3.55, low 1.38, high 7.88, alt A 3.12 ppb (`fine/fine.json`).

Not done here: commits (the review asks for the R1b entry in its own commit before the outcome; that is the owner's call), method page, locales, release files, tiles (fixes 4, 6, 9 on content/ and web/ belong to the release).
