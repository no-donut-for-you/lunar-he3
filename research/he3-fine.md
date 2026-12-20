# he3_fine: helium-3 at 400 m over the near-side maria

As of 2026-12-20. Author: data agent. Manifest key: `he3_fine` (top level of `data/grids/manifest.json`, not under `layers`, so the atlas and the release are unchanged). Code: `pipeline/he3_fine.py`, `pipeline/fine_check.py`; run `pipeline/.venv/bin/python -m pipeline fine`.

**Caveat, first:** same model as LHA-1.1, finer TiO2 input; the uncertainty is not smaller: calibration still on 9 sites.

## Why

Lunar companies look at the near-side maria. LHA-1.1 cells are 0.25 deg (about 7.6 km), too coarse to compare places inside one mare. The TiO2 map behind LHA-1.1 is already at 400 m; LHA-1.1 averaged it to 16 ppd. This product keeps the input at its native scale and changes nothing else.

## Method

- **TiO2.** LROC WAC TiO2, Sato et al. (2017), Icarus 296, 216-238, doi:10.1016/j.icarus.2017.06.013 (the DOI 10.1002/2016JE005093 in the brief resolves to a Mars paper, Waugh et al. 2016; not used). The same 8 PDS tiles as LHA-1.1 (`WAC_TIO2_E350{N,S}*.IMG`, already in `data/raw/tio2`; URL rechecked 2026-12-20: HTTP 200, size matches). Native pixel 398.99 m = exactly 1/76 deg on the 1737.4 km sphere, so the box is a nearest-neighbour cut with no resampling. Values outside 0 to 40 wt% are no data, as in LHA-1.1. Kaguya MI TiO2 was not used: LHA-1.1 is calibrated on WAC TiO2, and a different TiO2 source would change the model, not its resolution.
- **Blend with Lunar Prospector.** The LHA-1.1 WAC/Lunar Prospector weight (all WAC at 2.5 wt% and above, all LP at 1.5 and below, Gaussian sigma 0.25 deg) is built exactly as in `layers/he3.py` at 16 ppd and resampled bilinearly to 76 ppd. Lunar Prospector TiO2 is the same smoothed 0.5 deg raster, bilinear. T = max(w WAC + (1 - w) LP, 0.3 wt%) per 400 m pixel.
- **Fluence.** Fn of LHA-1.1 (s = 0.77) evaluated at each pixel centre; it is analytic, so there is nothing to resample.
- **Model.** `he3_model.he3_ppb` with the LHA-1.1 calibration read from `data/work/he3_calibration.json`: A = (0.6408 + 1.2999 T) Fn / F_ref central, low/high from A, B, C widened by 3.34 ppb (+1 ppb x LP share). No coefficient refitted, no existing grid, COG or tile touched.
- **Extent.** 60 S to 60 N, 90 W to 90 E (13,680 x 9,120 pixels). The pipeline has no mare mask, so it is a box; highlands inside it are computed too and mostly fall under the ramp's transparent 1.5 ppb floor in the tiles.
- **Values** rounded to 0.01 ppb (the grid step) before compression.

## Outputs and size

| Output | Detail | Size |
|---|---|---|
| `data/cog/he3_fine.tif`, `_low.tif`, `_high.tif` | Float32 COG, deflate, overviews, `+proj=longlat +R=1737400` | 459 MB with quality |
| `data/cog/he3_fine_quality.tif` | Byte, 0 = mostly WAC, 1 = mostly Lunar Prospector (range +1 ppb) | 1 MB |
| `data/tiles/he3_fine/{4,5,6}/` | WebP, helio ramp (same colours as `tiles/he3`), 184 + 619 + 2,242 = 3,045 tiles | 12.3 MB (33 MB on disk) |

Tiles start at z4, above the existing `tiles/he3` (z0 to 3), and stop at z6 (91 ppd, the first level finer than the 76 ppd source). The web app would draw them over `he3` inside the rectangle given in the manifest. The tile budget (1.5 GB) is far away; z7 would add about 9,000 tiles and show nothing the source has.

## Consistency with LHA-1.1

Mean of the 19 x 19 fine pixels in each 0.25 deg cell, minus the published Int16 grid, over the 345,600 cells of the box. Tolerance stated before the run: 99% of cells within 0.25 ppb and mean bias within 0.05 ppb. **Passed.**

| Layer | Mean diff | Mean abs | RMSE | p99 abs | Max abs | Within 0.25 ppb |
|---|---|---|---|---|---|---|
| he3 | -0.0001 | 0.003 | 0.006 | 0.007 | 1.16 | 99.99% |
| he3_low | +0.013 | 0.013 | 0.040 | 0.195 | 0.52 | 99.74% |
| he3_high | +0.001 | 0.004 | 0.010 | 0.028 | 2.39 | 99.99% |

- The 19 cells off by more than 0.25 ppb in he3 all lie poleward of 53 deg, most within 2 deg of the box edge at 60 N or 60 S, where WAC has high-value artefacts (producers flag >15 wt% as unreliable) and LHA-1.1 averaged them through 64 ppd first.
- he3_low reads slightly high (WAC cells: +0.05 ppb mean) because low = max(0, ...) is not linear: the mean of clipped pixels is above the clip of the mean. Expected, small.

## What the finer input shows, and what it does not

- Inside WAC-dominated cells the fine He-3 varies: median within-cell standard deviation 1.1 ppb, median spread (max minus min) 6.5 ppb. That is real TiO2 contrast (fresh craters, ejecta rays, flow boundaries) plus WAC pixel noise; the two cannot be separated here.
- Fine pixels reach 40 ppb where WAC reads up to 40 wt% (0.01% of pixels above 18 ppb). Above 18 ppb is extrapolation, as in LHA-1.1, and single bright pixels are more likely artefacts than ore.

## Limits

1. The uncertainty is not smaller. The range is still LHA-1.1's (leave-one-out RMSE 3.34 ppb plus the A/B/C spread), fitted on 9 sites with a 3x3 cell mean of TiO2; a 400 m pixel does not carry a 400 m-scale error.
2. The fit used 0.25 deg TiO2. Applying it to 400 m TiO2 assumes He-3 follows TiO2 linearly at both scales; nothing tests that.
3. WAC below 2 wt% is a 1 wt% placeholder; inside WAC-dominated areas those pixels read 1 wt%.
4. Maturity (OMAT) is not in the model, so fresh craters, which hold less implanted gas, are not penalised; at 400 m this matters more than at 7.6 km.
5. Chang'e-5 and Chang'e-6 checks apply unchanged (the map reads about 2.2 times high at Chang'e-6).
6. The panel's caution stands (research/expert-panel-2026-12-19.md, section 6): a fine grid can look more precise than the model is. Show the caveat next to every fine value.

## Housekeeping

No new downloads (raw TiO2 already on disk, 1.1 GB). Intermediate 76 ppd inputs (~820 MB) were deleted after the run; the value rasters `data/work/he3_fine*_76.tif` (~205 MB) are kept for the check. A rerun rebuilds the inputs in about 3 minutes.
