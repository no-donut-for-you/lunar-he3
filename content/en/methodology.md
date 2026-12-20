---
id: methodology
title: "How the map is made"
lang: en
status: draft
updated: 2026-12-20
model: "LHA-1.1"
---

# How the map is made

## The short version

Nobody has measured helium-3 across the whole Moon. Lab values from 9 Apollo and Luna landing sites are used to tune the map, all on the side that faces Earth. Chang'e-5 and Chang'e-6 soils have been measured too, but their values are not yet in our fit. Everywhere else, we estimate.

Our model, LHA-1.1, uses two clues. The first is titanium, mapped from orbit: soils rich in the titanium mineral ilmenite hold helium best. The second is how much solar wind a place receives. In our model the center of the near side gets about 65% of what the far side gets, because Earth's magnetic tail shades it for a few days each month. The samples cannot confirm this, and the one far-side soil measured so far (Chang'e-6) suggests that helium follows ilmenite, not the extra solar wind.

At a site the model was not tuned on, expect it to be off by about 3.3 ppb. At Chang'e-6, measured but kept out of the fit, the map reads about 2.2 times the measured value. At Chang'e-5 two published measurements disagree (3.7 and 11.2 ppb), and the map's 8.3 ppb lies between them. The range shown is built from the 9 calibration sites. Tested fairly: 7 of 9 landing sites inside the range (leave-one-out), 1 of 3 independent values. Above 70° latitude we make no claim.

## Technical description

### 1. What is mapped

| Quantity | Symbol | Unit |
|---|---|---|
| ³He concentration in the mixed upper regolith | C | ppb by mass (ng/g) |
| Low and high end of the range | C_low, C_high | ppb by mass |
| Quality code (which titanium source, constrained or not) | Q | 0, 1, 2 |
| ³He per unit area to 3 m depth | I | g/m² (1 g/m² = 1 t/km²) |
| Inventory over a region | M = Σ I · A_cell | tonnes |

### 2. Model LHA-1.1

LHA-1 follows the structure of Fa and Jin (2007) [S5] and Johnson et al. (1999) [S7]: ³He rises linearly with TiO₂ and scales with the solar wind fluence a place receives. The original Fa and Jin coefficients are not openly available, so LHA-1 fits its own coefficients on open, published site values [S23]. Version 1.1 fits them on the TiO₂ the map itself reads at each sample site, so the statistics below describe the map as published.

**Step 1. Titanium, T (wt%).** A blend of LROC WAC TiO₂ [S26], averaged to 16 pixels per degree, and Lunar Prospector gamma ray TiO₂ (Prettyman et al. 2006) [S28]. Below 2 wt% the WAC product only reports a placeholder (its producers state that variations below this detection limit do not match real abundance), so the blend uses WAC alone at 2.5 wt% or more, Lunar Prospector alone at 1.5 wt% or less, and a linear mix in between, with the mixing weight lightly smoothed so no seam shows. From 68° to 70° latitude it fades to Lunar Prospector, which is used alone above 70°. Floor 0.3 wt%. Each cell keeps a quality code: 0 = mostly WAC, 1 = mostly Lunar Prospector (WAC near or below its detection limit), 2 = above 70° latitude.

**Step 2. Normalized solar wind fluence, Fn (0 to 1).** Let λ be latitude and p the angular distance in longitude from the sub-Earth meridian (0 to π, radians). Following Fa and Jin (2007) as written out by Shukla et al. (2020, eq. 4) [S5, S24], the share of a lunation's sun-angle weighted flux that is not lost inside the magnetotail is g(p)/2:

```
g(p) = 2 + sin(p - fπ) - sin(p + fπ)    if p <= π(0.5 - f)
g(p) = 1 + sin(p - fπ)                  if π(0.5 - f) < p <= π(0.5 + f)
g(p) = 2                                if p > π(0.5 + f)
Fn   = cos(λ) · (2 - s · (2 - g(p))) / 2
```

- f = 4.5 / 29.53 = 0.152: the Moon spends about 4.5 days of each lunation inside Earth's magnetotail, around full Moon (Hapgood 2007) [S44]. Published crossing times run from about 4 to 6 days (NASA gives about six [S8]); 4.5 days is the Hapgood value, and Shukla et al. (2020) test f from 0.14 to 0.27 [S24].
- s = 0.77: the share of the flux the tail blocks while the Moon is inside it (our derivation, not a Hapgood number). Inside the tail the Moon still meets the plasma sheet for about 25 of the roughly 108 hours (Hapgood 2007 gives 10 to 40 hours a month) [S44].
- The days removed are those when the Sun is high over the center of the near side, so they count heavily in a sun-angle weighted total. The result is Fn = 0.65 at the near-side center and 1.00 on the far-side equator.

The samples cannot constrain this shielding. Refitting with s from 0 (no shielding) to 1 (full shielding) gives leave-one-out errors from 2.68 to 3.67 ppb, best with no shielding at all. We keep s = 0.77 because the physics of the magnetotail requires some shielding, and because the version without fluence (B) is part of the range. The Chang'e-6 soil is a second hint against the extra far-side fluence: Zhang et al. (2026) find its helium about 2.5 times lower than Chang'e-5 soil from the same laboratory, in step with its ilmenite (about 2.8 times lower), not with the extra solar wind the model gives the far side (section 12) [S46, S49].

**Step 3. Concentration (central value, calibration A).**

```
C = (0.641 + 1.300 · T) · Fn / 0.649
```

0.649 is the mean Fn of the six Apollo sites, so the bracket is the concentration under Apollo-average exposure.

**Step 4. Two alternative versions, used for the range.**

| Version | Formula | Basis |
|---|---|---|
| A, LHA-1.1 (central) | (0.641 + 1.300·T) · Fn / 0.649 | Fitted on 9 site values with the map's TiO₂ [S23] |
| B, TiO₂ only | 0.825 + 1.430·T | Same 9 sites, no fluence term |
| C, Ding et al. 2023 | 1.379 + 1.072·T | Published fit on Apollo 12, 14, 15, 16, 17 soils, R² = 0.81 [S25] |

**Step 5. Range.** In each cell:

```
w      = 3.34 ppb + 1 ppb × L   (L = Lunar Prospector share of the TiO₂ blend, 0 to 1)
C_low  = max(0, min(A, B, C) - w)
C_high = max(A, B, C) + w
```

3.34 ppb is the root-mean-square leave-one-out error of calibration A at the 9 sites (section 5). The extra ppb, in full where only Lunar Prospector is used, reflects the coarse (about 60 km) Lunar Prospector titanium.

**Step 6. Maturity.** Fa and Jin (2007) and Johnson et al. (1999) include soil maturity. No published coefficient was available to us, so LHA-1.1 leaves maturity out. The optical maturity (OMAT) map is shown as a separate layer for context only.

**Step 7. Flags.**
- Values above 18 ppb are marked as extrapolation. The highest bulk-soil value we found is 17.9 ppb (one analysis of Apollo 11 soil 10084) [S22]. Values are not clipped. Only a few small spots exceed 18 ppb (about 0.002% of the mapped area). The highest is about 22 ppb, near 6° N, 9° W. WAC titanium values above 15 wt% poleward of 60° are dropped as artifacts, because the titanium map's producers warn against trusting high-latitude anomalies.
- Above 70° latitude (quality 2) the atlas shows the model as not constrained. There are no samples there, the WAC titanium map stops at 70°, and nobody knows whether very cold polar soil keeps extra helium (section 8).

### 3. Inputs

The analysis grid is 0.25° (1440 × 720 cells), simple cylindrical, on the IAU Moon sphere of radius 1,737.4 km, east-positive longitude from -180° to 180°. One cell is about 7.6 km across at the equator. The display maps use the same model at 16 pixels per degree (about 1.9 km).

| Input | Dataset | Native resolution and coverage | Credit |
|---|---|---|---|
| TiO₂ wt% (alone at 2.5 wt% or more, blended from 1.5 to 2.5 wt%) | LROC WAC TiO₂ (Sato et al. 2017) [S26]. https://pds.lroc.im-ldi.com/data/LRO-L-LROC-5-RDR-V1.0/LROLRC_2001/DATA/SDP/WAC_TIO2/ | 400 m, 70° S to 70° N. Values above 15 wt% are flagged by the producers as unreliable | NASA/GSFC/Arizona State University |
| TiO₂ wt% (alone at 1.5 wt% or less and above 70°, blended from 1.5 to 2.5 wt%) | Lunar Prospector gamma ray spectrometer TiO₂ (Prettyman et al. 2006) [S28]. https://pds-geosciences.wustl.edu/missions/lunarp/reduced_special.html | 2° (about 60 km), global | NASA/LANL Lunar Prospector GRS team |
| FeO and maturity (context layers) | Kaguya Multiband Imager FeO and optical maturity (Lemelin et al.) [S27]. https://asc-pds-services.s3.us-west-2.amazonaws.com/mosaic/Lunar_MI_mineral_maps/4ppd/ | 0.25°, 50° S to 50° N | JAXA/SELENE; hosted by USGS Astrogeology |
| Basemap | LROC WAC global mosaic, 64 pixels per degree [S30] | about 474 m, global | NASA/GSFC/Arizona State University |
| Elevation, slope | LOLA gridded data record LDEM_64 [S29] | about 474 m, global | NASA/GSFC LOLA Science Team |
| Sunlight, permanent shadow | LOLA average illumination and permanently shadowed region maps (Mazarico et al. 2011) [S31]. https://imbrium.mit.edu/EXTRAS/ILLUMINATION/ | 240 m source, averaged to about 950 m, poleward of 65° | NASA/GSFC |
| Temperature | Diviner bolometric maximum and minimum (Williams et al. 2017) [S45] | 0.5°, global | NASA/GSFC/UCLA |
| Calibration values | Site ³He values (section 5) | point | see section 5 |

**Near-side detail product (he3_fine).** A second helium-3 map uses the same model (LHA-1.1, same coefficients, not refitted) with the WAC titanium at its own pixel of about 400 m (1/76°) instead of averaged to 0.25°. It covers 60° S to 60° N and 90° W to 90° E, the near-side maria where lunar companies look; the box has no mare mask, so highlands inside it are computed too. The atlas draws it when you zoom in there. Reports and site screening still take their numbers from the 0.25° grid. Averaged back to 0.25° cells, it matches the published grid within 0.25 ppb in 99.99% of cells. It is not part of the release files. Its limits:

- The uncertainty is not smaller. The range is still that of LHA-1.1 (leave-one-out error 3.34 ppb plus the spread of versions A, B and C), fitted on 9 sites. A 400 m pixel does not have a 400 m error.
- The fit used titanium averaged over 0.25° cells. Using it on 400 m pixels assumes that helium-3 follows titanium the same way at both scales; nothing tests that yet.
- WAC titanium below 2 wt% is a 1 wt% placeholder from the producers, so where WAC dominates the blend such pixels read 1 wt%.
- There is no maturity term, so fresh craters, which hold less helium, are not marked down. At 400 m this matters more than at 7.6 km.
- Values above 18 ppb are extrapolation, as on the main map. A single bright pixel is more likely an error in the titanium map than rich soil.
- The Chang'e-5 and Chang'e-6 checks apply unchanged (at Chang'e-6 the map reads about 2.2 times the measured value).

### 4. From concentration to inventory

Apollo drill cores show implanted gases at roughly constant levels through the upper 2 to 3 m, because small impacts keep stirring the soil [S1, S2]. All published mining designs also work to 3 m [S22, S34]. For inventory the atlas uses:

```
I [g/m²] = C [ppb] × 1e-9 × ρ × d
ρ = 1,660 kg/m³ (Carrier et al. 1991, via Crawford 2015) [S33, S1]
d = 3 m
```

This gives about 5 mg/m² per ppb (5 kg per km² per ppb). At the median of Mare Tranquillitatis (11.3 ppb) that is about 56 kg per km²; at 20 ppb, the highest published model estimates [S1, S5], it is about 100 kg per km².

**Results (LHA-1.1, top 3 m).**

| Area | Median ³He (ppb) | Measured soil in the area (ppb) |
|---|---|---|
| Mare Tranquillitatis | 11.3 | Apollo 11: 15.1 [S23] |
| Western Oceanus Procellarum | 10.3 | Chang'e-5: 3.7 and 11.2, two studies [S32, S49] |
| Far-side highlands | 1.6 | none |

Global total to 3 m, summed from the low, central and high layers: about 67,000 t low, 423,000 t central and 1,320,000 t high. For comparison, Fa and Jin (2007) give about 650,000 t [S5].

- About 61% of the central total sits in low-titanium cells (quality 1, mostly highlands). There the value rests mainly on the intercept of a fit to 9 sites. Moving the intercept across its leave-one-out range gives 241,000 to 685,000 t.
- About 1% lies above 70° latitude, where the atlas makes no claim. Without it the central total is about 419,000 t.

Choices that change the total:
- A depth-dependent density (Carrier profile) gives 5,440 kg per m² of column to 3 m instead of 4,980, about 9% more [S33].
- The full regolith is thicker than 3 m: about 4 to 8 m on the maria (4.4 to 8.1 m) and about 10 m in the highlands [S23], or about 4 m and 6 m in a 2026 crater-based map [S39]. Counting the full depth would raise totals, mostly in the highlands.

This is why published global totals differ by about four times (section 7). The atlas reports totals to 3 m only, and says so.

### 5. Calibration and validation

**Data.** For each Apollo and Luna site we use the "most representative" bulk-soil ³He value compiled by Slyuta et al. (2007) [S23]. Slyuta et al. give these as values for strongly bound (implanted) ³He; they are their selection from earlier laboratory studies, not new measurements. The titanium is the mean the map reads over the 3 × 3 fine cells (0.0625°, about 6 km across in all) around each landing site, and the map values in this table and in section 12 are the model at that point. One 0.25° cell of the downloadable he3.tif covers a wider area and can differ by up to about 1 ppb (Apollo 11: 10.8 ppb in its cell, 11.1 here). The area medians in section 4 (Mare Tranquillitatis 11.3 ppb) are a third, wider measure.

**Map against the 9 sites (LHA-1.1, as published).**

| Site | Measured ³He (ppb) | Map central (ppb) | Map range (ppb) | Map TiO₂ (wt%) | Inside range? |
|---|---|---|---|---|---|
| Apollo 11 | 15.1 | 11.1 | 6.3 to 15.2 | 7.7 | yes, at the very top |
| Apollo 12 | 7.1 | 3.7 | 0.3 to 7.4 | 2.2 | yes |
| Apollo 14 | 5.7 | 5.2 | 0.7 to 10.1 | 3.5 | yes |
| Apollo 15 | 4.4 | 2.9 | 0 to 7.9 | 2.0 | yes |
| Apollo 16 | 1.4 | 1.5 | 0 to 6.4 | 0.6 | yes |
| Apollo 17 | 8.0 | 8.9 | 4.6 to 13.4 | 6.3 | yes |
| Luna 16 | 7.9 | 10.9 | 4.8 to 14.3 | 6.3 | yes |
| Luna 20 | 3.1 | 4.0 | 0 to 8.3 | 2.0 | yes |
| Luna 24 | 3.4 | 6.4 | 1.7 to 9.8 | 3.4 | yes |

Apollo 11: Slyuta's 15.1 ppb is above the mean of 11 bulk analyses of soil 10084 (11.8 ppb, range 9.2 to 17.9) [S22]. Against 11.8 the map would be closer.

**Fit statistics (9 sites, map TiO₂).**

| Version | R² | RMSE | Leave-one-out RMSE |
|---|---|---|---|
| A, LHA-1.1 (central) | 0.61 | 2.37 ppb | 3.34 ppb |
| B, TiO₂ only | 0.74 | 1.94 ppb | 2.76 ppb |
| C, Ding 2023 (not fitted here) | 0.65 | 2.26 ppb | |

**What this means, plainly.**
- At a site the model was not tuned on, the error is about 3.3 ppb (leave-one-out). That is why the range is widened by 3.34 ppb.
- At the 9 sites themselves the map is off by about 2.4 ppb on average. It is too low at Apollo 11 (by 4.0 ppb; the measured value lies inside the range shown, at its very top) and too high at Luna 24 (about 1.9 times the measured value).
- At Chang'e-6, an independent site, the map reads about 2.2 times the measured value. At Chang'e-5 two published measurements disagree, and the map lies between them (section 12).
- The fit is on 9 points. Nine points cannot pin down a model with this many choices.
- On these sites, the model with the fluence term (A) does not fit better than titanium alone (B). We keep A as the central map because the physics requires a fluence term, and keep B in the range because the samples do not confirm it.
- All 9 sites are on the near side, at low to mid latitudes, and mostly on maria. Nothing calibrates the far side or the poles.
- The map compares an average over a 7.6 km cell with a few grams from one spot.
- Bulk-soil values hide strong grain-size effects. Most of the helium sits in grains finer than 100 µm. In one Apollo 17 soil, ³He falls from 8.8 ppb in the finest fraction to 1.0 ppb in coarse grains [S24].
- Samples may have lost helium during collection and storage, perhaps up to 40% [S1]. That would make all values, and the calibration, too low.

**Kept out of the fit.** Chang'e-5 (Oceanus Procellarum, 2020) and Chang'e-6 (far side, 2024) soils are not used to tune the map. They serve as independent checks (section 12) [S32, S46, S49]. Adding them to the fit would make a new model version.

### 6. Resolution

- Analysis grid: 0.25° (about 7.6 km at the equator).
- Display maps: 16 pixels per degree (about 1.9 km), from the same formula.
- The real detail is coarser than the pixels: where titanium comes from Lunar Prospector (quality 1 and 2) it is about 60 km, and a model fitted on 9 sites cannot resolve local variation. Read the map at the scale of a lava plain, not a crater.

### 7. Uncertainty

- The range shown is the spread of versions A, B and C in each cell, widened by 3.34 ppb on each side, plus up to 1 ppb where titanium comes from Lunar Prospector (section 2, step 5). It is a model spread, not a formal confidence interval.
- The range is widened by the leave-one-out error of the 9 calibration sites, so the published range covering them is expected, not a test. The test: 7 of 9 landing sites inside the range (leave-one-out), 1 of 3 independent values. At Chang'e-6, an independent site, the measured value falls below the range. At Chang'e-5 the lower of the two published values falls below it and the higher one inside it (section 12).
- It does not include errors in the titanium maps, the magnetotail shielding (section 2, step 2), or possible sample handling loss (0% to +40%). As a rough judgement, not a computed interval, mare values may be off by about half and highland values by a factor of two or more.
- Published global totals span about four times, mainly because of depth and density choices: about 650,000 to 660,000 t (Fa and Jin 2007 and 2010) [S5, S6], about 1 million t (Wittenberg et al. 1986) [S4], and about 2.5 million t (Slyuta et al. 2007, with 87% of it in thick highland soil, counting 4.4 to 10.1 m of regolith at 1,900 to 2,000 kg/m³) [S23]. Our central 423,000 t (low 67,000 t, high 1,320,000 t) counts the top 3 m only and is not directly comparable with full-depth totals.

### 8. Limitations

1. **The poles are unknown.** The model predicts low polar values, because polar soils are low in titanium and get the solar wind at a low angle. Some authors argue that very cold polar soil could hold twice as much helium or more (up to about 44 ppb in one theoretical estimate) [S23]; Crawford (2015) states that this "is not currently known" [S1]. The atlas shows "not constrained" above 70°.
2. **The best spots are unsampled.** The highest central values lie in places with no samples.
3. **Titanium stands in for ilmenite.** Glassy, titanium-rich soil holds helium poorly: Apollo 17 orange glass has 8.6 wt% TiO₂ but only 1.1 ppb in its finest fraction [S24]. Chang'e-5 work found helium held in bubbles in the glassy rims of ilmenite grains [S13].
4. **Highland titanium is coarse.** Below 2 wt% the titanium comes from Lunar Prospector at about 60 km, so highland values are smooth averages.
5. **No maturity term.** Fresh crater ejecta probably hold less helium than the map shows.
6. **Concentration is not reserve.** The map shows what may be in the soil, not what could be recovered or sold. The scenario tools (sections 9 and 10) are scenarios under assumptions.
7. **The picture is static.** The model does not simulate helium loss over time.

### 9. Prospect score

The prospect score ranks places under stated assumptions, from 0 to 100. It is not a resource estimate; a classified mineral resource needs sampling on the ground. All weights are editable, and the link encodes them so a shared map can be reproduced.

**Not validated.** The score ranks places under the model's assumptions. No measurement has tested the ranking, and at Chang'e-6 the map read about 2.2 times the measured ³He (section 12). The 0.25° analysis cells (about 7.6 km) are for reconnaissance only.

**Gates.** A place gets no score if any of these is true (when the layer is available): less than 20% of the circle is workable (slope at most 10°; where that share is not available, mean slope above 15°), rocks cover more than 5% of the surface, regolith thinner than 1 m (this gate never fires: the modelled thickness is at least 2.5 m everywhere). There is also no score where ³He is not estimated (above 70° latitude): the other factors cannot stand in for grade.

**Factors.** Each factor becomes a number from 0 to 1 with a clamped linear ramp, `s = clamp((x - x0) / (x1 - x0), 0, 1)`.

| Factor | Input | Score 0 at | Score 1 at | Default weight | Why |
|---|---|---|---|---|---|
| Grade | LHA-1.1 central ³He (ppb) | 3 ppb | 18 ppb | 35 | Output rises in step with grade; 18 ppb is the highest measured bulk soil, and values above it are extrapolation |
| Mineable depth | min(regolith thickness, 3 m), modelled regolith layer (Rajšić et al. 2026) [S39] | 1 m | 3 m | 0 | Designs dig to 3 m [S22, S34]. The modelled thickness is at least 2.5 m everywhere, so the factor would read 0.75 to 1 at every place and cannot tell places apart: weight 0 |
| Terrain | lower of the workable score (share of the circle with slope at most 10°, from 237 m LOLA pixels: 30% gives 0, 90% gives 1) and the rock score (Diviner rock cover: 0.5% or less gives 1, 2% or more gives 0) [S29, S54] | | | 30 | A rich but rough place is not a prospect; taking the lower score stops a flat but rocky place scoring well. A cell mean above 2% rocks means fresh ejecta somewhere in the cell |
| Ground truth nearby | ³He input quality (camera titanium 1, Lunar Prospector 0.5, above 70° 0) × distance to the nearest site with measured ³He (1 within 100 km, falling to 0.3 at 1,500 km and beyond) | | | 10 | Places far from any measured soil, or on coarse titanium, are discounted; the factor does not rise with grade |
| Earth contact | longitude from the sub-Earth point: within 80° gives 1, 80° to 100° gives 0.5, beyond gives 0 | | | 10 | Direct radio contact with Earth avoids a relay satellite |
| Sunlight | average sunlight, used only above 60° latitude | 40% | 90% | 5 | Near the equator sunlight is about 50% everywhere, so it does not separate places |

**Inputs.** Since 2026-12-20 Terrain uses two layers measured from orbit: the share of 237 m LOLA pixels at most 10° steep, and Diviner rock cover (rocks about 1 m and larger) [S54]. Both are means over 0.25° cells (about 7.6 km), and a 474 m slope baseline hides boulders and small craters, so real ground is rougher. Where the workable share is missing, Terrain uses the mean-slope cells. Sunlight is used only above 60° latitude (by design, see the table).

Away from the poles, the Balanced weights therefore reduce to Grade 35, Terrain 30, Ground truth nearby 10 and Earth contact 10, rescaled to 41%, 35%, 12% and 12%.

**Combining.** `Score = 100 × Σ(wᵢ · sᵢ) / Σwᵢ`, over the factors whose input layer exists at that place. If a layer is missing, that factor is left out, the weights are rescaled, and the site report says which factor is missing.

**Presets.**

| Preset | Grade | Depth | Terrain | Ground truth nearby | Earth contact | Sunlight |
|---|---|---|---|---|---|---|
| Balanced (default) | 35 | 0 | 30 | 10 | 10 | 5 |
| Grade only | 100 | 0 | 0 | 0 | 0 | 0 |
| Lander-safe | 25 | 0 | 50 | 10 | 10 | 0 |
| Equatorial harvester | 40 | 0 | 35 | 0 | 15 | 0 |

The template is the multi-criteria method used to rank Artemis III landing regions (Peña-Asensio et al. 2025) [S37]. We found no published method that combines ³He grade with engineering factors.

### 10. Mining scenario

The calculator answers "what would one machine produce here, under these assumptions?". It is a scenario, not a reserve, and never a forecast.

**Defaults.**

| Input | Default | Source |
|---|---|---|
| Grade C | LHA-1 central value at the site | section 2 |
| Digging depth d | 3 m | Wisconsin Mark II and III miners [S34, S35] |
| Bulk density ρ | 1.66 t/m³ | [S33]; matches the Mark II trench (1,258 t/h ÷ (11 m × 3 m × 23 m/h)) [S34] |
| Digging rate R | 100 t/h | Interlune excavator design target, not demonstrated [S40] |
| Hours per year H | 3,942 h (daylight only, solar heat) | [S22, S35] |
| Sieving to fines | on: keeps 45% of the mass and 90% of the ³He | [S22, S34] |
| Heating temperature | 700 °C | [S22, S34] |
| Release fraction | from the curve below; 0.85 at 700 °C | [S22, S43] |
| Capture and isotope separation | 0.90 | assumption, chosen so the chain reproduces the Mark II output |
| Heat recovery | 85% | [S22, S34] |
| Heat capacity | 0.78 kJ/(kg·K) | derived from the Wisconsin heater (82 MW for 157 kg/s heated by 670 K) [S22] |
| Electricity | 0.28 kWh per tonne dug | derived from Mark III (350 kW for 1,258 t/h) [S35] |
| Liters per kg | 7,430 L/kg | molar mass 3.016 g/mol, 22.414 L/mol |

**Release curve** (cumulative ³He released, straight lines between points): 0 at 20 °C, 0.50 at 500 °C, 0.70 at 600 °C (interpolated, not measured), 0.85 at 700 °C, 0.95 at 800 °C, 0.96 at 900 °C. Measured points: about 50% by 500 °C and about 95% by 800 °C for Apollo 11 soil 10084 (Pepin et al. 1970) [S42], and 80% to 90% at 700 °C (Gibson 1971) [S43].

**Formulas.**

```
dug      = n × R × H                                 tonnes per year
area     = dug / (ρ × d × 10⁶)                       km² per year
heated   = dug × 0.45                                tonnes per year (sieving on)
η        = 0.90 × release(T) × 0.90                  overall recovery (0.69 at 700 °C)
He3      = dug × 1000 × C × 10⁻⁹ × η                 kg per year
liters   = He3 × 7,430
heat     = heated × 1000 × 0.78 × (T - 30) × (1 - 0.85) / 3.6×10⁶   MWh (thermal) per year
power    = heat / H                                  MW while running
electric = dug × 0.28 / 1000                         MWh per year
gas_i    = He3 × k_i
```

By-products k (kg released per kg of ³He, one Apollo 11 soil heated to 700 °C, indicative only) [S22]: hydrogen 6,100; helium-4 3,100; water 3,300; carbon monoxide 1,900; carbon dioxide 1,700; methane 1,600; nitrogen 500.

**Consistency.** With the Mark II inputs (1,258 t/h, 3,942 h, 10 ppb), the calculator gives about 34 kg per year, about 1 km² per year and about 48 GWh of heat, close to the published 33 kg per year [S34, S35]. This is a calibration, not an independent test: the capture factor was chosen to match it.

**What one 100 t/h machine gives** (daylight only, defaults): about 2.7 kg per year at 10 ppb and 5.4 kg per year at 20 ppb. For scale, 10,000 liters a year, the largest announced purchase, is about 1.35 kg.

**Not included.** Launch and delivery cost, machine wear and repair, night operation, lunar dust, and the energy and cost of shipping the product to Earth. Mechanical release (crushing or stirring instead of heating) is not modeled: it worked on helium-implanted simulant in the lab but has not been shown on real lunar soil [S22].

### 11. Reproducibility

- The model code is in the open pipeline (`pipeline/he3_model.py`), and each published grid carries the model id (LHA-1.1) and its inputs in its manifest.
- Any change to coefficients, inputs or the calibration table gets a new model version and a dated note saying what changed and why.

### 12. What would change this map

**Independent checks.** Two Moon soils were kept out of the fit and used as a test. Their ³He comes from the published ⁴He amounts and ³He/⁴He ratios.

| Site | Measured ³He (ppb) | Map central (ppb) | Map range (ppb) | Inside range? |
|---|---|---|---|---|
| Chang'e-5 (2020, Oceanus Procellarum), Li et al. 2023 | 3.74 (2.53 to 4.56) | 8.3 | 5.0 to 13.9 | no |
| Chang'e-5, Zhang et al. 2024 | 11.2 (about 10.1 to 12.3) | 8.3 | 5.0 to 13.9 | yes |
| Chang'e-6 (2024, far side), Zhang et al. 2026 | 4.42 (2.69 to 5.99) | 9.9 | 4.6 to 13.2 | no |

At Chang'e-6 the map reads about 2.2 times the measured value, outside the range shown [S46]. At Chang'e-5 the two published measurements disagree by about three times: 3.7 ppb (Li et al. 2023) and 11.2 ppb (Zhang et al. 2024), both bulk soil measured the same way, on different scoops [S32, S49]. The map's 8.3 ppb lies between them, so Chang'e-5 neither confirms nor rejects the map until a third measurement settles it.

**How much of the miss is titanium.** We ran the map again at each site with the TiO₂ measured in the returned soil in place of the orbital value, same fluence and range rule [S51, S52]. At Chang'e-5 (map 6.8 wt%, soil 5.0 wt%) the map would read 6.3 ppb: titanium explains about 45% of the miss against Li et al. 2023, and the rest is probably weaker helium retention in young, less developed soil. At Chang'e-6 (map 6.1 wt%, soil 2.7 wt%, diluted by ejecta from outside the mare) it would read 4.8 ppb, close to the measured 4.42: titanium explains about 93% of the miss.

**Far-side solar wind.** Zhang et al. (2026) find Chang'e-6 helium about 2.5 times lower than Chang'e-5 soil measured in the same laboratory, with ilmenite about 2.8 times lower, and conclude that helium follows ilmenite. Our fluence term gives the Chang'e-6 site about 1.3 times the solar wind of Chang'e-5, which moves the predicted ratio away from the measured one. One pair of sites cannot settle it, but it is evidence against the extra far-side fluence in version A (and for version B, which has none) [S46, S49]. LHA-1.1 does not act on it yet.

Adding soil maturity (Kaguya OMAT) as a second clue did not help: as a linear term it raised the leave-one-out error from 3.34 to 4.30 ppb. Read high values on young lava plains with this in mind.

**What would change it next.**

- Instruments on landers that heat soil and measure the gas it gives off. NASA's MSOLO mass spectrometer, booked by Magna Petra on an ispace lander (now Mission 4 or later, planned for 2029), and Interlune's NASA-funded extraction payload, planned on a commercial lander in 2028 [S47, S53]. Heated-soil data would also test the release curve and the capture factor (section 10).
- Lab helium-3 values from returned samples: more Chang'e-5 and Chang'e-6 soil, and future sample-return missions. Chang'e-7 and Chang'e-8 do not bring soil back.

What will not test it: Griffin-1 (no earlier than January 2027) lands near the south pole, inside the area above 70° where the map makes no claim. And cameras, in orbit or on a rover such as Interlune's on Griffin-1, read titanium and soil maturity, the model's own clues, so their estimates cannot check a map built from the same clues [S47].

Each new measurement is compared with the map as published, and any change to the model gets a new version (section 11).

## Sources

- **S1** Crawford, I. A. (2015). Lunar resources: a review. *Progress in Physical Geography* 39(2), 137 to 167. https://doi.org/10.1177/0309133314567585 (preprint https://arxiv.org/abs/1410.6865)
- **S2** Fegley, B. and Swindle, T. D. (1993). Lunar volatiles: implications for lunar resource utilization. In *Resources of Near-Earth Space*, University of Arizona Press. Cited through S1.
- **S4** Wittenberg, L. J., Santarius, J. F. and Kulcinski, G. L. (1986). Lunar source of ³He for commercial fusion power. *Fusion Technology* 10, 167 to 178. https://doi.org/10.13182/FST86-A24972
- **S5** Fa, W. and Jin, Y.-Q. (2007). Quantitative estimation of helium-3 spatial distribution in the lunar regolith layer. *Icarus* 190, 15 to 23. https://doi.org/10.1016/j.icarus.2007.03.014
- **S6** Fa, W. and Jin, Y.-Q. (2010). Global inventory of helium-3 in lunar regolith estimated by multi-channel microwave radiometer on Chang'E-1. *Chinese Science Bulletin* 55, 4005 to 4009. https://doi.org/10.1007/s11434-010-4198-9
- **S7** Johnson, J. R., Swindle, T. D. and Lucey, P. G. (1999). Estimated solar wind-implanted helium-3 distribution on the Moon. *Geophysical Research Letters* 26(3), 385 to 388. https://doi.org/10.1029/1998GL900305
- **S44** Hapgood, M. A. (2007). Modelling long-term trends in lunar exposure to the Earth's plasmasheet. *Annales Geophysicae* 25, 2037 to 2044. https://doi.org/10.5194/angeo-25-2037-2007
- **S45** Williams, J.-P., Paige, D. A., Greenhagen, B. T. and Sefton-Nash, E. (2017). The global surface temperatures of the Moon as measured by the Diviner Lunar Radiometer Experiment. *Icarus* 283, 300 to 325. https://doi.org/10.1016/j.icarus.2016.08.012
- **S8** NASA Science (2008). The Moon and the magnetotail ("takes about six days to cross"; the model uses Hapgood's 4.5 days, step 2). https://science.nasa.gov/science-news/science-at-nasa/2008/17apr_magnetotail
- **S12** NASA JPL, PIA00302, Nearside of Earth's Moon as seen by Clementine (maria cover about 16% of the surface). https://www.jpl.nasa.gov/images/pia00302-nearside-of-earths-moon-as-seen-by-the-clementine-spacecraft
- **S13** Li et al. (2022). Taking advantage of glass: capturing and retaining the helium gas on the Moon. *Materials Futures* 1, 035101. https://doi.org/10.1088/2752-5724/ac74af. Chang'e-5 ilmenite helium bubbles. Press coverage: Chinese Academy of Sciences (2026-07-24), https://english.cas.cn/newsroom/cas-in-media/202607/t20260729_1179339.shtml
- **S14** Maybell Quantum supply agreement with Interlune. The Quantum Insider, 2025-05-08. https://thequantuminsider.com/2025/05/08/maybell-quantum-secures-helium-3-supply-from-interlune-for-scalable-cryogenics/. Dilution refrigerators hold about 5 to 40 liters each (PostQuantum, 2026-05-23), https://postquantum.com/building-quantum-computers/quantum-cryogenic-infrastructure-helium3/
- **S22** Olson, A. D. S. (2021). Lunar helium-3: mining concepts, extraction research, and potential ISRU synergies. AIAA ASCEND 2021, NASA KSC. https://ntrs.nasa.gov/citations/20210022801 (cites Hintenberger et al. 1970 for soil 10084 and Pepin et al. 1970 for release with temperature)
- **S23** Slyuta, E. N., Abdrakhimov, A. M. and Galimov, E. M. (2007). The estimation of helium-3 probable reserves in lunar regolith. LPSC XXXVIII, abstract 2175. https://www.lpi.usra.edu/meetings/lpsc2007/pdf/2175.pdf
- **S24** Shukla, S., Tolpekin, V., Kumar, S. and Stein, A. (2020). *Remote Sensing* 12, 3350. https://doi.org/10.3390/rs12203350
- **S25** Ding, C. et al. (2023). *IEEE Journal of Selected Topics in Applied Earth Observations and Remote Sensing* 16, 2764 to 2776. https://doi.org/10.1109/JSTARS.2023.3253499
- **S26** Sato, H. et al. (2017). Lunar mare TiO₂ abundances estimated from UV/Vis reflectance. *Icarus* 296, 216 to 238. https://doi.org/10.1016/j.icarus.2017.06.013
- **S27** Lemelin, M. et al. (2016). Kaguya Multiband Imager mineral maps (FeO, optical maturity), 4 pixels per degree. LPSC 47, abstract 2994. Hosted by USGS Astrogeology: https://asc-pds-services.s3.us-west-2.amazonaws.com/mosaic/Lunar_MI_mineral_maps/index.html. Companion paper: Lemelin, M. et al. (2019), *Planetary and Space Science* 165, 230 to 243, https://doi.org/10.1016/j.pss.2018.10.003
- **S28** Prettyman, T. H. et al. (2006). Elemental composition of the lunar surface: analysis of gamma ray spectroscopy data from Lunar Prospector. *Journal of Geophysical Research* 111, E12007. https://doi.org/10.1029/2005JE002656. Data: PDS Geosciences Node (USGS GIS conversion), https://pds-geosciences.wustl.edu/missions/lunarp/reduced_special.html
- **S29** Smith, D. E. et al. (2010). LOLA gridded data records, LRO-L-LOLA-4-GDR-V1.0. PDS Geosciences Node. https://pds-geosciences.wustl.edu/lro/lro-l-lola-3-rdr-v1/lrolol_1xxx/data/lola_gdr/
- **S30** Speyerer, E. J. et al. (2011). LROC WAC global morphology mosaic. PDS Imaging Node. https://pds.lroc.im-ldi.com/data/LRO-L-LROC-5-RDR-V1.0/LROLRC_2001/DATA/BDR/WAC_GLOBAL/
- **S31** Mazarico, E. et al. (2011). Illumination conditions of the lunar polar regions using LOLA topography. *Icarus* 211, 1066 to 1081. https://doi.org/10.1016/j.icarus.2010.10.030. Data: https://pgda.gsfc.nasa.gov/products/69
- **S32** Li, J., Li, Z., Huang, Z. et al. (2023). Weak influence of the secondary surface processes on the regolith of Chang'E-5 landing site. *Communications Earth & Environment* 4, 278. https://doi.org/10.1038/s43247-023-00937-9. ³He/⁴He of (4.02 ± 0.11) × 10⁻⁴; bulk ³He of 3.74 ppb (2.53 to 4.56) from three bulk soils, our arithmetic from its Supplementary Data 1.
- **S33** Carrier, W. D., Olhoeft, G. R. and Mendell, W. (1991). Physical properties of the lunar surface. In *Lunar Sourcebook*, Cambridge University Press.
- **S34** Sviatoslavsky, I. N. (1992). Lunar He-3 mining: improvements on the design of the UW Mark II lunar miner. WCSAR-TR-AR3-9201-2, University of Wisconsin. https://fti.neep.wisc.edu/fti.neep.wisc.edu/pdf/wcsar9201-2.pdf
- **S35** Gajda, M. E. (2006). A lunar volatiles miner. M.S. thesis, UWFDM-1304, University of Wisconsin. https://fti.neep.wisc.edu/fti.neep.wisc.edu/pdf/fdm1304.pdf
- **S37** Peña-Asensio, E., Neira-Acosta, A.-S. and Sánchez-Lozano, J. M. (2025). Evaluating potential landing sites for the Artemis III mission using a multi-criteria decision making approach. *Acta Astronautica* 226, 469 to 478. https://doi.org/10.1016/j.actaastro.2024.10.049 (preprint https://arxiv.org/abs/2406.19863)
- **S39** Rajšić, A. et al. (2026). New constraints on the spatial and temporal evolution of the lunar surface regolith. *Planetary Science Journal* 7, 166. https://doi.org/10.3847/PSJ/ae7a6f. Code and data: https://github.com/mattjsquared/lunar-surface-regolith
- **S40** Interlune and Vermeer full-scale excavator prototype, designed for 100 t of regolith per hour (company statement, 2025). https://www.equipmentworld.com/technology/article/15746296/vermeer-helps-build-interlune-lunar-excavator-to-harvest-helium3
- **S42** Pepin, R. O. et al. (1970). Rare gases in Apollo 11 lunar material. Cited through S22.
- **S43** Gibson, E. K. (1971). Cited through S34.
- **S46** Zhang, X.-H., Su, F., Li, Y.-J. et al. (2026). Deeper solar wind penetration on the Moon's farside from noble gas records. *Nature Geoscience* 19, 887 to 892. https://doi.org/10.1038/s41561-026-02042-w. Chang'e-6 regolith: ³He of 4.42 ppb (2.69 to 5.99), our arithmetic from the published ⁴He and ³He/⁴He. Chang'e-6 ⁴He about 2.5 times and ilmenite about 2.8 times lower than Chang'e-5.
- **S47** Interlune instruments: multispectral camera on the Astrolab FLIP rover, Astrobotic Griffin-1 (Astrolab, 2025-08-05), https://www.astrolab.space/2025/08/05/interlune-to-fly-multispectral-camera-on-astrolab-flip-rover-to-measure-helium-3-on-the-moon/ ; NASA-funded payload on a 2028 commercial lander (Interlune, 2026-05-04), https://www.interlune.space/press-release/interlune-awarded-6-9-million-contract-from-nasa-for-lunar-resource-development. Griffin-1: no earlier than January 2027 (NASA and Voyager, late 2026, via Wikipedia, read 2026-12-19; Astrobotic's last update, 2025-10-24, gave a July 2026 window), https://en.wikipedia.org/wiki/Griffin_Mission_One
- **S49** Zhang, X., Su, F., Avice, G., Stuart, F. M. et al. (2024). Presence of non-solar derived krypton and xenon unveiled by Chang'e-5 lunar soils. *Earth and Planetary Science Letters* 637, 118725. https://doi.org/10.1016/j.epsl.2024.118725. Nine subsamples of scooped Chang'e-5 soil: ³He of 11.2 ppb, our arithmetic from ⁴He (19.85 ± 2.1) × 10⁻² cm³ STP/g and ³He/⁴He (4.20 ± 0.02) × 10⁻⁴.
- **S50** Heber, V. S. et al. (2009). Noble gas composition of the solar wind as collected by the Genesis mission. *Geochimica et Cosmochimica Acta* 73, 7414 to 7432. https://doi.org/10.1016/j.gca.2009.09.013. Solar wind ³He/⁴He (4.64 ± 0.09) × 10⁻⁴.
- **S51** Li, C. et al. (2022). *National Science Review* 9, nwab188. https://doi.org/10.1093/nsr/nwab188. Chang'e-5 bulk soil TiO₂ about 5.0 wt% (XRF, Table 1).
- **S52** Li, C. et al. (2024). *National Science Review* 11, nwae328. https://doi.org/10.1093/nsr/nwae328. Chang'e-6 scooped soils 2.7 wt% TiO₂ (Table 2); local basalt 5.08 wt%.
- **S53** ispace FY2026 first-quarter earnings call (2026-08-12): Magna Petra's payload moved from Mission 3 (now 2028) to Mission 4 or later (2029). https://stockanalysis.com/quote/tyo/9348/transcripts/669940-q1-26-27/
- **S54** Bandfield, J. L. et al. (2011). Lunar surface rock abundance and regolith fines temperatures derived from LRO Diviner Radiometer data. *Journal of Geophysical Research* 116, E00H02. https://doi.org/10.1029/2011JE003866. Data: Diviner rock abundance, DGDR_RA_AVG_CYL_128, PDS Geosciences Node, with the local-slope correction of Bandfield et al. (2016).
