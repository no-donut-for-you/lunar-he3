---
id: methodology
title: "How the map is made"
lang: en
status: draft
updated: 2026-12-22
model: "{{model}}"
---

# How the map is made

## The short version

Nobody has measured helium-3 across the whole Moon. Lab values from {{fitN}} Apollo and Luna landing sites are used to test the map, all on the side that faces Earth. Chang'e-5 and Chang'e-6 soils have been measured too, and they are kept out of the fit. Everywhere else, we estimate.

Our model, {{model}}, reads helium-3 from one clue: titanium, mapped from orbit. Soils rich in the titanium mineral ilmenite hold helium best. The link between titanium and helium-3 is fitted on {{fitSoils}} soils from {{fitSites}} Apollo sites. The titanium now comes from two maps made with Japan's Kaguya spacecraft.

What we test against changed in {{model}}. Earlier versions were scored against site values compiled in 2007, which for most Apollo sites are higher than the soils measured there. {{model}} uses the mean of the published soil measurements at each site. On those values the previous map, {{prevModel}}, reads too high almost everywhere.

How far off can it be? At the {{fitN}} landing sites, each left out of the fit in turn (the three Luna sites are never in it), the map is off by about {{looB1}} ppb. At Chang'e-6, the one new site we can score, it is off by {{e.ce6}} ppb. At Chang'e-5 two published measurements disagree (3.7 and 11.2 ppb), so we do not score it until a third settles it.

What the range means: in the same test, every one of the {{fitN}} sites and Chang'e-6 fell inside its range. Nine sites cannot show how often a range of this kind holds, so read it as a likely span, not a certainty. The bottom of the range never goes below {{floor}} ppb, the lowest station mean measured, at Apollo 16. Above {{maxLat}}° latitude, where the titanium maps end, the map shows nothing.

## Technical description

### 1. What is mapped

| Quantity | Symbol | Unit |
|---|---|---|
| ³He concentration in the mixed upper regolith | C | ppb by mass (ng/g) |
| Low and high end of the range | C_low, C_high | ppb by mass |
| One-sigma uncertainty of the central value | s | ppb by mass |
| Quality code (which titanium source) | Q | 0, 1 (empty above {{maxLat}}°) |
| Declared alternative relation (within-site fit) | C_A | ppb by mass |
| ³He per unit area to 3 m depth | I | g/m² (1 g/m² = 1 t/km²) |
| Inventory over a region | M = Σ I · A_cell | tonnes |

### 2. Model {{model}}

LHA-1 started from the structure of Fa and Jin (2007) [S5] and Johnson et al. (1999) [S7]: ³He rises linearly with TiO₂. Since version 1.2 the central map has no solar wind fluence term. {{model}} keeps that form and changes three things: the values it is scored against, the titanium map and the way the relation is fitted (section 13).

**Step 1. Titanium, T (wt%).** The mean of two Kaguya Multiband Imager TiO₂ maps, used as published: Yang et al. (2023), the figshare release without Chang'e-5 soils, and Zhang et al. (2023) [S55, S56]. Both cover 65° S to 65° N, and the helium-3 map ends there. Between orbits the two maps have narrow gaps. There a TiO₂ ensemble of six products fills in, with its own uncertainty, but only where the filled value reads no more than {{cut.step}} ppb of helium-3 above the highest-reading Kaguya cell within {{cut.window}}° of latitude and longitude; the other gap cells stay empty. The quality code says which source a cell uses: 0 = Kaguya mean, 1 = ensemble fill. The titanium uncertainty used in the range is {{sigT}} wt% at 0.25°. Above {{maxLat}}° latitude every helium-3 layer, the quality code included, is empty.

Up to data version 1.3.1 the ensemble also filled the band from 65° to 70° latitude. It put false high values on titanium-poor highland soil, so we removed it (section 13).

Both Kaguya maps were trained by their authors on returned Apollo and Luna soils, and Zhang et al. (2023) on Chang'e-5 soils too. So at the {{fitN}} landing sites the titanium is not an independent reading. Chang'e-6 is the only site where it is (section 5).

**Step 2. The relation between titanium and helium-3.** It is fitted on {{fitSoils}} bulk soils from {{fitSites}} Apollo sites, with one intercept per site (a mixed model). The slope comes from the differences between site means, the scale the map works at (a between-site, or Mundlak, slope) [S58]:

```
C = {{fx.c0}} + {{fx.c1}} · T
```

Within a site the slope is lower ({{fx.bw}}). The spread of site means around the line is τ = {{tau}} ppb. The Luna sites are not in the fit, because the dataset has no per-sample bulk helium and soil chemistry for them; they are scored like the Apollo sites (section 5).

**Step 3. Alternative relations.** Three other defensible fits to the same soils are kept:

| Relation | Formula | Use |
|---|---|---|
| Between sites, {{model}} (central) | {{fx.c0}} + {{fx.c1}}·T | Central map |
| Within sites (REML random intercept) | {{fx.r0}} + {{fx.r1}}·T | Declared alternative, layer he3_alt_a; widens the range and gives the top of the range of totals |
| Pooled, one line through all soils | {{fx.p0}} + {{fx.p1}}·T | Sensitivity |
| Site means only | {{fx.o0}} + {{fx.o1}}·T | Sensitivity |

The central relation was fixed before the run and has the lowest error at the landing sites left out in turn ({{looB}} ppb, against {{alt.reml.loo}} for the within-site fit). The within-site fit has the best interval score ({{alt.reml.score}} against {{score}}), which is why it sets the top of the range of totals (section 4).

**Step 4. Range.** In each cell:

```
s²     = τ² + Var(a + b·T) + b²·σ_T² + s_struct²
C_low  = max({{floor}}, C - 1.645·s)
C_high = C + 1.645·s
```

Var(a + b·T) is the uncertainty of the fitted line at that titanium value, σ_T the titanium uncertainty, and s_struct = |C_A - C| / 1.645 adds the gap to the alternative relation where the two disagree. The one-sigma s is published as he3_sigma.

**The floor, {{floor}} ppb,** is the lowest station mean measured at a landing site (Apollo 16, Station 11). Without it the low end would reach 0 ppb across most of the highlands, a value no lunar soil has shown. The low end sits at the floor over {{floorArea}}% of the mapped area, and the floor makes up {{floorShare}}% of the low total (section 4).

**Step 5. Maturity.** Fa and Jin (2007) and Johnson et al. (1999) include soil maturity. No published coefficient was available to us, so {{model}} leaves maturity out. The optical maturity (OMAT) map is shown as a separate layer for context only.

**Step 6. Flags.**
- Values above 18 ppb would be marked as extrapolation, and no measured bulk soil is above it [S58]. With {{model}} no cell reaches it.
- Above {{maxLat}}° latitude every helium-3 layer is empty: in the grids, the GeoTIFFs, the map tiles and the downloads. The Kaguya titanium maps stop there, there are no samples, and nobody knows whether very cold polar soil keeps extra helium (section 8). Totals are for the Moon below {{maxLat}}°.

### 3. Inputs

The analysis grid is 0.25° (1440 × 720 cells), simple cylindrical, on the IAU Moon sphere of radius 1,737.4 km, east-positive longitude from -180° to 180°. One cell is about 7.6 km across at the equator.

| Input | Dataset | Native resolution and coverage | Credit |
|---|---|---|---|
| TiO₂ wt% (He-3 input) | Kaguya Multiband Imager TiO₂, Yang et al. (2023), figshare 24081438 [S55] | 59 m, read at 237 m, 65° S to 65° N | Yang et al.; JAXA/SELENE |
| TiO₂ wt% (He-3 input) | Kaguya Multiband Imager TiO₂, Zhang et al. (2023), Zenodo 7264329 [S56] | 59 m, read at 237 m, 65° S to 65° N | Zhang et al.; JAXA/SELENE |
| TiO₂ wt% (fill in the orbit gaps only) | Ensemble of six TiO₂ products: the two above, LROC WAC (Sato et al. 2017) [S26], Lunar Prospector (Prettyman et al. 2006) [S28], Clementine and the Diviner Christiansen feature | 0.25° | see the release README |
| TiO₂ wt% (titanium layer shown on the map) | LROC WAC TiO₂ (Sato et al. 2017) [S26]. https://pds.lroc.im-ldi.com/data/LRO-L-LROC-5-RDR-V1.0/LROLRC_2001/DATA/SDP/WAC_TIO2/ | 400 m, 70° S to 70° N | NASA/GSFC/Arizona State University |
| FeO and maturity (context layers) | Kaguya Multiband Imager FeO and optical maturity (Lemelin et al.) [S27]. https://asc-pds-services.s3.us-west-2.amazonaws.com/mosaic/Lunar_MI_mineral_maps/4ppd/ | 0.25°, 50° S to 50° N | JAXA/SELENE; hosted by USGS Astrogeology |
| Basemap | LROC WAC global mosaic, 64 pixels per degree [S30] | about 474 m, global | NASA/GSFC/Arizona State University |
| Elevation, slope | LOLA gridded data record LDEM_64 [S29] | about 474 m, global | NASA/GSFC LOLA Science Team |
| Sunlight, permanent shadow | LOLA average illumination and permanently shadowed region maps (Mazarico et al. 2011) [S31]. https://imbrium.mit.edu/EXTRAS/ILLUMINATION/ | 240 m source, averaged to about 950 m, poleward of 65° | NASA/GSFC |
| Temperature | Diviner bolometric maximum and minimum (Williams et al. 2017) [S45] | 0.5°, global | NASA/GSFC/UCLA |
| Calibration values | Published bulk-soil ³He analyses, station by station (section 5) [S58] | point | see section 5 |

**Near-side detail product (he3_fine).** A second helium-3 map uses the same model ({{model}}, same coefficients, not refitted) with the Kaguya titanium mean at about 400 m (1/76°) instead of 0.25°. It covers 60° S to 60° N and 90° W to 90° E, the near-side maria where lunar companies look; the box has no mare mask, so highlands inside it are computed too. The atlas draws it when you zoom in there. Reports and site screening still take their numbers from the 0.25° grid. Its mean is {{fine.mean}} ppb. Averaged back to 0.25° cells, it matches the published grid within 0.5 ppb in {{fine.share}}% of cells. It is downloadable on its own from the data page (he3_fine and its range layers), outside the zip because of its size. Its limits:

- The uncertainty is not smaller. The range is still that of {{model}}, with the {{floor}} ppb floor; the titanium uncertainty is {{sigTFine}} wt% at this scale. A 400 m pixel does not have a 400 m error.
- The fit used station means. Using it on 400 m pixels assumes that helium-3 follows titanium the same way at both scales; nothing tests that yet.
- There is no maturity term, so fresh craters, which hold less helium, are not marked down. At 400 m this matters more than at 7.6 km.
- Values above 18 ppb are extrapolation, as on the main map. A single bright pixel is more likely an error in the titanium map than rich soil.
- The Chang'e-6 check of the 0.25° map applies unchanged.

### 4. From concentration to inventory

Apollo drill cores show implanted gases at roughly constant levels through the upper 2 to 3 m, because small impacts keep stirring the soil [S1, S2]. All published mining designs also work to 3 m [S22, S34]. For inventory the atlas uses:

```
I [g/m²] = C [ppb] × 1e-9 × ρ × d
ρ = 1,660 kg/m³ (Carrier et al. 1991, via Crawford 2015) [S33, S1]
d = 3 m
```

This gives about 5 mg/m² per ppb (5 kg per km² per ppb). At the median of Mare Tranquillitatis ({{med.tranq}} ppb) that is about {{kg.tranq}} kg per km²; at 20 ppb, the highest published model estimates [S1, S5], it is about 100 kg per km².

**Results ({{model}}, top 3 m).**

| Area | Median ³He (ppb) | Measured soil in the area (ppb) |
|---|---|---|
| Mare Tranquillitatis | {{med.tranq}} | Apollo 11: {{s.a11.m}}, mean of bulk soils [S58] |
| Western Oceanus Procellarum | {{med.proc}} | Chang'e-5: 3.7 and 11.2, two studies [S32, S49] |
| Far-side highlands | {{med.far}} | none |

Total to 3 m for the Moon below {{maxLat}}° latitude, summed from the low, central and high layers: about {{t.low}} t low, {{t.central}} t central and {{t.high}} t high. For comparison, Fa and Jin (2007) give about 650,000 t for the whole Moon [S5]. Above {{maxLat}}° the map has no estimate, so it gives no total there.

- **The central total depends on the relation.** With the defensible relations of section 2 the central total runs from {{t.rangeLo}} t (between sites, the central map) to {{t.rangeHi}} t (within sites); site means alone give {{t.siteOls}} t.
- **Leaving out one site at a time,** the central total runs from {{t.lsoLo}} to {{t.lsoHi}} t with the central relation and from {{t.lsoRemlLo}} to {{t.lsoRemlHi}} t with the within-site one. Six Apollo sites do not pin a global total more tightly than that, and these spreads do not include errors in the titanium maps.
- **Low and high are sums of each cell's own end,** so they are not the range of the total: they put every cell at its 5% or 95% end at once.
- About {{highland}}% of the central total sits in low-titanium cells (TiO₂ below 2 wt%, mostly highlands). There the value rests mainly on the intercept of the fit.
- The low total depends on the {{floor}} ppb floor (section 2, step 4): it makes up {{floorShare}}% of it. With no floor the low total would be about {{t.lowNoFloor}} t.

Choices that change the total:
- A depth-dependent density (Carrier profile) gives 5,440 kg per m² of column to 3 m instead of 4,980, about 9% more [S33].
- The full regolith is thicker than 3 m: about 4 to 8 m on the maria (4.4 to 8.1 m) and about 10 m in the highlands [S23], or about 4 m and 6 m in a 2026 crater-based map [S39]. Counting the full depth would raise totals, mostly in the highlands.

This is why published global totals differ by about four times (section 7). The atlas reports totals to 3 m only, and says so.

### 5. Calibration and validation

**Data.** For each Apollo site the measured value is the mean of the published bulk analyses of surface and trench soils, station by station, then averaged over the stations (we call it T\*v2) [S58]. Cores, size fractions, mineral separates and average rows are left out, and so is one Apollo 11 analysis printed without the discrimination correction. Luna 20 uses the one published bulk analysis (Eugster et al. 1975) [S57]. Luna 16 and Luna 24 keep the values compiled by Slyuta et al. (2007), because no other bulk value is available [S23]. Each site carries its own measurement uncertainty, σ_truth. The map value at a site is the model averaged over the same stations, so map and measurement cover the same ground. One 0.25° cell of the downloadable he3.tif covers a wider area and can differ (Apollo 11: {{a11.cell}} ppb in its cell, {{s.a11.c}} here).

**Why the measured values changed.** Earlier versions were scored against Slyuta et al. (2007), a selection compiled from earlier studies. For six Apollo sites and Luna 20 those are not bulk-soil means; at Apollo 11 the 15.1 ppb value is above 10 of the 11 bulk analyses of soil 10084.

| Site | Old value (Slyuta 2007) | Bulk-soil mean, T\*v2 (ppb) | σ_truth (ppb) |
|---|---|---|---|
| Apollo 11 | {{s.a11.old}} | {{s.a11.m}} | {{s.a11.sig}} |
| Apollo 12 | {{s.a12.old}} | {{s.a12.m}} | {{s.a12.sig}} |
| Apollo 14 | {{s.a14.old}} | {{s.a14.m}} | {{s.a14.sig}} |
| Apollo 15 | {{s.a15.old}} | {{s.a15.m}} | {{s.a15.sig}} |
| Apollo 16 | {{s.a16.old}} | {{s.a16.m}} | {{s.a16.sig}} |
| Apollo 17 | {{s.a17.old}} | {{s.a17.m}} | {{s.a17.sig}} |
| Luna 16 | {{s.l16.old}} | {{s.l16.m}} (Slyuta, unchanged) | {{s.l16.sig}} |
| Luna 20 | {{s.l20.old}} | {{s.l20.m}} (Eugster et al. 1975, one analysis) | {{s.l20.sig}} |
| Luna 24 | {{s.l24.old}} | {{s.l24.m}} (Slyuta, unchanged) | {{s.l24.sig}} |
| Chang'e-6 (test, never fitted) | {{s.ce6.old}} | {{s.ce6.m}} | {{s.ce6.sig}} |

Apollo 12, 14 and 15 rest on few soils or one laboratory.

**Map against the {{fitN}} sites ({{model}}, as published).**

| Site | Measured ³He (ppb) | Map central (ppb) | Map range (ppb) | Map TiO₂ (wt%) | Inside range? |
|---|---|---|---|---|---|
| Apollo 11 | {{s.a11.m}} | {{s.a11.c}} | {{s.a11.lo}} to {{s.a11.hi}} | {{s.a11.ti}} | yes |
| Apollo 12 | {{s.a12.m}} | {{s.a12.c}} | {{s.a12.lo}} to {{s.a12.hi}} | {{s.a12.ti}} | yes |
| Apollo 14 | {{s.a14.m}} | {{s.a14.c}} | {{s.a14.lo}} to {{s.a14.hi}} | {{s.a14.ti}} | yes |
| Apollo 15 | {{s.a15.m}} | {{s.a15.c}} | {{s.a15.lo}} to {{s.a15.hi}} | {{s.a15.ti}} | yes |
| Apollo 16 | {{s.a16.m}} | {{s.a16.c}} | {{s.a16.lo}} to {{s.a16.hi}} | {{s.a16.ti}} | yes |
| Apollo 17 | {{s.a17.m}} | {{s.a17.c}} | {{s.a17.lo}} to {{s.a17.hi}} | {{s.a17.ti}} | yes |
| Luna 16 | {{s.l16.m}} | {{s.l16.c}} | {{s.l16.lo}} to {{s.l16.hi}} | {{s.l16.ti}} | yes |
| Luna 20 | {{s.l20.m}} | {{s.l20.c}} | {{s.l20.lo}} to {{s.l20.hi}} | {{s.l20.ti}} | yes |
| Luna 24 | {{s.l24.m}} | {{s.l24.c}} | {{s.l24.lo}} to {{s.l24.hi}} | {{s.l24.ti}} | yes |

The Apollo sites are in the fit, so this is not the fair test. The fair test is the leave-one-site-out one below.

**{{prevModel}}, scored on the new values.** The map value is the {{prevModel}} value as published, so only the measured value changes. {{prevModel}} was fitted to the old values, which were too high at the mare sites; on bulk-soil means it reads high almost everywhere. Signed errors in this section are map minus measured; the scoreboard uses measured minus map.

| Site | {{prevModel}} map (ppb) | Error on the old value | Error on the new value |
|---|---|---|---|
| Apollo 11 | {{p.s.a11.c}} | {{p.eOld.a11}} | {{p.e.a11}} |
| Apollo 12 | {{p.s.a12.c}} | {{p.eOld.a12}} | {{p.e.a12}} |
| Apollo 14 | {{p.s.a14.c}} | {{p.eOld.a14}} | {{p.e.a14}} |
| Apollo 15 | {{p.s.a15.c}} | {{p.eOld.a15}} | {{p.e.a15}} |
| Apollo 16 | {{p.s.a16.c}} | {{p.eOld.a16}} | {{p.e.a16}} |
| Apollo 17 | {{p.s.a17.c}} | {{p.eOld.a17}} | {{p.e.a17}} |
| Luna 16 | {{p.s.l16.c}} | {{p.eOld.l16}} | {{p.e.l16}} |
| Luna 20 | {{p.s.l20.c}} | {{p.eOld.l20}} | {{p.e.l20}} |
| Luna 24 | {{p.s.l24.c}} | {{p.eOld.l24}} | {{p.e.l24}} |
| Chang'e-6 | {{p.s.ce6.c}} | {{p.eOld.ce6}} | {{p.e.ce6}} |

**Leave one site out.** Each of the {{fitN}} landing sites is predicted by a fit without it, with every width refitted; Chang'e-5 and Chang'e-6 are never fitted. The score is the mean interval score at the 90% level (Gneiting and Raftery 2007: width plus 20 times any miss, lower is better) over the {{fitN}} sites and Chang'e-6, with each range widened by the site's σ_truth so that a noisy measured value is not counted as a miss. Rules and test were committed before the run.

| Model, 0.25° product | Error, leave one site out | Interval score, 10 tests | Same, without Chang'e-6 | Chang'e-6 error, map minus measured |
|---|---|---|---|---|
| {{model}} | {{looB}} ppb | {{score}} | {{score9}} | {{ce6.err}} ppb |
| {{prevModel}}, as published | {{p.loo}} ppb | {{p.score}} | {{p.score9}} | {{p.ce6.err}} ppb |
| {{prevModel}} formula refitted on the new values | {{rf.loo}} ppb | {{rf.score}} | {{rf.score9}} | outside its range |

On the 400 m near-side product the interval score is {{scoreFine}} ({{score9Fine}} without Chang'e-6).

**How sure are we.**
- **The gain over {{prevModel}} is clear.** Scored the same way on the new values, {{model}} is better on every summary: a lower error when each site is left out ({{looB}} against {{p.loo}} ppb), a better interval score ({{score}} against {{p.score}}), and a much smaller Chang'e-6 error ({{ce6.err}} against {{p.ce6.err}} ppb).
- **The gain over a refit of {{prevModel}} rests on Chang'e-6.** On the {{fitN}} Apollo and Luna sites alone, the refit scores better than {{model}} at 0.25° ({{rf.score9}} against {{score9}}). {{model}} comes out ahead ({{score}} against {{rf.score}}, a margin of {{margin}}) only because the refit's range at Chang'e-6 misses the measurement. The 400 m near-side product of {{model}} scores {{scoreFine}} with Chang'e-6 and {{score9Fine}} without it, ahead of the refit's 0.25° scores ({{rf.score}} and {{rf.score9}}).
- **The titanium maps learned from these sites.** Both Kaguya maps were trained on returned Apollo and Luna soils, so the {{fitN}} site tests are not independent for titanium, and the scores above flatter the model. Chang'e-6 is the only clean test, and it is one point.
- **Nine sites cannot show that a 90% range is a 90% range.** Without the measurement uncertainty, the range contains {{cov.ns}} of {{cov.nsN}} sites at 0.25° and {{cov.fineNs}} of {{cov.fineNsN}} on the 400 m detail. Nine out of nine fits any range that really holds between about 66% and 100% of the time. The site-to-site spread τ rests on {{fitSites}} sites.
- **The Chang'e-6 range has two versions.** The map publishes {{s.ce6.lo}} to {{s.ce6.hi}} ppb there. For scoring we widen it by the measurement's own uncertainty ({{ce6.sig}} ppb), which gives {{ce6.sLo}} to {{ce6.sHi}} ppb. The wider interval is used only for scoring.
- **Without the Apollo 17 orange glass.** Refitting without the volcanic orange glass soil 74220 gives the same choice and the same result: interval score {{shorty.score}}, central total {{t.shorty}} t ({{t.shorty}} to {{t.shortyHi}} t across relations).

**What this means, plainly.**
- Left out of the fit, the {{fitN}} landing sites are off by about {{looB1}} ppb. Chang'e-6, the one new site we can score, is off by {{e.ce6}} ppb.
- All {{fitN}} sites are on the near side, at low to mid latitudes, and mostly on maria. Nothing calibrates the far side or the poles.
- The map compares an average over the stations of a landing site with a few grams from each station.
- Bulk-soil values hide strong grain-size effects. Most of the helium sits in grains finer than 100 µm. In one Apollo 17 soil, ³He falls from 8.8 ppb in the finest fraction to 1.0 ppb in coarse grains [S24].
- One Apollo geologist has argued that samples lost helium during collection and storage, so that lab values are too low, perhaps by as much as 40% [S1]. Nobody has measured that loss. If it is real, the calibration and every value on the map are too low too.

**Kept out of the fit.** Chang'e-5 (Oceanus Procellarum, 2020) and Chang'e-6 (far side, 2024) soils are not in the fit and serve as independent checks (section 12) [S32, S46, S49]. Chang'e-5 is also not scored, because Zhang et al. (2023) trained their titanium map on it. Adding either to the fit would make a new model version.

### 6. Resolution

- Analysis grid: 0.25° (about 7.6 km at the equator).
- Near-side detail: about 400 m, from the same formula (section 3).
- The real detail is coarser than the pixels: a model fitted on station means at {{fitSites}} sites cannot resolve local variation. Read the map at the scale of a lava plain, not a crater.

### 7. Uncertainty

- The range shown is the central value plus and minus 1.645 times s in each cell, where s combines the spread of site means, the uncertainty of the fitted line, the titanium uncertainty and the gap to the alternative relation, with a floor of {{floor}} ppb (section 2, step 4).
- **What probability it carries.** It is built as a 90% range. With each landing site left out of the fit in turn, {{cov.cal}} of {{cov.calN}} fell inside it, and so did Chang'e-6. Nine sites and one new site are too few to say whether it holds 90% of the time.
- It does not include possible helium loss from the samples (lab values too low, perhaps by as much as 40%) or errors of the titanium maps that their training hides. As a rough judgment, not a computed interval, mare values may be off by about half and highland values by a factor of two or more.
- Published totals for the whole Moon differ by a factor of about four, mainly because of depth and density choices: about 650,000 to 660,000 t (Fa and Jin 2007 and 2010) [S5, S6], about 1 million t (Wittenberg et al. 1986) [S4], and about 2.5 million t (Slyuta et al. 2007, with 87% of it in thick highland soil, counting 4.4 to 10.1 m of regolith at 1,900 to 2,000 kg/m³) [S23]. Our central {{t.central}} t ({{t.rangeLo}} to {{t.rangeHi}} t across relations; low {{t.low}} t, high {{t.high}} t) counts the top 3 m below {{maxLat}}° latitude only and is not directly comparable with whole-Moon, full-depth totals.

### 8. Limitations

1. **The poles are unknown.** Some authors argue that very cold polar soil could hold twice as much helium or more (up to about 44 ppb in one theoretical estimate, weakly bound and unreferenced) [S23]; Crawford (2015) states that this "is not currently known" [S1]. We searched the 2015 to 2026 literature for a measured value for helium kept in cold or shadowed soil and found none we could use as an upper or lower limit. The titanium maps we use also end at {{maxLat}}°. So every helium-3 layer is empty above {{maxLat}}°. A polar layer needs a measurement of helium in polar or cold soil, from a lander that heats soil or from returned polar samples.
2. **Latitude is barely tested.** All {{fitN}} landing sites lie within 27° of the equator. Chang'e-6, at 41.6° S, falls inside the range. The model assumes helium-3 retention does not change with latitude up to {{maxLat}}°. No sample we can score tests that beyond about 42°.
3. **The best spots are unsampled.** The highest central values lie in places with no samples.
4. **Titanium stands in for ilmenite.** Glassy, titanium-rich soil may hold little helium: Apollo 17 orange soil, volcanic glass with almost no loose ilmenite and very little exposure [S63], has 8.6 wt% TiO₂ but only 1.1 ppb in its finest fraction [S24]. Chang'e-5 work found helium held in bubbles in the glassy rims of ilmenite grains [S13].
5. **The titanium maps are trained on the same soils.** Their errors at the landing sites are smaller than elsewhere, so the tests in section 5 are optimistic.
6. **No maturity term.** Fresh crater ejecta probably hold less helium than the map shows.
7. **Concentration is not reserve.** The map shows what may be in the soil, not what could be recovered or sold. The scenario tools (sections 9 and 10) are scenarios under assumptions.
8. **The picture is static.** The model does not simulate helium loss over time.
9. **The map has faint stripes.** The Kaguya titanium maps carry faint stripes from north to south, about 1.1° apart, the distance between one orbit and the next. Our map keeps them. In the western plains they move the estimate by at most about 0.3 ppb, up or down, far less than its range.

### 9. Prospect score

The prospect score ranks places under stated assumptions, from 0 to 100. It is not a resource estimate; a classified mineral resource needs sampling on the ground. All weights are editable, and the link encodes them so a shared map can be reproduced.

**Not validated.** The score ranks places under the model's assumptions. No measurement has tested the ranking. The 0.25° analysis cells (about 7.6 km) are for reconnaissance only.

**Gates.** A place gets no score if any of these is true (when the layer is available): less than 20% of the circle is workable (slope at most 10°; where that share is not available, mean slope above 15°), rocks cover more than 5% of the surface, regolith thinner than 1 m (this gate never fires: the modeled thickness is at least 2.5 m everywhere). There is also no score where ³He is not estimated (above {{maxLat}}° latitude, and in gap cells left empty): the other factors cannot stand in for grade.

**Factors.** Each factor becomes a number from 0 to 1 with a clamped linear ramp, `s = clamp((x - x0) / (x1 - x0), 0, 1)`.

| Factor | Input | Score 0 at | Score 1 at | Default weight | Why |
|---|---|---|---|---|---|
| Grade | {{model}} central ³He (ppb) | 3 ppb | 18 ppb | 35 | Output rises in step with grade; 18 ppb is above every measured bulk soil, and values above it are extrapolation |
| Mineable depth | min(regolith thickness, 3 m), modeled regolith layer (Rajšić et al. 2026) [S39] | 1 m | 3 m | 0 | Designs dig to 3 m [S22, S34]. The modeled thickness is at least 2.5 m everywhere, so the factor would read 0.75 to 1 at every place and cannot tell places apart: weight 0 |
| Terrain | lower of the workable score (share of the circle with slope at most 10°, from 237 m LOLA pixels: 30% gives 0, 90% gives 1) and the rock score (Diviner rock cover: 0.5% or less gives 1, 2% or more gives 0) [S29, S54] | | | 30 | A rich but rough place is not a prospect; taking the lower score stops a flat but rocky place scoring well. A cell mean above 2% rocks means fresh ejecta somewhere in the cell |
| Ground truth nearby | ³He input quality (Kaguya titanium 1, ensemble fill 0.5) × distance to the nearest site with measured ³He (1 within 100 km, falling to 0.3 at 1,500 km and beyond) | | | 10 | Places far from any measured soil, or on the coarser fill, are discounted; the factor does not rise with grade |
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
| Grade C | {{model}} central value at the site | section 2 |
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

**What one 100 t/h machine gives** (daylight only, defaults): about 2.0 kg per year at {{med.tranq}} ppb, the median of Mare Tranquillitatis, 2.7 kg at 10 ppb and 5.4 kg at 20 ppb. For scale, 10,000 liters a year, the largest announced purchase, is about 1.35 kg.

**Not included.** Launch and delivery cost, machine wear and repair, night operation, lunar dust, and the energy and cost of shipping the product to Earth. Mechanical release (crushing or stirring instead of heating) is not modeled: it worked on helium-implanted simulant in the lab but has not been shown on real lunar soil [S22].

### 11. Reproducibility

- The code (pipeline, calibration dataset and scripts) and the research notes behind each version are public at https://github.com/no-donut-for-you/lunar-he3 . Each published grid carries the model id ({{model}}) and its inputs in its manifest, and this page gives the formulas, coefficients and site values needed to recompute the central map from the public input maps.
- Before {{model}} was computed, its rules and the test it had to pass were written down and committed; the result was recorded afterwards, whatever it was. Earlier versions stay downloadable unchanged (section 13).
- Any change to coefficients, inputs or the calibration table gets a new model version and a dated note saying what changed and why. A change to the data files alone, such as leaving cells empty, gets a new data version (now {{dataset}}) of the same model.

### 12. What would change this map

**Independent checks.** Two Moon soils were kept out of the fit and used as a test. Their ³He comes from the published ⁴He amounts and ³He/⁴He ratios.

| Site | Measured ³He (ppb) | Map central (ppb) | Map range (ppb) | Inside range? |
|---|---|---|---|---|
| Chang'e-5 (2020, Oceanus Procellarum), Li et al. 2023 | 3.74 (2.53 to 4.56) | {{s.ce5.c}} | {{s.ce5.lo}} to {{s.ce5.hi}} | not scored |
| Chang'e-5, Zhang et al. 2024 | 11.2 (about 10.1 to 12.3) | {{s.ce5.c}} | {{s.ce5.lo}} to {{s.ce5.hi}} | not scored |
| Chang'e-6 (2024, far side), Zhang et al. 2026 | {{s.ce6.m}} (σ_truth {{ce6.sig}}) | {{s.ce6.c}} | {{s.ce6.lo}} to {{s.ce6.hi}} | yes |

At Chang'e-6 the map reads {{s.ce6.c}} ppb against {{s.ce6.m}} measured, inside the range shown [S46]; {{prevModel}} read {{p.s.ce6.c}} ppb there. At Chang'e-5 the two published measurements disagree by about three times: 3.7 ppb (Li et al. 2023) and 11.2 ppb (Zhang et al. 2024), both bulk soil measured the same way, on different scoops [S32, S49]. **How Chang'e-5 is counted, everywhere on this site.** One site with two published values. We count it once and do not score it, inside or outside, until a third measurement settles which value holds. It is also not a clean test of {{model}}, because Zhang et al. (2023) trained their titanium map on Chang'e-5 soils. The map's {{s.ce5.c}} ppb lies between the two values.

**Far-side solar wind.** Zhang et al. (2026) find about 2.5 times as much helium in Chang'e-5 soil as in Chang'e-6 soil measured in the same laboratory, and about 2.8 times as much ilmenite, and report that ilmenite plays a crucial role in how much helium the soil holds [S46, S49]. That the far side shows no bonus from its extra solar wind is our reading of those numbers, and it is why the map has had no far-side solar wind term since {{prevModel}}.

**A test the map does not pass well.** Measured in one laboratory, Chang'e-5 soil holds about {{ce56.lab}} times the helium of Chang'e-6 soil. Our map gives about {{ce56.map}} times ({{s.ce5.c}} against {{s.ce6.c}} ppb). The map shows less contrast between these two soils than the measurements do.

Adding soil maturity (Kaguya OMAT) as a second clue did not help when it was tested on an earlier version: as a linear term it raised the leave-one-out error. Read high values on young lava plains with this in mind.

**What would change it next.**

- Instruments on landers that heat soil and measure the gas it gives off. NASA's MSOLO mass spectrometer, booked by Magna Petra on an ispace lander (now Mission 4 or later, planned for 2029), and Interlune's NASA-funded extraction payload, planned on a commercial lander in 2028 [S47, S53]. Heated-soil data would also test the release curve and the capture factor (section 10).
- Lab helium-3 values from returned samples: more Chang'e-5 and Chang'e-6 soil, and future sample-return missions. Chang'e-7 and Chang'e-8 do not bring soil back.
- More bulk analyses at Apollo 12, 14 and 15, and at Luna 16 and 24, where the measured value rests on few soils.

What will not test it: Griffin-1 (no earlier than January 2027) lands near the south pole, inside the area above {{maxLat}}° where the map gives no helium-3 estimate. And cameras, in orbit or on a rover, such as Interlune's camera on Griffin-1, read titanium, the model's own clue, and soil maturity, so their estimates cannot check a map built from titanium [S47].

Each new measurement is compared with the map as published, and any change to the model gets a new version (section 11).

### 13. What changed in {{model}}

{{model}} ({{modelDate}}) replaces {{prevModel}} ({{prevDate}}). The rules were written down and committed before the run, and so was the test it had to pass against {{prevModel}} and against a refit of {{prevModel}} on the new values (section 5). What changed, and why:

- **The measured values we test against.** Bulk-soil means per site (T\*v2) in place of the values compiled by Slyuta et al. (2007), which at six Apollo sites and Luna 20 are not bulk-soil means. Luna 16 and Luna 24 keep Slyuta's values. Each site now carries its own measurement uncertainty, and the errors of {{prevModel}} are recomputed on the new values (section 5).
- **A relation fitted between sites.** He-3 = {{fx.c0}} + {{fx.c1}} × TiO₂, fitted on {{fitSoils}} bulk soils from {{fitSites}} Apollo sites so that the slope comes from differences between sites. The within-site fit ({{fx.r0}} + {{fx.r1}} × TiO₂) is the declared alternative and widens the range where the two disagree.
- **A new titanium map.** The mean of two Kaguya Multiband Imager maps (Yang et al. 2023; Zhang et al. 2023), in place of the LROC WAC and Lunar Prospector blend. Both were trained on Apollo and Luna soils, so the site tests are optimistic (section 5).
- **Mare lower, far-side highlands higher.** The far-side highland median goes from {{p.med.far}} to {{med.far}} ppb. At Chang'e-6 the central value falls from {{p.s.ce6.c}} to {{s.ce6.c2}} ppb ({{s.ce6.m}} measured), and the range there, {{s.ce6.lo}} to {{s.ce6.hi}} ppb, now contains the measurement. Ranges are narrower overall.
- **The total stays about the same.** Central {{t.central}} t against {{p.t.central}} t for {{prevModel}} over the same area, published with its range across relations, {{t.rangeLo}} to {{t.rangeHi}} t. The high total falls from {{p.t.high}} to {{t.high}} t.
- **The floor** is now the lowest station mean measured at a landing site ({{floor}} ppb, Apollo 16 Station 11), not an assumption.
- **Near-side detail.** The 400 m map is made with the new formula too, so its values changed with it.
- **Not changed.** No maturity term and no solar wind term.

**Data version {{dataset}} (December 22, 2026): the same model on a smaller map.** The formula, the tests, the scores and every value read from the Kaguya maps are unchanged. Two groups of filled cells are now empty:

- **The band from 65° to 70° latitude.** The Kaguya titanium maps end at {{maxLat}}°. Beyond that the earlier files used the ensemble without a Kaguya map in it. The highest values of the whole map were there, on highland soil that is poor in titanium, and no returned soil can test them. They showed as bright specks near the poles.
- **{{cut.cells}} cells below {{maxLat}}°.** In the gaps between Kaguya orbits a filled value now stays only if it reads no more than {{cut.step}} ppb above the highest-reading Kaguya cell within {{cut.window}}° of latitude and longitude. The removed cells read up to {{cut.top}} ppb, while no Kaguya cell within that distance reads more than {{cut.around}}. The other {{cut.kept}} of {{cut.filled}} filled cells stay, marked by quality code 1.

The part left out held about {{cut.t}} t, so the central total goes from {{cut.before}} to {{t.central}} t. The 400 m near-side map follows the same rule. From this version on, the model changes only when a new measurement or an outside review gives a reason.

**Versions.**

| | {{model}} ({{modelDate}}) | {{prevModel}} ({{prevDate}}) |
|---|---|---|
| Measured values tested against | bulk-soil means per site (T\*v2) | Slyuta et al. (2007) |
| Central relation | between sites, {{fx.c0}} + {{fx.c1}} × TiO₂ | titanium only, fitted on 9 site values |
| Titanium input | Kaguya Multiband Imager mean | LROC WAC and Lunar Prospector blend |
| Range | central ± 1.645 s, floor {{floor}} ppb | spread of three versions widened by a fixed width, floor {{p.floor}} ppb |
| Above {{maxLat}}° latitude | empty in every layer | values up to 70°, empty above |
| Error, leave one site out, new values | {{looB}} ppb | {{p.loo}} ppb |
| Interval score, 10 tests, new values | {{score}} | {{p.score}} |
| Chang'e-6 central (measured {{s.ce6.m}}) | {{s.ce6.c2}} ppb, range {{s.ce6.lo}} to {{s.ce6.hi}} | {{p.s.ce6.c}} ppb, range {{p.s.ce6.lo}} to {{p.s.ce6.hi}} |
| Mare Tranquillitatis median | {{med.tranq}} ppb | {{p.med.tranq}} ppb |
| Total, top 3 m, below {{maxLat}}° (low, central, high) | {{t.low}}, {{t.central}}, {{t.high}} t | {{p.t.low}}, {{p.t.central}}, {{p.t.high}} t |
| Files | [downloads/lha-1.3.2](/downloads/lha-1.3.2/SHA256SUMS); earlier data versions [1.3.1](/downloads/lha-1.3.1/SHA256SUMS) and [1.3](/downloads/lha-1.3/SHA256SUMS), kept unchanged | [downloads/lha-1.2](/downloads/lha-1.2/SHA256SUMS) and [downloads/lha-1.1](/downloads/lha-1.1/SHA256SUMS), kept unchanged |

The prediction scoreboard keeps every value as it was registered. The values of {{model}} were registered as a second set on December 22, 2026, beside the first set, which an earlier model made. Each set is scored as a prediction of its own model, and the values of other versions are shown only for comparison.

## Sources

- **S1** Crawford, I. A. (2015). Lunar resources: a review. *Progress in Physical Geography* 39(2), 137 to 167. https://doi.org/10.1177/0309133314567585 (preprint https://arxiv.org/abs/1410.6865)
- **S2** Fegley, B. and Swindle, T. D. (1993). Lunar volatiles: implications for lunar resource utilization. In *Resources of Near-Earth Space*, University of Arizona Press. Cited through S1.
- **S4** Wittenberg, L. J., Santarius, J. F. and Kulcinski, G. L. (1986). Lunar source of ³He for commercial fusion power. *Fusion Technology* 10, 167 to 178. https://doi.org/10.13182/FST86-A24972
- **S5** Fa, W. and Jin, Y.-Q. (2007). Quantitative estimation of helium-3 spatial distribution in the lunar regolith layer. *Icarus* 190, 15 to 23. https://doi.org/10.1016/j.icarus.2007.03.014
- **S6** Fa, W. and Jin, Y.-Q. (2010). Global inventory of helium-3 in lunar regolith estimated by multi-channel microwave radiometer on Chang'E-1. *Chinese Science Bulletin* 55, 4005 to 4009. https://doi.org/10.1007/s11434-010-4198-9
- **S7** Johnson, J. R., Swindle, T. D. and Lucey, P. G. (1999). Estimated solar wind-implanted helium-3 distribution on the Moon. *Geophysical Research Letters* 26(3), 385 to 388. https://doi.org/10.1029/1998GL900305
- **S44** Hapgood, M. A. (2007). Modelling long-term trends in lunar exposure to the Earth's plasmasheet. *Annales Geophysicae* 25, 2037 to 2044. https://doi.org/10.5194/angeo-25-2037-2007
- **S45** Williams, J.-P., Paige, D. A., Greenhagen, B. T. and Sefton-Nash, E. (2017). The global surface temperatures of the Moon as measured by the Diviner Lunar Radiometer Experiment. *Icarus* 283, 300 to 325. https://doi.org/10.1016/j.icarus.2016.08.012
- **S8** NASA Science (2008). The Moon and the magnetotail ("takes about six days to cross"). https://science.nasa.gov/science-news/science-at-nasa/2008/17apr_magnetotail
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
- **S46** Zhang, X.-H., Su, F., Li, Y.-J. et al. (2026). Deeper solar wind penetration on the Moon's farside from noble gas records. *Nature Geoscience* 19, 887 to 892. https://doi.org/10.1038/s41561-026-02042-w. Chang'e-6 regolith: ³He of 4.42 ppb (2.69 to 5.99), our arithmetic from the published ⁴He and ³He/⁴He. Chang'e-5 soil holds about 2.5 times as much ⁴He and about 2.8 times as much ilmenite.
- **S47** Interlune instruments: multispectral camera on the Astrolab FLIP rover, Astrobotic Griffin-1 (Astrolab, 2025-08-05), https://www.astrolab.space/2025/08/05/interlune-to-fly-multispectral-camera-on-astrolab-flip-rover-to-measure-helium-3-on-the-moon/ ; NASA-funded payload on a 2028 commercial lander (Interlune, 2026-05-04), https://www.interlune.space/press-release/interlune-awarded-6-9-million-contract-from-nasa-for-lunar-resource-development. Griffin-1: no earlier than January 2027 (NASA and Voyager, late 2026, via Wikipedia, read 2026-12-19; Astrobotic's last update, 2025-10-24, gave a July 2026 window), https://en.wikipedia.org/wiki/Griffin_Mission_One
- **S49** Zhang, X., Su, F., Avice, G., Stuart, F. M. et al. (2024). Presence of non-solar derived krypton and xenon unveiled by Chang'e-5 lunar soils. *Earth and Planetary Science Letters* 637, 118725. https://doi.org/10.1016/j.epsl.2024.118725. Nine subsamples of scooped Chang'e-5 soil: ³He of 11.2 ppb, our arithmetic from ⁴He (19.85 ± 2.1) × 10⁻² cm³ STP/g and ³He/⁴He (4.20 ± 0.02) × 10⁻⁴.
- **S50** Heber, V. S. et al. (2009). Noble gas composition of the solar wind as collected by the Genesis mission. *Geochimica et Cosmochimica Acta* 73, 7414 to 7432. https://doi.org/10.1016/j.gca.2009.09.013. Solar wind ³He/⁴He (4.64 ± 0.09) × 10⁻⁴.
- **S51** Li, C. et al. (2022). *National Science Review* 9, nwab188. https://doi.org/10.1093/nsr/nwab188. Chang'e-5 bulk soil TiO₂ about 5.0 wt% (XRF, Table 1).
- **S52** Li, C. et al. (2024). *National Science Review* 11, nwae328. https://doi.org/10.1093/nsr/nwae328. Chang'e-6 scooped soils 2.7 wt% TiO₂ (Table 2); local basalt 5.08 wt%.
- **S53** ispace FY2026 first-quarter earnings call (2026-08-12): Magna Petra's payload moved from Mission 3 (now 2028) to Mission 4 or later (2029). https://stockanalysis.com/quote/tyo/9348/transcripts/669940-q1-26-27/
- **S54** Bandfield, J. L. et al. (2011). Lunar surface rock abundance and regolith fines temperatures derived from LRO Diviner Radiometer data. *Journal of Geophysical Research* 116, E00H02. https://doi.org/10.1029/2011JE003866. Data: Diviner rock abundance, DGDR_RA_AVG_CYL_128, PDS Geosciences Node, with the local-slope correction of Bandfield et al. (2016).
- **S55** Yang, C. et al. (2023). *Nature Communications* 14, 7554. Kaguya Multiband Imager element maps by deep learning. https://doi.org/10.1038/s41467-023-43358-0. TiO₂ map used: the release without Chang'e-5 soils, figshare https://doi.org/10.6084/m9.figshare.24081438
- **S56** Zhang, L. et al. (2023). *Icarus* 397, 115505. https://doi.org/10.1016/j.icarus.2023.115505. Kaguya Multiband Imager TiO₂ map, calibrated on Apollo, Luna and Chang'e-5 soils. Data: https://doi.org/10.5281/zenodo.7264329
- **S57** Eugster, O. et al. (1975). Proceedings of the 6th Lunar Science Conference, 1989 to 2007. Luna 20 bulk soil, one aliquot: 2.33 ppb ³He.
- **S58** Helunar per-sample calibration dataset (2026): 685 published helium analyses of 106 samples from 32 papers, with stations, transcription and corrections, in data/calibration/ of https://github.com/no-donut-for-you/lunar-he3 . Soil chemistry from the Handbook of Lunar Soils (Morris et al. 1983, JSC 19069), https://www.lpi.usra.edu/lunar/samples/LunarSoils.pdf
- **S63** NASA Lunar Sample Compendium (Meyer, 2010), sample 74220, the Apollo 17 orange soil: 66 to 84% orange glass, 7 to 29% black glass, at most 0.3% ilmenite grains, and an exposure index (Is/FeO) of 1, extremely immature. https://curator.jsc.nasa.gov/lunar/lsc/74220.pdf
