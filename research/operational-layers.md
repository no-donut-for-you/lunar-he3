# Operational layers for site screening

As of 2026-12-20. Author: data agent. Audience: the Helunar team (web, science, CEO) and anyone wiring these layers into the prospect score.

Why: the expert panel (research/expert-panel-2026-12-19.md, section 4.4 and section 6) found that the prospect score weighs regolith and rocks while the manifest had neither. These six layers fill that gap with public data. They do not make the atlas a site-selection tool: one cell is 0.25 deg (about 7.6 km at the equator), and every layer below is a summary of what lies inside that cell.

All six are Int16 grids, 1440 x 720, in `data/grids/` with entries in `data/grids/manifest.json` (scale, units, stats, source, licence, `kind`), Float32 COGs in `data/cog/`, and tiles z0 to 2 plus globe images for all but `regolith_nearest`. Code: `pipeline/layers/rocks.py`, `fine_slope.py`, `regolith.py`, `pipeline/cells.py`. They are not in the LHA-1.1 release package (see the end).

## 1. Rock abundance: `rocks`

- **What it is.** Share of the surface covered by rocks large enough to stay warm through the lunar night, roughly 1 m and larger, from Diviner nighttime cooling curves (Bandfield et al. 2011, JGR 116, E00H02, doi:10.1029/2011JE003866), with the local-slope correction described in the PDS label (Bandfield et al. 2016). Product `DGDR_RA_AVG_CYL_128` (LRO-L-DLRE-5-GDR-V1.0), PDS Geosciences Node, public domain with credit.
- **Resolution.** Source 128 ppd (about 237 m), 80 S to 80 N. Cell value = mean of the observed pixels, in % of area; cells need at least a quarter of their 1,024 pixels observed. Most pixels hold one observation.
- **Numbers.** Global median 0.29%, 99th percentile 1.2%, area-weighted mean 0.34%; fresh craters reach 4 to 19% (Tycho centre cell 11%).
- **Limits.** Rocks smaller than about 1 m are not counted, and a 7.6 km mean dilutes a rocky crater rim into a quiet plain. Values above 1 (a few pixels in the source) were clipped as not physical. No data poleward of 80 deg.

## 2. Fine slope: `workable5`, `workable10`, `slope_median`

- **What it is.** Slope computed from LOLA LDEM_128 (Smith et al. 2010; LRO-L-LOLA-4-GDR-V1.0, public domain) with the same sphere-aware gradients as the existing `slope` layer, then summarised per cell: share of 237 m pixels with slope at most 5 deg (`workable5`) and at most 10 deg (`workable10`), and the median slope (`slope_median`). The existing `slope` layer (mean slope at 64 ppd) is unchanged.
- **Resolution.** 128 ppd pixels, centred differences over about 474 m. Global.
- **Numbers.** Area-weighted mean: `workable5` 47%, `workable10` 73%. Apollo 11 cell: 95% and 98%, median 1.1 deg. Tycho centre cell: 0.6% and 4%, median 31 deg.
- **Limits.** Slope depends on baseline: a 474 m baseline hides boulders, small craters and the 5 to 50 m relief that a lander or an excavator meets, so real ground is rougher than these numbers. Between LOLA tracks the DEM is interpolated, which smooths slopes, mostly near the equator. Poleward of about 85 deg values are unreliable (interpolation and meridian convergence; `slope_median` reaches 84 deg there). SLDEM2015 (59 m, 60 S to 60 N) and the LOLA polar products are the next step for any shortlisted area.

## 3. Regolith thickness: `regolith` and `regolith_nearest`

### Choice and evidence

| Candidate | What it measures | Coverage | Verdict |
|---|---|---|---|
| Rajsic et al. 2026, PSJ, doi:10.3847/PSJ/ae7a6f, code and data github.com/mattjsquared/lunar-surface-regolith v2.0.0 (doi:10.5281/zenodo.18829373) | Regolith thickness in metres: 54 published point estimates (Apollo seismic, Chang'e radar, crater studies) plus 13 crater-group estimates from 346 fresh craters, interpolated by inverse distance | Global, 67 points | **Chosen.** The only public global product in metres; reproduced exactly (IDW, 9 nearest, power 2) |
| Diviner H-parameter, Hayne et al. 2017, JGR, doi:10.1002/2017JE005387 (PDS `hpar_global_128ppd.fits`, 1.65 GB) | e-folding depth of density increase in the top few to tens of centimetres (global typical H about 6 cm) | 70 S to 70 N, 128 ppd | Measured from orbit, but describes the top decimetres, not thickness. Not a depth layer |
| Diviner regolith fines temperature, Bandfield et al. 2011 (`DGDR_ST/STN_AVG_CYL_128`) | Nighttime temperature of rock-free fines: thermal inertia of the top centimetres | 80 S to 80 N | Same problem: surface property, not thickness |
| Fa and Wieczorek 2012 (Arecibo radar), Fa and Jin 2010 (Chang'e-1 microwave) | Regolith thickness | Nearside only / global | No public raster found on PDS; the PDS Chang'e microwave bundle holds brightness temperatures, not thickness |

### What it means

- `regolith` is **modelled**, not measured from orbit: a smooth field between 67 points. Global range 2.5 to 12.5 m, 1st to 99th percentile 3.7 to 8.2 m, area-weighted mean 5.4 m. It says what the region is likely to have, never what a given kilometre has.
- `regolith_nearest` is the great-circle distance from each cell to the nearest of the 67 estimates: median 474 km, up to 1,230 km. Show it next to `regolith`; beyond about 100 km the value is interpolation.
- Licence: the authors' code and tables are GPL-3.0. Cite the paper and the software DOI with any use.

## 4. How a screening tool should use them

Thresholds below are from research/prospecting-engineering.md (rows for slope, rocks, regolith) and stay labelled UNCERTAIN where that file says so.

- **Slope.** Use `workable10` as the share of a cell where an excavator could work (mining traction is "unusable at 10 deg or more", engineering judgement) and `workable5` for landing (Artemis HLS studies use less than 5 deg at about 100 m precision). A gate like "less than 20% workable" removes crater walls and rough highlands. Never read a high share as a safe landing spot: the baseline is 474 m.
- **Rocks.** Use `rocks` as a ramp (good below 0.5%, poor above 2%, exclude above 5%; UNCERTAIN). A cell mean above 2% means fresh ejecta somewhere in the cell, which also hints at thin regolith there. Cell means rarely exceed 5% (99.9th percentile 3.7%), so a gate at 10% almost never fires.
- **Regolith.** Mining designs assume at least 3 m. The interpolated field is above 3 m almost everywhere (minimum 2.5 m, at one point), so a "less than 1 m" gate never fires and a depth factor that saturates at 3 m is close to 1 everywhere. That is the honest result: public data cannot tell sites apart by regolith thickness at this scale. Show it as context with `regolith_nearest`, and give it low or zero weight in the score.
- **Always say what is missing.** A score built on these layers screens regions; it does not clear a site.

## 5. Still missing

- **Boulder maps from LROC NAC.** Aussel et al. 2025 (JGR Planets; numbers as quoted in research/prospecting-engineering.md, SECONDARY) mapped about 94 million boulders larger than 4.5 m between 60 S and 60 N; density per size bin and a NAC rock abundance map are on Zenodo, CC BY 4.0, doi:10.5281/zenodo.15520275 (`boulder_density_map.tif`, 22 MB, URL checked: HTTP 200). The best next layer; not built in this round.
- **Mini-RF radar (S-band CPR).** Sees decimetre-scale rocks at and below the surface, the size that jams sieves. Global mosaics are archived by the PDS (not checked or processed this round).
- **High-resolution slope.** SLDEM2015 at 59 m (60 S to 60 N) and the LOLA polar DEMs at 5 to 60 m, for shortlisted areas only.
- **Regolith thickness at site scale.** Only from crater morphology mapped on NAC images per site, or from future ground-penetrating radar. Nothing public does it globally.

## 6. Release status

`pipeline/release.py` rebuilds the whole `data/release/lha-<model>/` folder (removes it, writes every GeoTIFF, regenerates README, CHANGELOG, CITATION.cff, SHA256SUMS and the zip). It has no way to add layers without regenerating the LHA-1.1 package and its docs, so these layers are not in `data/release/lha-1.1/`. Adding them belongs to the next release (for example as an `operational/` folder in LHA-1.2), with LICENCE entries for `rocks`, `lola128` and `regolith` (the last one GPL-3.0).
