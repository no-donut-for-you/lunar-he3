# LHA-1.2 candidate: science-lead decision

Date: 2026-12-20. Reviewer: science lead. Inputs: three independent reviews (geochemistry, statistics, skeptic), research/lha-1.2-candidate.md, pipeline/candidate_lha12.py, data/candidate/lha-1.2/, decisions/log.md (2026-12-20 rules), content/en/methodology.md.

## Decision

**Hold. Do not publish the LHA-1.2 candidate as built. LHA-1.1 stays live.**

A revised LHA-1.2 can be published after one amendment run. The amendment must be pre-registered and committed before it runs. It keeps B as central, sets the band width independently of which model is central, keeps alternative A inside the range, and masks cells above 70 deg. It ships only if it passes the gate in "Required fixes" item 1. No other model change goes into 1.2. The soil-matched TiO2 work is moved to LHA-1.3.

What is accepted from the candidate:
- **B as central model.** All three reviews agree on this, and so do I. In leave-one-out (LOO) error, B beats A at 7 of 9 sites and in every drop-one subset. The bootstrap 90% interval for the gap is about 0.13 to 0.95 ppb. Both models fit 2 parameters.
- **No polar layer.** Criterion (a) fails.
- **A floor of 0.85 ppb.** It is kept, but labelled as an assumption.
- **The fine nearside method.**

What is rejected:
- The narrower range (w = LOO of B).
- The headline "about 90% of the error is TiO2 input".
- "R2 rejected" as a settled result.
- The whole-Moon headline totals.

## Points I verified myself

I recomputed each point with the repo venv, read-only.

| Point | Result |
|---|---|
| Mean interval score (alpha 0.1), from candidate.json | LHA-1.1: 16.60. B+R1+floor: 19.05. B+R2: 22.24. A+R1+floor: 16.29. All four cover 8/12. |
| LOO RMSE on map TiO2 | B 2.763, A 3.341 |
| LOO RMSE on sample TiO2 | B 0.836, A 0.992 |
| Same, with Apollo 17 sample TiO2 = 8.4 (Sourcebook 17a mare soils) | B 3.661, A 3.409. B becomes worse than on map TiO2, and the order of A and B flips. |
| Candidate grids above 70 deg | 100% of cells are finite |
| Low layer equal to the 0.85 floor | 86.4% of the area below 70 deg |
| Alternative A below the published low, by latitude | 0% at 0-30 deg, 0.2% at 30-45, 12.2% at 45-60, 70.3% at 60-70 |
| Area-mean B/A, same bands | 0.97, 1.14, 1.45, 2.06 |
| "44 ppb" polar figure | It is in Slyuta et al. 2007, LPSC XXXVIII #2175, p.2. It is a theoretical estimate of weakly bound 3He, given without a reference. So the candidate write-up's "no source" is wrong. The method page's attribution to [S23] is right. |

## Why hold

1. **The range gets worse than the live one, on the project's own score.** Under R1 the A/B/C envelope is the same whichever model is central. Choosing B only shrinks the widening from 3.34 to 2.76 ppb. That raises the interval score from 16.6 to 19.05, and Apollo 11 and Apollo 12 fall outside the published range (7/9). No pre-registered rule compared the candidate with the incumbent. A better centre does not justify publishing a less calibrated band.
2. **The TiO2 finding depends on one input.** The claim of about 90% of error variance rests on the Apollo 17 site-average TiO2 (4.2). It is also a ratio of two refits, not a variance decomposition. A defensible alternative (8.4, mare soils, where the lander sits) reverses three things: the claim, the A/B order on sample TiO2, and the R1/R2 outcome (R2 would win, 12/12 coverage, mean width 12.55 ppb). In addition:
   - He-3 and TiO2 come from different soils. For example, Apollo 11 He-3 is from soil 10084 and its TiO2 from soil 10002.
   - The write-up says the site averages were "fixed before the run, for all sites alike". The pre-registration does not say that.
3. **The floor dominates the low layer and excludes the declared alternative.**
   - The floor sets about 60% of the low total and 86% of the low area.
   - Its value depends on using Li 2023 alone as the Chang'e-5 mean. Using both Chang'e-5 studies would give 0.47 ppb.
   - At 60-70 deg the floor lies above alternative A on 70% of the area. The range therefore excludes a model the write-up says may come back.
4. **The candidate breaks the polar promise.** The grids hold values above 70 deg, and the headline totals include them: about 15,500 t central and 9,700 t low. Under B (no cos(lat) term), the method page's sentence that polar soils "get the solar wind at a low angle" no longer holds.
5. **The pre-registration cannot be checked.**
   - decisions/log.md is uncommitted, and the outcome was appended to the same entry as the rules.
   - Rule 1 was written with the A and B LOO values already known (log line 70). Only rules 2 to 5 were blind.
   - Rule 1's independent-MAE criterion is degenerate. Chang'e-5 is counted twice with values that bracket every prediction, so the criterion reduces to Chang'e-6 alone.

None of this is overfitting or a wrong number. All three reviews reproduced every figure in candidate.json exactly.

## Required fixes before publishing LHA-1.2

1. **Pre-register an amendment (R1b) and commit it before running.** It must be in its own git commit, and the outcome must go in a separate commit.
   - Central: B.
   - Width: w = max(LOO_A, LOO_B) + 1 ppb x Lunar Prospector share. This is 3.34 ppb now.
   - Envelope: A/B/C, as before.
   - Low = min(A, max(0.85, rule low)), so that the range always contains A.
   - Gate: publish only if the mean interval score (alpha 0.1, nested LOO, 11 tests with Chang'e-5 counted once as a measured span) is not worse than LHA-1.1's under the same counting, and the 9 calibration sites stay 9/9 in the published range. If the gate fails, LHA-1.1 stays live.
   - Disclose R1b as a departure from the 2026-12-20 rules, made after review.
2. **Mask above 70 deg.** Set every candidate layer (central, low, high, alt A, quality, fine) to NaN above 70 deg. Headline only the totals below 70 deg (about 449,000 / 211,000 / 1,152,000 t before R1b). Describe the central change as not material: it lies inside the intercept sensitivity range of 298,000 to 689,000 t.
3. **Floor disclosure.**
   - Label 0.85 ppb as an assumption, not a measurement.
   - Report the low total with the floor's share shown separately.
   - State the 0.47 ppb alternative (both Chang'e-5 studies).
   - Note that Chang'e-6, a test site, is one of the floor's inputs.
4. **Latitude disclosure.**
   - Method page and write-up must say that B assumes He held in mature soil is supply-saturated, so it does not vary with latitude (Slyuta 2007 supports this).
   - They must say this is untested between 26 and 70 deg. Only A carries a cos(lat) case.
   - Add a quality note for cells at 45-70 deg, where B/A is 1.45 to 2.06.
   - Rewrite methodology.md line 196, the "low angle" sentence, and line 132, the ~1% above-70 share.
5. **TiO2 claims.**
   - Replace "about 90% of the error" with: "LOO RMSE falls from 2.76 to 0.84 ppb with site-average soil TiO2. The size of this effect depends on the Apollo 11 and Apollo 17 inputs (with Apollo 17 mare soils it reverses)."
   - Report R2 as "not decided", not as "rejected".
   - Say that R2's nominal 90% did not hold (8/12).
6. **Coverage wording.** Use: "7 of 9 landing sites inside under leave-one-out, 1 of 3 independent values. With this few sites, true coverage could be anywhere from about one third to nine tenths, and is likely lower on young mare and the far side." This wording also applies to LHA-1.1 now.
7. **Write-up corrections.**
   - Fix the 44 ppb source: it is Slyuta 2007, p.2, a theoretical abstract figure for weakly bound He with no reference. It fails criterion (a), so the no-polar-layer decision stands. Keep the sentence on the method page and add those qualifiers.
   - State that rule 1 was set with the LOO values known.
   - Put the shielding scan next to rule 1. A with s = 0 has a LOO of 2.68, so the 9 sites cannot tell fluence shapes apart.
   - Report per-site interval scores, the median, and alpha = 1/3 next to the pre-registered mean.
8. **Code hygiene.** None of these changes a decision.
   - Exclude by site, not by row label, in the nested sd_T: the Chang'e-5 Zhang row currently keeps Chang'e-5.
   - Write the fine-box check into fine.json.
   - Make the Apollo 11 values in FLOOR_PARTS and in the fit consistent, or explain the difference.
9. **One release, all locales.** Update the 8 locales, the method page, the release README/CHANGELOG, place pages and the scoreboard together, as LHA-1.2.

## Deferred to LHA-1.3 (not blocking 1.2)

- Pair 3He and TiO2 soil by soil, or per station (Eberhardt, Bogard, Hintenberger primaries; Blewett 1997). Pre-register this, then rerun the R2 test.
- Base the floor on per-soil Apollo 16 spread (Sourcebook groups 16a-16c) instead of Chang'e aliquot scatter.
- Correct TiO2 for far-side ejecta dilution (Kaguya MI or a mixing term).

## Blockers

- Fixes 1 and 2. Without them the release is worse than LHA-1.1 and contradicts "not estimated above 70 deg".
- Fix 5. Without it the headline scientific claim is not robust.
- Everything else is disclosure and must ship with the same release, but needs no new computation.

## What changes for users

**Now:** nothing in the data. LHA-1.1 grids, tiles, totals and the scoreboard stay as they are. The only change allowed now is fix 6, the coverage wording, applied to the live method page as an LHA-1.1 documentation update.

**If the revised LHA-1.2 passes the gate:**
- Mare values follow titanium only. Tranquillitatis rises a little (median about 12.0 ppb). Western Procellarum and the far-side maria fall a little. Far-side highlands go to about 1.3 ppb.
- Mid and high-latitude cells read higher than before (up to about 2x at 60-70 deg) and carry a quality note.
- The low end is never 0 below 70 deg. It is an assumed floor of 0.85 ppb (or A, where A is lower), and it is shown as an assumption.
- The range keeps about the LHA-1.1 width, and the published range keeps all 9 landing sites inside.
- Its coverage is described honestly as roughly two in three.
- Nothing is shown above 70 deg, as before.
- Totals are quoted for below 70 deg only.
