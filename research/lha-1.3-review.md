# LHA-1.3 candidate: science-lead decision

Date: 2026-12-20. Reviewer: science lead. Inputs: four independent reviews (geochemistry, remote sensing, statistics, skeptic), research/lha-1.3-candidate.md, pipeline/candidate_lha13.py, data/candidate/lha-1.3/, data/calibration/, research/tio2-ensemble.md, pipeline/tio2_ensemble.py, research/lha-1.3-plan.md, decisions/log.md (2026-12-20 entries), research/lha-1.2-candidate.md, research/lha-1.2-review.md, content/en/methodology.md.

## Decision

**Hold. Do not publish C-ens as built. LHA-1.2 stays live. The published truth values do not change yet.**

What is accepted:
- **The truth change in principle.** Slyuta et al. 2007 site values are not bulk-soil means at Apollo 11, and the map must be scored against truth with the same footprint (station-weighted surface and trench soils). The per-sample dataset and the footprint rule (rule 2) stay.
- **No maturity term, no local residual correction, nothing above 70 deg.**
- **The TiO2 ensemble as a research product.** No leakage was found: Chang'e-5 and Chang'e-6 enter no fit, weight or s0 step. It is not yet shown to be the right He-3 input.

What is rejected:
- **The REML random-intercept He-3 relation for map prediction.** This is the main reason for the hold; see point 3 below.
- **The +24% central inventory** as a finding.
- **The gate pass.** It scored a product that is not the one published (point 4), and its comparator was too weak (point 5).
- **The word "pre-registered"** for the rules as they stand (point 6).

LHA-1.3 can ship after one amendment run (R1, below). R1 must be written and committed on its own, before anything is computed. It ships only if it passes the R1 gate.

## Points I verified myself

All reruns were read-only, with the repo venv. The reviewers' scripts are in /private/tmp/claude-501/s/264196821269/review13/.

| Point | Result |
|---|---|
| Candidate numbers | Reproduced exactly: C-ens LOSO 1.142 on T\*, interval score (IS) 4.70, coverage 9/9; Chang'e-6 5.07 [1.70, 8.44] |
| Fit set, 62 soils: within-site slopes | Apollo 17 0.55 (n 24). Apollo 16 4.02, over a 0.35 to 0.70 wt% range. Apollo 15 -13.3 (n 4). |
| Mundlak REML (He = a + b_w (T - T_site) + b_b T_site) | a 1.19, b_within 0.55, b_between 1.01; tau goes to 0. Between-site OLS on soil means: 1.15 + 1.05 T. |
| LOSO site-mean error with Handbook (perfect) TiO2 | REML: A16 +1.34, A15 +0.72, A14 +0.57, A17 +0.96, A11 -3.10. Between-site line: -0.13, -0.15, -0.01, +0.98, -1.38. So the highland bias exists without any TiO2 error. |
| Same, without the 74220 glass | REML A16 +1.08; between-site line -0.13. Same conclusion. |
| C-ens scored at the 9 sites with the g4 ensemble (the one the grid and inventory use) | LOSO 1.317, coverage 8/9, IS 8.21, mean width 5.86. C-blend 5.34, C-MI 5.37, LHA-1.2 8.28. At map scale C-ens would not be chosen. |
| Mundlak between-site form, C-ens fine TiO2, same folds (exploratory) | LOSO 0.996 on T\*; 0.797 with Apollo 11 = 11.1 and Luna 20 = 2.33; 2.275 on the old truth. A16 -0.01, A15 +0.06, A14 -0.17. Chang'e-6 5.23 [0.87, 9.82]. Central inventory about 425 kt. IS 5.23 (tau set from between-site residuals, a choice R1 must register). |
| Apollo 11 rows of 10084 | Row 3 is Hintenberger 1970 "average of runs 1 and 2 (not an independent analysis)", counted as an analysis. Row 42 is Hohenberg 18.03 with "no discrimination correction". |
| Luna 20 bulk | Eugster et al. 1975 (Proc. LSC 6, 1989-2007, Table 1, scan opened): L2010 bulk < 400 um, 4He 4.56e-2 cm3/g, 4He/3He 2630, giving **2.33 ppb**. data/calibration/README.md line 55 ("No per-sample helium found for ... Luna 20") is wrong. |
| Live method page | content/en/methodology.md line 147 calls Slyuta's values "bulk-soil". Line 165 gives "11 bulk analyses, 11.8 ppb", which counts the duplicate and Hohenberg. Line 87 calls 17.9 ppb (Hohenberg, uncorrected) the highest bulk-soil value. |
| Commit state | All 7 LHA-1.3 and TiO2 log entries are uncommitted. data/calibration/, data/tio2/ and the candidate code are untracked. |

## Why hold

1. **Claim 1 (truth) is right in direction, overstated in reach, and wrong at two sites.**
   - **Apollo 11.** Slyuta's 15.1 ppb has no bulk analysis behind it. Its cited source, Eberhardt 1970, holds only sieve fractions and ilmenite. Every independent 10084 bulk analysis is below it.
   - **Apollo 16 and 17.** Slyuta's cited sources (Eberhardt 1976 and 1974) explain their values as footprints:
     - Apollo 16 at 1.4 ppb is the Station 13 shadowed soils and North Ray 67941 (0.77 to 1.18 ppb).
     - Apollo 17 at 8.0 ppb is the valley.
     - These are narrower footprints, not errors.
   - **Apollo 12, 14 and 15, and Luna 16.** No cited source covers Apollo 14 (5.7), Apollo 15 (4.4) or Luna 16 (7.9). The Apollo 12 and 14 sources (Proc. LSC 3) were never opened. "Untraceable" is a fact about Slyuta's citations, not proof that bulk soils there are lower. T\* at Apollo 12 and 14 rests on one laboratory (Hintenberger), with 3 soils and 1 soil.
   - **Apollo 11 T\* is set wrong.** At 9.75 ppb it gives equal weight to three samples: 10084 (11 rows, one a duplicate, one uncorrected), 10010 (2 discordant values) and 10087 (1 analysis). 10084 cleaned has a median of 11.1 and a mean of 11.4, from 6 labs.
   - **Luna 20 is set wrong.** It keeps Slyuta's 3.1 ppb, although the Eugster bulk is 2.33. Slyuta's 3.1 matches the mean of bulk and fractions together.
   - **Missing data.** Bern rows (70181, the Eberhardt 1976 Apollo 16 bulk soils) are not in the dataset. The Hübner, Kirsten and Kiko 1975 laboratory reads 13 to 41% high at Apollo 17, and three stations rest on it alone.
   - **The candidate's "8 to 10 ppb from any size distribution"** should read about 9 to 13 ppb. The measured 10084 bulk (about 11 ppb) is the better anchor.

2. **Claim 2 (skill) does not hold as stated.**
   - **The 1.83 to 1.14 ppb gain is mostly the truth change.** The LHA-1.2 form refitted on T\* has LOSO 1.07 and 9-site IS 4.34, against 4.47 for C-ens.
   - **C-ens wins only through Chang'e-6.** That is one far-side point, about half ejecta. With measured TiO2 it is equally consistent with an inventory about 30% lower.
   - **C-ens over C-MI is a tie.** It rests on 0.02 ppb at Luna 16, where the truth is a Slyuta value. In a bootstrap over the tests, C-ens is best of the 3 in 62% of resamples.
   - **The 9/9 coverage claim** rests on the same 0.02 ppb margin at Luna 16.

3. **The highland bias and the +24% come from the model form, not from the Moon.**
   - **The REML random-intercept slope (0.688) is mostly within-site.** Apollo 16 and 17 hold 52 of the 62 soils. The within-site slope at Apollo 17 is flattened by the orange glass and by the massif and valley mix.
   - **A map cell needs the between-site relation.** That slope is about 1.0, with an intercept of about 1.2 ppb. The REML intercept of 2.33 lifts every highland cell, and highland cells hold 76% of the central tonnes.
   - **The Apollo 16 check fails in-sample.** The published central at Apollo 16 is 2.76 ppb against 1.82 measured, although Apollo 16 is in the fit.
   - **The central total depends on the relation chosen.** On the same TiO2 grid it is 425 kt (between-site), 476 kt (pooled OLS), 500 kt (site OLS on T\*) and 558 kt (REML). It ranges from below LHA-1.2 (449 kt) to above it.
   - **The ensemble's TiO2 also reads high at low-Ti sites,** a second and smaller cause:
     - Luna 24: 2.82 against 0.9 to 1.3 wt%.
     - Luna 20: 0.86 against 0.55.
     - Apollo 16: 0.67 against 0.56.
     - WAC values below 2 wt% are censored to exactly 1.0.
   - **At Apollo 11 two errors cancel.** The ensemble reads 10.32 wt% against 7.44, and the too-shallow slope offsets it. That is why C-ens looks good there.
   - **Luna 24 is a very-low-Ti mare site, not highland.** The label "highland bias" should go.

4. **The gate scored a different product from the one published.**
   - At the 9 sites, C-ens uses the 4-product fine ensemble (3 km discs, s0 1.24).
   - The 0.25 deg grid, the inventory and the Chang'e-6 point use the 6-product g4 ensemble (s0 1.885).
   - Scored at g4, C-ens has an IS of 8.21 and would not be chosen.
   - s0 itself is mostly an Apollo 17 sub-footprint term. Without Apollo 17 it falls to 0.26 (fine) and 0.0 (g4). Highland cells inherit a sigma of 1.94 wt% on a mean TiO2 of 0.69.

5. **The ranges miss terms.**
   - s^2 has no truth-representativeness term (within-site sd 1.69, replicate sd 1.27) and no structural term.
   - tau is 0.78 under a misspecified split, and 0 under Mundlak.
   - The inventory low and high (188 / 1,040 kt) leave out the 425 to 558 kt spread across defensible relations.

6. **The pre-registration cannot be checked, and it was departed from.**
   - Nothing is committed, although research/lha-1.2-review.md requires rules in their own commit before the run.
   - The "which truth" entry lists as known data/calibration/analysis.json. That file already holds `truthStationWeighted_exploratory`, identical to T\* at A11, A12 and A14. So "written before any station-weighted truth was computed" is not true as worded.
   - Against the plan (research/lha-1.3-plan.md section 5.2), the rules changed:
     - the truth (plan: plain per-sample mean);
     - the TiO2 switch rule (the ensemble's station LOSO of 1.61 does not beat 1.41, so the plan picks C-blend);
     - the width rule (plan: LOSO quantiles);
     - the test set (plan: 11 tests with Chang'e-5);
     - the floor rule.
   - These are disclosed here, not hidden, but they are post-hoc choices.

## Required before LHA-1.3 can ship (amendment R1)

Write R1 as a new log entry. The owner commits it alone, together with the current code and data, before any R1 number is computed. Then run, then commit the outcome separately.

**Truth T\*v2**
1. **Clean the rows.**
   - Drop the Hintenberger 1970 average row.
   - Exclude Hohenberg 1970 (no discrimination correction), as a lab flag.
2. **Weight samples by analyses at single-station sites.** Within a station, weight each sample by its number of independent analyses. Sensitivity: 10084 only at Apollo 11.
3. **Fix Luna 20 and the README.**
   - Luna 20 = Eugster 1975 L2010 bulk, 2.33 ppb, flagged as a single aliquot from 19 to 23 cm.
   - Correct data/calibration/README.md.
4. **Add the missing rows.** Add the Bern rows: 70181, and the Eberhardt 1976 Apollo 16 bulk soils, as surface soils of their stations. Try again for Proc. LSC 3 (Eberhardt 1972, Apollo 12/14).
5. **Truth uncertainty per site.**
   - Give each site a sigma_truth: within-station sd / sqrt(n stations), floored at the replicate sd / sqrt(n analyses).
   - Add a Hübner (1975) lab-offset sensitivity, fitted on shared samples.
   - Flag Apollo 12, 14 and 15 as thin truths.
   - Score with s^2 + sigma_truth^2.
6. **Luna 16 and 24.** They stay on Slyuta, and every score is also reported without them.

**He-3 relation**

7. **Central relation: the between-site (Mundlak) coefficients.**
   - Map prediction = a + b_between T.
   - tau^2 = max(REML tau^2, between-site residual variance of the site-level fit, df n - 2).
   - REML random-intercept and site-level OLS on T\*v2 are reported as structural alternatives.
8. **Structural term.** Per cell, s_struct = |c_REML - c_between| / 1.645, added to s^2, so that the REML central lies inside the range. This follows the LHA-1.2 precedent of keeping alternative A inside the range. The inventory is published as a range over relations.

**TiO2**

9. **WAC.** Set WAC = 1.0 to no data.
10. **s0.** Calibrate s0 with each site counted once. Report coverage with and without Apollo 17.
11. **Score what is published.**
    - The global grid and inventory are gated with g4 values at all 9 sites.
    - The fine box is gated with fine values.
    - Both are reported. If either fails, that product is not published.
12. **Low-Ti check.** Report ensemble TiO2 against sample TiO2 at Luna 24, Luna 20 and Apollo 16.
13. **Small fixes.**
    - Co-registration offsets of Clementine against WAC are logged, and the Clementine disc is enlarged by the offset.
    - Update the Yang 2023 Chang'e-5 status (figshare 24081438 is the release without Chang'e-5).

**Gate**

14. **Tests.** 9 sites by LOSO plus Chang'e-6, and Chang'e-5 as a span (11-test IS also reported).
15. **Comparators.** LHA-1.2 as published, and the LHA-1.2 form refitted on T\*v2.
16. **Choice among C-blend, C-ens and C-MI.** Lowest mean IS on T\*v2, at g4. If the paired bootstrap win rate is below 70%, the choice goes to the input with the lower Chang'e-6 IS, stated as weak evidence.
17. **Pass conditions.** Against both comparators:
    - IS lower on T\*v2;
    - Chang'e-6 not worse than LHA-1.2;
    - in-sample central at Apollo 16 and Luna 20 within their sigma_truth plus 0.5 ppb;
    - per-site margins and binomial intervals for coverage reported.
    - If it beats LHA-1.2 but not the refit, the refit form (blend TiO2, site-level fit) is what ships as LHA-1.3.

**Documents**

18. **Rewrite section 1 of research/lha-1.3-candidate.md.**
    - Slyuta's cited sources are Bern papers plus Luna 24.
    - Apollo 14, 15 and Luna 16 have no cited source.
    - Apollo 16 is special soils, Apollo 17 a valley footprint, and Luna 20 not the bulk.
    - Use the 9 to 13 ppb range.
19. **Rewrite section 3** of the candidate doc: the gain is mostly the truth change, and the ensemble's edge rests on Chang'e-6.
20. **Section 4: relabel the "cell" values** as station-averaged LOSO predictions.
21. **Write every exploratory total from code** into candidate.json.
22. **Regenerate research/tio2-ensemble.md lines 49 and 86** from ensemble.json (16 / 10 / 10 stations).
23. **Unify the maturity-check estimator.** The bootstrap and the LOSO must use the same one, and the move of M2 LOSO from 1.40 to 4.75 must be explained.

## Blockers (any one stops a release)

- R1 not committed before its run.
- The gate run on a TiO2 product other than the one published.
- Apollo 16 in-sample central more than 0.5 ppb plus sigma_truth from T\*v2.
- Any headline inventory change stated without the range over relations.

## What changes for users

**Now: nothing.** LHA-1.2 maps, ranges, totals and the method page stay as published.

One optional wording fix may go live before R1, as a separate content change. It is not a model release, and it does not change any number. It would correct content/en/methodology.md (and the other locales):
- Line 147: Slyuta's values are "a selection compiled from earlier studies; at Apollo 11 it is above every independent bulk analysis; under review".
- Line 165: drop "11 bulk analyses, 11.8" (the count includes a duplicate and an uncorrected value).
- Line 87: the 17.9 ppb "highest bulk value" is an analysis without discrimination correction. The 18 ppb extrapolation mark stays.

**When LHA-1.3 ships after R1**, users will see:

1. **Different published truth values in the validation table.** About:
   - Apollo 11: 15.1 to about 10.5-11.
   - Apollo 12: 7.1 to 4.7.
   - Apollo 14: 5.7 to 3.1.
   - Apollo 15: 4.4 to 2.4.
   - Apollo 16: 1.4 to 1.8 or higher (Bern rows added).
   - Apollo 17: 8.0 to about 6.4-6.7.
   - Luna 20: 3.1 to 2.33.
   - Luna 16 and 24 stay on Slyuta, marked as such.
   - The LHA-1.2 errors shown on the method page are recomputed on the new truth, with a note on why the truth changed.
2. **Lower mare values.** Highlands about the same as LHA-1.2.
3. **Ranges.** Narrower in mare. Where the structural term applies, possibly not narrower in highlands.
4. **Central total.** Expected near LHA-1.2 (about 425 to 500 kt in exploratory runs), not +24%. It is published as a range over relations.
5. **A changelog entry** saying that LHA-1.1 and 1.2 were scored against compiled site values, not bulk-soil means.

## R1 decision (2026-12-20)

Inputs: R1 rules (decisions/log.md, commit a403970), rerun commit d14bfcd, research/lha-1.3-candidate.md (R1 section), pipeline/candidate_lha13_r1.py, data/candidate/lha-1.3-r1/, data/calibration/, and two confirmation reviews (statistics, skeptic). Their read-only reruns are in /private/tmp/claude-501/s/264196821269/review13r1/.

**Decision: publish LHA-1.3 = C-MI, global 0.25 deg grid and fine nearside box, after the changes listed below. No number in the candidate changes. LHA-1.2 stays live until they are done.**

### What I checked myself

| Point | Result |
|---|---|
| Pre-registration | a403970 (10:07:29, decisions/log.md and one README line only) is an ancestor of d14bfcd (10:16:35). The R1 outputs are dated after the rules commit. The blocker "R1 not committed before its run" does not apply. |
| Reproduction | Both reviewers' reruns match candidate.json exactly. I read the numbers below from candidate.json. |
| Gate, g4 | C-MI IS10 7.066 against LHA-1.2 9.227 and the refit 7.304; LOSO 0.994 / 1.927 / 1.285; coverage 9/9 (95% CI 0.66 to 1). (a), (b) and (c) pass. The refit fails (b), so the fallback is not reached. |
| Gate, fine | C-MI IS10 6.312. Passes. |
| Input choice | C-blend 7.013 had the lowest IS10 but won only 60.1% of the bootstrap resamples (bar 70%). Rule 19 then picks the lowest Chang'e-6 IS: C-MI 7.46 against C-blend 7.57. This was applied as written. |
| Disputed: the margin over the refit | Confirmed. Mean IS on the 9 LOSO sites at g4: refit 6.53, C-MI 7.02, LHA-1.2 9.19. C-MI is ahead only because the refit's Chang'e-6 interval [4.89, 10.41] misses 4.45 (IS 14.26). The margin is 0.238, not 0.23. In the fine box C-MI is ahead without Chang'e-6 as well (9-site mean 6.18 against 6.53). |
| Disputed: the Chang'e-6 range | Confirmed. [1.09, 8.55] is the scoring interval, widened by sigma_truth 1.261. The product band is [1.72, 7.92]. |
| Inventory | C-MI 172 / 448 / 1,014 kt (low / central / high). The central range over relations is 448 to 568 kt, with REML as the high end. LHA-1.2 shows 197 / 449 / 1,254. |

### Why publish

R1 removed every reason for the hold. The truth is footprint-matched and cleaned. The relation is between-site and has no highland bias. The gate scores the products as they are published, against a refit comparator, under rules committed before the run. Both products pass rules 20 and 21 as written. C-MI clearly beats LHA-1.2 on every test summary: IS, LOSO, Chang'e-6 error (0.37 against 5.12 ppb), and the in-sample checks at Apollo 16 and Luna 20.

I do not override a pre-registered pass on a point found after the run. That would undo the reason R1 was pre-registered. The weak points are real, though, and the release has to state them plainly.

### Weak points the sign-off must state

1. **"Beats the refit" rests on one site at map scale.** At g4 the refit is better on the 9 LOSO sites (6.53 against 7.02). Chang'e-6 settles both the input choice and (a) against the refit. A paired bootstrap against the refit gives a win in 59% of resamples (reviewer check, not a rule). The claim that holds without Chang'e-6: C-MI is much better than LHA-1.2, and it is better than the refit in the fine box.
2. **C-MI's LOSO is not out of sample for TiO2.** Yang 2023 and Zhang 2023 were trained on Apollo and Luna soils. Chang'e-6 is the only clean TiO2 test. The LOSO RMSE of 0.99 and the 9/9 coverage are optimistic for this reason.
3. **Coverage of 9 cannot show calibration.** Without sigma_truth, g4 covers 9/9 and the fine box 8/9. tau rests on 4 df. Every C-MI interval covers, so IS ranks band widths.
4. **The inventory range is narrow for 6 Apollo sites.** Leave-one-site-out central totals run 445 to 470 kt (between-site) and 470 to 641 kt (REML). The low total depends on the floor. Low and high are summed cell bounds, not quantiles of the total.

### Required changes before release (no gate rerun unless item 1 fails)

1. **No-Shorty-glass sensitivity (rules 3 and 4)** goes into pipeline/candidate_lha13_r1.py and candidate.json and is reported in section 0.3. Reviewer value: C-MI still chosen (bootstrap 0.635), both products pass, g4 IS10 7.15 against the refit's 7.30, central 458 kt [458 to 555]. If the code result differs in a way that fails (a), (b) or (c), release stops.
2. **Rule 9 alternatives scored on C-MI and C-blend**, not only on C-ens, in code and in the doc. On C-MI, g4: REML 6.41, pooled 6.89, site OLS 7.76; fine: REML 5.90. Say that the between-site central is kept because it was pre-registered and has the lowest error (RMSE 0.99 against 1.42), and that the best-scoring relation (REML, 568 kt) is the top of the range.
3. **Section 0.4 of the candidate doc:** give the 9-site mean IS for every model, the margin as 0.24, computed in code, and weak point 1 as the first sign-off item.
4. **Section 0.2:** reword "does not matter for C-MI, which uses the raw MI mean". Add weak point 2, and list the training-set status of each site.
5. **Chang'e-6 table:** label the column "scoring interval (widened by sigma_truth)" and show the product band [1.72, 7.92] beside it, for every model.
6. **Coverage:** report it without sigma_truth for both products (9/9, 8/9) and say that 9 tests cannot show calibration.
7. **Inventory:** show the leave-one-site-out spread next to 448 to 568 kt. Say the low total depends on the floor and that low and high are summed cell bounds.
8. **Small items:** "74% of WAC pixels" becomes "74% in the nearside box, 79% globally", with both shares in candidate.json. Note the file name he_r1_bern_eugster.csv (the rules named he_bern_r1.csv). Note the re-imputation shift (A16 1.82 to 1.81). Note that Chang'e rows enter cv_rep with no effect. Note that the Apollo 14 Clementine co-registration failed (53 km, peak quality 9.4) and that a rerun with offset 0 changes no output.
9. **Release work** as already required: method page, validation table on T\*v2 with LHA-1.2 errors recomputed, a changelog entry, and a short science sign-off with points 1 to 4 above.

### Next amendment (not blocking)

- Deduplicate rows from the same lab and split across papers (Eberhardt 1974 against Eugster 1977; 74220,47 in Hintenberger 1973 and 1974). Without the 1974 rows the verdict does not change (C-MI 7.12, refit 7.30, bootstrap 0.605).
- Add a peak-quality threshold to rule 13. Below it the offset is set to 0 and the failure is logged.

### What changes for users

- **Validation truth values change** to the bulk-soil means T\*v2: Apollo 11 10.7, 12 4.7, 14 3.1, 15 2.4, 16 1.8, 17 6.7, Luna 20 2.33. Luna 16 and 24 stay on Slyuta. LHA-1.2 errors are shown on the new truth, with the reason for the change.
- **Maps:** the central relation is between-site and the TiO2 input is the MI maps (Yang 2023, Zhang 2023). Chang'e-6 central falls from 9.6 to 4.8 ppb against 4.45 measured, and the band becomes [1.7, 7.9].
- **Central total below 70 deg stays at about 448 kt** (LHA-1.2 449). It is published with the 448 to 568 kt range over relations. The high total falls from 1,254 to 1,014 kt.
- **Ranges are narrower overall.** The sign-off says that "better than a refit of LHA-1.2" at map scale rests on Chang'e-6 alone.
