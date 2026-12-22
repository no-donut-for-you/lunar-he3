# Helunar data pipeline

Downloads public lunar rasters and turns them into:

1. Global value rasters on one grid (simple cylindrical, Moon sphere R = 1737.4 km, lon -180..180, lat 90..-90), kept as COGs in `data/cog/`.
2. Geodetic XYZ WebP tiles in `data/tiles/<layer>/{z}/{x}/{y}.webp` (2x1 tiles at level 0, 256 px, y = 0 at the north edge), for CesiumJS `GeographicTilingScheme`.
3. Int16 point-query grids at 0.25 deg (1440 x 720) in `data/grids/<layer>.i16`, described by `data/grids/manifest.json` (scale, offset, nodata, stats, legend, tile URLs, sources).
4. Whole-globe images for the story globe: `data/images/<layer>_2048.webp` (2048 x 1024) and `_1024.webp`, same colours as the tiles, transparent where there is no data.

## Run

```bash
cd lunar-he3
/opt/homebrew/bin/python3 -m venv --system-site-packages pipeline/.venv   # uses Homebrew GDAL's osgeo + numpy
pipeline/.venv/bin/python -m pipeline build              # download + everything
pipeline/.venv/bin/python -m pipeline download [source]  # only fetch (resumable, size-checked)
pipeline/.venv/bin/python -m pipeline grids [layer ...]  # values, COGs, grids, manifest (no tiles)
pipeline/.venv/bin/python -m pipeline layers [layer ...] # same plus tiles
pipeline/.venv/bin/python -m pipeline fine               # he3_fine: LHA-1.2 on 400 m WAC TiO2, near-side box
pipeline/.venv/bin/python -m pipeline release            # data/release/lha-1.2/ (never touches earlier releases)
pipeline/.venv/bin/python -m pipeline.promote_lha13 [check|layers|fine|release]  # LHA-1.3 from data/candidate/lha-1.3-r1 (dataset 1.3.1)
pipeline/.venv/bin/python -m pipeline.promote_lha13_cut [check|layers|fine|release|verify]  # dataset 1.3.2 (live): the cut, from the published 1.3.1 files
```

Requires GDAL 3.8+ CLI (`gdalwarp`, `gdaldem`, `gdal2tiles.py`) with WebP. Finished steps are skipped (output newer than inputs); delete a file in `data/work/` or `data/tiles/<layer>/.done` to redo it. Raw downloads are about 7.0 GB (4.0 GB of them for the operational layers: Diviner rock abundance and LOLA LDEM_128).

## Code map

| File | Role |
|---|---|
| `config.py` | paths, Moon radius, grid size |
| `sources.py` | source URLs, credit, licence, resolution |
| `catalog.py` | published layers: units, legend range, Int16 scale/offset, max tile level |
| `ramps.py` | colour-blind-safe ramps, gdaldem tables, legend specs |
| `recolour_he3.py` | new colours for the published helium-3 map: tiles, images and legend; the values are never written |
| `gdalutil.py` | shared GDAL helpers: degree labelling, global warp, strip processing, COG, colour, tiles |
| `layers/wac.py`, `lola.py`, `tio2.py`, `mi.py`, `diviner.py`, `illum.py`, `he3.py` | one module per source |
| `layers/rocks.py`, `fine_slope.py`, `regolith.py` | operational screening layers (research/operational-layers.md) |
| `cells.py` | block-wise aggregation of 128 ppd sources straight onto the 0.25 deg grid |
| `he3_model.py`, `calibrate.py`, `inventory.py` | He-3 model LHA-1.2 formulas, site calibration, totals (below 70 deg in that version) |
| `candidate_lha12.py`, `candidate_lha12_v2.py` | the LHA-1.2 candidates and the nested leave-one-out test (reused by `layers/he3.py` for `validationLoo`); LHA-1.1 inputs kept in `data/work/lha11/` |
| `he3_fine.py`, `fine_check.py` | he3_fine: LHA-1.2 unchanged on native 400 m WAC TiO2, 60S-60N x 90W-90E, COGs, tiles z4-6, check against the 0.25 deg grid, manifest key `he3_fine` (research/he3-fine.md) |
| `grids.py` | Int16 grids and their manifest entries |
| `candidate_lha13.py`, `candidate_lha13_r1.py` | LHA-1.3 candidate and amendment R1 (gate, no-Shorty-glass release check), outputs in `data/candidate/lha-1.3-r1/` |
| `promote_lha13.py` | promotes the R1 candidate (C-MI) to the live grids, COGs, tiles, manifest and `data/release/lha-1.3.1/`; afterwards `build`, `fine` and `release` leave the He-3 layers alone |
| `mi_fill.py` | C-MI TiO2 assembly: joint coverage of the two MI maps and the shifted ensemble fill in the MI orbit gaps (dataset 1.3.1) |
| `cut_rule.py` | dataset 1.3.2: which He-3 values are left out (above 65 deg, and false highs in the MI orbit gaps) and the totals on the cells that stay |
| `promote_lha13_cut.py` | dataset 1.3.2: applies the cut to the 0.25 deg and 400 m files, tiles, images and manifest, writes `data/release/lha-1.3.2/` and checks every value against 1.3.1 |
| `build.py` | runs everything and writes the manifest |

## Sources and what was done to them

| Layer(s) | Source and URL | Credit / licence | Native resolution | Processing |
|---|---|---|---|---|
| basemap | LROC WAC Global Morphology Mosaic, `WAC_GLOBAL_E000N0000_064P.IMG`, https://pds.mcp.nasa.gov/data/store/img/lunar_reconnaissance_orbiter/pds4/lroc/lro-l-lroc-5-rdr/LROLRC_2001/DATA/BDR/WAC_GLOBAL/ | NASA/GSFC/Arizona State University. NASA PDS data, public domain, credit requested | 64 ppd (~474 m) | Stretched to 8 bit between the 0.5 and 99.8 percentiles; tiles z0-6 |
| elevation, slope, hillshade | LOLA GDR `ldem_64.img/.lbl`, https://pds-geosciences.wustl.edu/lro/lro-l-lola-3-rdr-v1/lrolol_1xxx/data/lola_gdr/cylindrical/img/ | NASA/GSFC LOLA Science Team (Smith et al. 2010). Public domain, credit requested | 64 ppd | 0..360 lon re-split to -180..180 without resampling; height = radius - 1737400 m; slope and hillshade (sun az 315, alt 45) computed with the east spacing scaled by cos(lat); elevation display = batlow colour multiplied by hillshade; tiles z0-6 (slope z0-5) |
| tio2 | LROC WAC TiO2, 8 tiles `WAC_TIO2_E350{N,S}{0450,1350,2250,3150}.IMG`, https://pds.mcp.nasa.gov/data/store/img/lunar_reconnaissance_orbiter/pds4/lroc/lro-l-lroc-5-rdr/LROLRC_2001/DATA/SDP/WAC_TIO2/ | NASA/GSFC/ASU; Sato et al. (2017) Icarus 296, 216-238, doi:10.1016/j.icarus.2017.06.013. Public domain, credit requested | 400 m (~76 ppd), 70S-70N | Mosaicked, averaged to 64 ppd; values outside 0-40 wt% set to no data. Producers set <2 wt% (detection limit) to 1 wt%; values >15 wt% are flagged by them as unreliable |
| feo, omat | Kaguya MI mineral maps, 4 ppd: `Lunar_Kaguya_MIMap_MineralDeconv_FeOWeightPercent_50N50S.tif`, `..._OpticalMaturityIndex_50N50S.tif`, https://asc-pds-services.s3.us-west-2.amazonaws.com/mosaic/Lunar_MI_mineral_maps/4ppd/ (USGS planetarymaps mirror) | JAXA/SELENE; Lemelin et al. (2019) Planet. Space Sci. 165, 230-243; hosted by USGS Astrogeology. Check JAXA data policy before redistribution | 4 ppd, 50S-50N | Used as is (already on the 0.25 deg grid); FeO outside 0-30 wt% and OMAT outside 0.001-1 set to no data; tiles z0-2 |
| temp_max, temp_min, temperature | Diviner Tbol `diviner_tbol_max.xyz`, `diviner_tbol_min.xyz`, https://luna1.diviner.ucla.edu/~jpierre/diviner/level4_raster_data/ | NASA/GSFC/UCLA Diviner team; Williams et al. (2017) Icarus 283, 300-325 | 0.5 deg, global | Text table to raster, bilinear to 4 ppd; temperature = (max + min) / 2 (display summary, not a time average); tiles z0-2 |
| illumination, psr | LOLA `AVGVISIB_65{N,S}_240M_201608` and `LPSR_65{N,S}_240M_201608`, https://imbrium.mit.edu/EXTRAS/ILLUMINATION/IMG/ | NASA/GSFC LOLA team; Mazarico et al. (2011) Icarus 211, 1066-1081 | 240 m polar stereographic, poleward of 65 deg (square images reach ~55 deg at the corners) | Warped to 32 ppd by averaging: illumination = % of time the solar disc is visible, psr = % of the cell in permanent shadow; tiles z0-4. Equirectangular stretches the poles: a polar-stereographic inset is the better view |
| (He-3 input) | Lunar Prospector GRS elemental abundances, `lpgrs_high1_elem_abundance_2deg.tab`, https://pds-geosciences.wustl.edu/lunar/lp-l-grs-5-elem-abundance-v1/lp_9001/data/ | Prettyman et al. (2006) JGR 111, E12007; NASA PDS Geosciences Node | 2 deg equal-area bins (high-altitude phase, ~150 km footprint), global | TiO2 weight fraction x 100 rasterised to 0.5 deg; used where WAC is below 2 wt% |
| rocks | Diviner rock abundance `dgdr_ra_avg_cyl_128_img.img/.lbl`, https://pds-geosciences.wustl.edu/lro/urn-nasa-pds-lro_diviner_derived1/data_derived_gdr_l3/cylindrical/img/ | NASA/GSFC/UCLA Diviner team; Bandfield et al. (2011) JGR 116, E00H02, doi:10.1029/2011JE003866 (slope-corrected per Bandfield et al. 2016, label). Public domain, credit requested | 128 ppd (~237 m), 80S-80N | RA = DN x 0.001, clipped to 0..1, x 100; cell = mean of observed pixels (needs >= 25% of the 1,024 pixels); tiles z0-2 |
| workable5, workable10, slope_median | LOLA GDR `ldem_128.img/.lbl`, same LOLA URL as above | NASA/GSFC LOLA Science Team (Smith et al. 2010). Public domain, credit requested | 128 ppd (~237 m), global, interpolated between tracks | Height = DN x 0.5 m; slope with the same gradients as `lola.py` at 128 ppd; per cell: % of pixels with slope <= 5 and <= 10 deg, median slope; tiles z0-2 |
| regolith, regolith_nearest | Rajsic et al. (2026) PSJ doi:10.3847/PSJ/ae7a6f; `RegolithData_Literature.xlsx` (54 published estimates), https://github.com/mattjsquared/lunar-surface-regolith/tree/v2.0.0 , plus their 13 crater-group estimates (notebook output, in `regolith.py`) | Code and tables GPL-3.0; cite paper and software v2.0.0 doi:10.5281/zenodo.18829373 | 67 points | IDW, 9 nearest, power 2, chord distance (as the paper); regolith_nearest = great-circle km to the nearest estimate; regolith tiles z0-2, regolith_nearest grid only |
| he3, he3_low, he3_high, he3_alt_a, he3_quality | `he3_model.py` (LHA-1.2, research/lha-1.2-review.md) | Helunar model | 16 ppd | See below; tiles z0-3 for he3 only; all NaN above 70 deg (the live dataset 1.3.2 ends at 65 deg) |

All derived products are labelled EPSG:4326 only for `gdal2tiles` (it needs it for the geodetic profile); the numbers are degrees on the 1737.4 km Moon sphere (IAU_2015:30100). COGs carry `+proj=longlat +R=1737400`.

## He-3 model (LHA-1.2)

`he3_model.py` holds the formulas, `calibrate.py` the fit, `layers/he3.py` the inputs, `inventory.py` the totals. Rules: decisions/log.md 2026-12-20 (amendment R1b); review: research/lha-1.2-review.md; LHA-1.1 stays in `data/release/lha-1.1/`.

1. TiO2 at 16 ppd: LROC WAC TiO2 (Sato et al. 2017, averaged from 64 ppd) where it is at or above its 2 wt% detection limit; below that (the WAC 1 wt% placeholder) Lunar Prospector GRS TiO2 (Prettyman et al. 2006, 2 deg equal-area bins, bilinear to 16 ppd). Floor 0.3 wt%. Grid `he3_quality`: 0 = WAC, 1 = Lunar Prospector low-Ti.
2. Calibrations B = a + b T (central) and A = (a + b T) Fn / F_ref (alternative, layer `he3_alt_a`) are fitted by least squares on the nine Slyuta et al. (2007) sites, using the mean of the 3 x 3 cells of the map's own TiO2 around each station. C (Ding et al. 2023) is kept as published. Fn = cos(lat) (2 - s (2 - g(p))) / 2 with magnetotail f = 4.5 / 29.53 and shielding s = 0.77 (Hapgood 2007), used by A only.
3. `he3` = B. `he3_low` = min(A, max(0.85, min(A, B, C) - w)), `he3_high` = max(A, B, C) + w, w = the larger leave-one-out RMSE of A and B, plus 1 ppb where `he3_quality` = 1 (in proportion to the LP share). The 0.85 ppb floor is an assumption (0.47 ppb alternative; both totals in the manifest). Values above 18 ppb are extrapolation (legend `overflowAbove`).
4. In LHA-1.2 every He-3 layer is NaN poleward of 70 deg (`he3UnconstrainedAboveLat`; 65 deg in the live dataset 1.3.2, see below).
5. Validation: per-site values (`validation`) and the nested leave-one-out test of the published range against LHA-1.1 (`validationLoo`, the release gate).
6. Inventory: top 3 m at 1660 kg/m3 (Crawford 2015), summed with exact spherical cell areas, Moon below 70 deg in LHA-1.2.

## Live He-3 layers (model LHA-1.3, dataset 1.3.2)

The live helium-3 files come from `promote_lha13.py` (model) and `promote_lha13_cut.py` (cut), not from the LHA-1.2 steps above. The cut leaves values out and changes none: nothing poleward of 65 deg, where the two Kaguya MI TiO2 maps end, and in the MI orbit gaps no filled value more than 1 ppb above every MI cell within 2 deg. Measurements and limits: research/lha-1.3-data-1.3.2.md.

## Grid format (for the web app)

- File `data/grids/<layer>.i16`: 1440 x 720 Int16 little-endian, row 0 = 90N..89.75N, col 0 = 180W..179.75W.
- `i = floor((90 - lat) * 4) * 1440 + (floor((lon + 180) * 4) % 1440)`; `value = raw * scale + offset`; `raw == -32768` means no data.
- Each cell is the mean of the finer source pixels inside it.
