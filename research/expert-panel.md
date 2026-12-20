# Expert panel on Helunar LHA-1.1 (2026-12-19)

Panel: a lunar geochemist (solar-wind volatiles, returned-sample noble gases), a space-resources industry analyst (Interlune, CLPS, He-3 market, DOE isotopes) and an ISRU mining systems engineer (excavation, heating, power, site constraints). Each reviewed the repo on its own, then read the other two reviews and answered them. The moderator checked every claim kept below against the repo (read only). "Verified" means the moderator reproduced it from the files.

## 1. Verdict (does it make sense?)

1. Yes as a reproducible baseline: an open, versioned copy of the TiO2 x fluence He-3 model (Johnson 1999, Fa and Jin 2007) with an unusually honest method page and a published failed held-out test.
2. Not yet as a quantitative map: the only two independent soils (Chang'e-5 3.74 ppb, Chang'e-6 4.42 ppb) read about 2.2x high and fall outside the stated range, and titanium explains less than half of the Chang'e-5 miss.
3. The pro tools carry none of that failure: "Confidence" rises with grade, polar sites get a He-3 prospect score with no He-3, the gates almost never fire, and tonnage figures use the central grade.
4. The 423,000 t total is a point value from a grid whose own low and high layers give about 67,000 to 1,320,000 t, and 61% of it sits in highland cells set by a 9-point fit intercept.
5. Fix the claims and the score first, then mint a DOI as LHA-1.2; lead any LPSC or LEAG abstract with the negative result, which all three experts found more credible than "first open He-3 map".

## 2. Consensus decisions, ranked by impact on credibility and usefulness

Backers: G = geochemist, I = industry analyst, E = ISRU engineer.

1. **Grade must be required in the prospect score (G, I, E).** Where: `web/src/atlas/score.ts` prospectScore; `web/src/atlas/ui/ProSection.tsx`; `web/src/atlas/reading.ts`. Verified: `masked()` nulls he3 above `HE3_MAX_LAT = 70`, and prospectScore rescales over the remaining factors, so a polar pick still gets a number. Fix: return score null with "He-3 not constrained here" when ppb is null; show the mining scenario only off the mask; any polar ranking gets its own named preset (for example "Polar volatiles").
2. **Mask per cell, not per circle centre (G, I, E).** Where: `web/src/atlas/reading.ts` lines 7, 15, 26 (`masked(id, p.lat)` tests the centre only, then `regionStats` averages every cell). Fix: exclude cells above 70 deg inside regionStats for he3, he3_low, he3_high and report the excluded share. Verified at global scale: cells above 70 deg add 4,052 t (about 1%) to the 423,327 t total; exclude them or say they are included.
3. **Rebuild "Confidence" so it does not track grade (G, I, E).** Where: `web/src/atlas/score.ts` lines 24 and 30 (`spread = (high - low) / ppb`, `confidence = 1 - ramp(spread, 0.2, 1)`). With a near-additive band, relative spread falls as central rises, so the factor rewards the unsampled high-Ti cells where both held-out checks failed. Fix: base it on he3_quality, distance to the nearest sampled site and a young-mare flag from crater-count unit ages (Hiesinger). Until then, rename it and say on the method page that it mostly tracks grade.
4. **Carry the held-out failure into every pro surface (G, I, E).** Where: site report pro block (`en.json` "pro", all locales); `web/src/atlas/ui/Report.tsx` lines 38 and 54 (`soilTonnesPerKg(he3, eff)` and `inPlace * eff` use the central grade); `data/release/lha-1.1/README.md` Known limits. Fix: one fixed line, "At both independently measured sites (Chang'e-5, Chang'e-6) the map read about 2.2x the measured value; treat values on young mare basalt as upper bounds." Show soil per kg and "could come out" as a range from he3_low to he3_high, low first. Label the score "ranking under the model, not validated". No fitted 2.2x factor goes into the grids (see section 3).
5. **State the Chang'e miss in numbers, not as "likely the titanium input" (G, I, E).** Where: `content/en/methodology.md` line 291 (all 8 locales); `research/independent-checks.md` last paragraph of the OMAT section; README Known limits; `decisions/log.md`. Verified: from formula A (methodology.md line 56), the CE-5 cell has Fn = 8.34 x 0.649 / (0.641 + 1.3 x 6.79) = 0.572; with the measured soil TiO2 of about 5.0 wt% the map would still read (0.641 + 6.5) x 0.572 / 0.649 = 6.3 ppb, 1.7x the measured 3.74. Titanium explains about 2.1 of the 4.6 ppb excess; the rest is retention or exposure (young surface, less developed regolith). Add the CE-6 counterfactual from the Li et al. 2024 bulk-soil TiO2, as a table in independent-checks.md.
6. **Inventory as a range with its split (G, I, E).** Where: `content/en/methodology.md` section 4 (lines 102 to 117) and line 180; story and FAQ "about 420,000 t"; manifest `inventory`. Verified from the Int16 grids: low 66,600 t, central 423,300 t, high 1,323,900 t; quality-1 (Lunar Prospector, highland) cells are 81.9% of area and 61.2% of mass, quality-0 (WAC) 12.1% of area and 37.8% of mass. Fix: publish low, central and high sums (reproducible from the release, no invented round bounds), say about 60% sits in highland soil resting mainly on two sites (Apollo 16, Luna 20), and add an intercept sensitivity.
7. **Regional medians next to the nearest measurement (G, I, E).** Where: manifest `inventory.medianPpb` (Western Oceanus Procellarum 10.27); methodology.md line 117; story chapter label "richest titanium plains". Fix: beside 10.3 ppb, "The one sample from these young Procellarum basalts (Chang'e-5) measured 3.7 ppb."
8. **Fix the documented grade ramp (G, I, E, unanimous).** Where: `content/en/methodology.md` line 202 says 3 to 30 ppb; `web/src/atlas/score.ts` line 27 uses `ramp(i.ppb, 3, 18)`. Verified. Fix: 18 ppb in all 8 locales, with the extrapolation reason (line 82 already gives it); add a test or generate the table from PRESETS and the ramp constants.
9. **Workable fraction instead of mean slope (G, I, E).** Where: `web/src/atlas/ui/ProSection.tsx` line 17 (`slopeDeg: m('slope')` is the region mean); `score.ts` gates. Rocks and regolith have no layers, so only the mean-slope gate can fire and over 50 to 300 km it rarely does. Fix: share of cells under 8 to 10 deg slope as Terrain, as a gate (for example under 30% workable is blocked) and as a multiplier on report tonnage; state that 474 m baseline slopes understate vehicle-scale slopes and that 0.25 deg cells (about 7.6 km) are reconnaissance only. Then ingest Diviner rock abundance and the Rajsic 2026 regolith model (S39) so the other gates work.
10. **Rewrite "What would change it next" (G, I, E).** Where: `content/en/methodology.md` lines 293 to 297 and story chapter 9 (all locales). Griffin-1 targets the south polar region inside the 70 deg mask, and Interlune's camera estimates He-3 from titanium and maturity, the model's own inputs, so it cannot test the map. Fix: name evolved-gas instruments (ispace MSOLO for Magna Petra, Interlune's 2028 extraction payload) and new lab values (Chang'e-5/6, Apollo ANGSA, grain-size separates) as the real tests; note that heated-soil data also test the release curve and the tuned capture factor.
11. **Market facts (I; E agrees on the NASA item; G agrees on Chang'e-6).** Where: `web/src/data/market.json`. Verified: line 231 "First government purchase of a resource from space" (reword as Interlune's claim, cite NASA's 2020 regolith purchases at 1 to 15,000 USD); duplicate 5 M USD SAFE at lines 959 and 1051 (merge); line 1083 "Bluefors deliveries may start" without the Earth-source caveat; Chang'e-7 at lat -89.6, lon 0 (line 629; set null or label a region marker); Chang'e-6 row line 549 still says "Can be studied for helium-3" (give 4.42 ppb, Zhang et al. 2026, and the CE-5 bulk value in its row); lead "Every number has a source and a date" (`en.json` line 151) while some sources have no date (add accessed dates or change the lead). Re-check the ispace Mission 3 date against ispace's own page before changing it.
12. **Hygiene, then the citable release (G, I, E).** Where: `web/src/atlas/he3.ts` lines 21 to 28 (`TRUCK_T`, `valueUsd`, a second `LITERS_PER_KG` computed at about 7,432 vs 7,430 in `mining.ts` line 18); `report.trucks` in every locale; `Report.tsx` line 58 recovery slider up to 0.9 while the chain tops out at 0.78. Fix: delete the dead code, keep one constant, drive recovery from mining.ts or cap and label it an override. After items 1 to 10: LHA-1.2 with a ground_truth.json scorecard (predicted, range, measured, inside or not, per release), a model card, Zenodo concept and version DOIs with LHA-1.0 archived (only `web/public/downloads/lha-1.1` exists today), the pipeline repo link and a real contact (`en.json` line 373 still says "Contact address coming at launch").

Also agreed, lower impact: soften "roughly constant levels through the upper 2 to 3 m" (methodology.md line 102) to layered variation of about 2 to 3x; label 1.66 t/m3 (`he3.ts` DEFAULTS, methodology.md line 106) as the 0 to 60 cm Carrier mean, conservative for 3 m, and drop "via Crawford 2015"; Earth view by great-circle distance from the sub-Earth point, cos d = cos(lat) cos(lon), not `lon <= 80` (`score.ts` line 31), with a terrain flag poleward of 80 deg; start the power factor at 65 deg where the illumination layer exists (`score.ts` line 32 uses 60); heat-recovery slider 0 to 85% (Mark II 324 GWh at 0% vs 48.6 GWh at 85%), Cp called a lower bound, and gas separation, liquefaction and haulage listed as not included; state whether the Slyuta "strongly bound" values (methodology.md line 130) and the Chang'e bulk totals are the same quantity, and plan to recompile the calibration from primary multi-soil analyses with weighted least squares.

## 3. Open disagreements

**A. Make model B (TiO2 only) or shielding s = 0 the central map now?**
- G: yes or caveat everywhere. The data reject the fluence term twice: LOO 3.34 (A) vs 2.76 (B) vs 2.68 (s = 0) ppb, and at CE-6 A misses by +5.47 vs B +5.15 (verified in independent-checks.md and the manifest).
- I and E: no swap in a patch. On n = 9 the LOO differences are within noise, and at CE-6 the 0.3 ppb gap is small against a 5 ppb miss that both share. Swapping after seeing the test is itself fitting to the test. Decide it in LHA-2 with the choice pre-registered.
- Moderator: all three accept the interim step. Keep A central, add "the one far-side soil measured so far (Chang'e-6) holds about half what near-side soils of similar titanium hold, so this is not confirmed" next to every far-side fluence claim (story.md line 64, faq.md line 53, methodology.md line 161), and add CE-6 to the shielding sweep.

**B. A held-out bias correction in the data (he3_low = central/2.2 where TiO2 > 5 wt%).**
- I proposed it, then withdrew it after G's counterfactual.
- G and E: wrong shape. Apollo 11 and 17 are high-Ti and fit; titanium explains less than half of CE-5; CE-6 local basalt is low-Ti and its soil is diluted by ejecta. What the two misses share is younger surface (and the far side for CE-6). n = 2 is a warning, not a calibration.
- Moderator: settled. No scalar in the grids. Wording is "at both held-out sites, the map read about 2x high", never "all young maria run 2.2x high".

**C. Trigger for a young-mare flag.**
- E: high TiO2 with low OMAT.
- G: OMAT already failed here (LOO 3.34 to 4.30) and reads the optical skin; use Hiesinger crater-count unit ages or the Rajsic regolith map.
- I: either is fine. Moderator: G's case is backed by the repo's own OMAT result; prefer unit ages.

**D. Hide or keep the prospect score.**
- I: hide it behind "show ranking under model assumptions", demote the percentile and the "harvester" preset (`score.ts` line 11, confidence weight 0), add a "Conservative" preset on he3_low.
- E: keep it visible after the structural fixes; hiding it does not fix it, and the multi-criteria method is the most professional part of the tool.
- Both agree on the "not validated" label, the Conservative preset and dropping or renaming the harvester preset.

**E. Order of DOI versus science fixes.**
- G: mint the DOI only after the claims are fixed, or the most-cited version will overstate.
- I originally ranked DOI with the science fixes, then put it last in the refined list. E did not object. Effectively settled: DOI with LHA-1.2.

**F. Depth in the score.**
- E: score grade as kg per workable km2 with min(regolith, 3 m); regolith must feed a workable-area fraction (share above about 1 m), not a cell mean.
- G: not before a regolith layer exists; it multiplies one unvalidated assumption by another. Keep ppb for now.

**G. Weight of the energy refinements.**
- E: heat recovery, Cp and gas separation belong with the score fixes.
- I: correct but lower priority, since the scenario already says "paper design"; only the "not included" line is urgent.

**H. Slyuta "bound" vs Chang'e "total" as a cause of the miss.**
- I: if Slyuta were bound-only (lower), the model would under-predict, so this is a reason to recompile, not an explanation; the Apollo 11 selection (15.1 vs 11.8 mean, methodology.md line 146) pushes the right way and should be quantified. G accepts recompiling as the fix.

## 4. Keep as is

- Fitting on the map's own TiO2 at the sample cells and publishing statistics for the model as shipped.
- Holding Chang'e-5 and Chang'e-6 out and printing the miss on the method page, FAQ, story ch. 9, README and independent-checks.md. The He-3 conversion (1 cm3 STP/g = 1.3456e5 ppb) is correct.
- "The range shown is built to cover the 9 calibration sites, so the fact that it does is not a test", word for word in every locale.
- The shielding sweep (2.68 to 3.67 ppb) and the admission that the samples prefer s = 0.
- Reporting the OMAT test without adopting it.
- The 18 ppb extrapolation line tied to 10084 (17.9 ppb), no clipping, area share stated (0.002%).
- Inventory stated as top 3 m, not comparable with full-depth totals; the +9% Carrier sensitivity.
- The 70 deg mask, grain-size, orange-glass and sample-loss caveats.
- The LHA-1.1 data release: GeoTIFFs in IAU_2015:30100, SHA256SUMS, CITATION.cff, CHANGELOG, low/high/quality layers.
- Gate-then-weighted-sum score with clamped ramps, editable weights in the link, missing factors dropped and named; min(slope, rocks) inside Terrain.
- The mining chain and its wording: Mark II check as calibration not test, release curve sourced and the 600 C point flagged, by-product ratios, "paper design, never tested on the Moon, not a reserve", no dollar value per site.
- Market: Interlune's price attributed as its own figure, the Cold Capture caveat on contract cards, Helion breeding its own He-3.
- No token; RFC 3161 + OpenTimestamps + Zenodo DOI per release.

## 5. Ideas for after launch

- LHA-2, pre-registered: stage 1 fits He-3 on 11 sites using measured soil TiO2 and Is/FeO maturity; stage 2 transfers from orbital proxies (TiO2, unit age or regolith thickness) with its own error in the range; A vs B decided here; predictions for any new sample written before the value is read.
- One ground_truth.json scorecard plus a page: every measured bulk He-3 value with method, DOI, date added and the residual at every release. Every new sample (Chang'e-7/8, MSOLO, Interlune) becomes a timestamped test.
- LPSC/LEAG abstract led by the negative result, for example "An open TiO2-fluence He-3 map overestimates two held-out Chang'e soils by about 2x: implications for exposure-dependent retention". Confirm the deadline by hand.
- Model card per release; places.csv with central, low, high, quality, percentile and score per preset; RSS/Atom feed from diffs of market.json, ground_truth.json and releases.
- Market: GAO-26-108053 as a dated demand signal and DOE's pricing rule on the price card; supply ordered actual, pilot, then a separate "could exist, not produced" group with figure years; a "who could test the map, and where" strip linking missions to atlas views.
- Engineering: polar vs mare trade card; Mark II and Interlune 100 t/h as machine presets; tornado chart of what moves kg/yr; a short engineering note on which numbers are measured, designed or tuned.
- Hold the "Helunar Index" (ranked sites) until at least one more held-out site agrees with the map.
- Invite the Chang'e-5/6 noble-gas authors and an Apollo curator to review LHA-1.2 and credit them.
- Do not cite "Kim et al." until the paper is found.
