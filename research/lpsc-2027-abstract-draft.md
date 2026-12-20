# LPSC 2027 abstract: DRAFT for owner review (not submitted)

Status: draft written 2026-12-20. Nothing has been submitted and no account was created. Every number below comes from `content/en/methodology.md`, `data/grids/manifest.json`, `research/independent-checks.md` or `web/src/data/predictions.json`, all as of LHA-1.1.

## Submission rules (checked 2026-12-20)

| Item | Value | How sure |
|---|---|---|
| Conference | 58th LPSC, 2027-03-15 to 19, The Woodlands, Texas, and virtual | Listed by LPL Arizona and astrobiology.com event pages |
| Abstract deadline | **2027-01-05, 11:59 p.m. U.S. Central Time** (= 05:59 UTC on 2027-01-06) | Date shown for the official page (hou.usra.edu/meetings/lpsc2027/) in search results; time from a third-party deadline page. **The official page returned HTTP 403 to every automated fetch (WebFetch and curl, 4 URLs), so I could not read it myself. Confirm by hand.** |
| Length and format | Two pages max, PDF, U.S. letter, at most 3 MB, LPI Word/RTF template (or 1-inch margins on all sides) | **ASSUMPTION: these are the 2026 rules**, carried over by a third-party summary. The 2027 call could not be opened |
| Fee, author limits, session codes | Not verified | Read the 2027 call by hand |

Before submitting, the owner needs: the 2027 call read by hand; the author name(s) and affiliation; a session choice (e.g. lunar resources or ISRU, if offered); and, ideally, the Zenodo DOI and public code that panel item 3 asks for. The abstract cites the dataset by URL until that DOI exists.

---

## AN OPEN, VERSIONED, UNCERTAINTY-AWARE GLOBAL HELIUM-3 MAP OF THE MOON (LHA-1.1) WITH A PUBLIC, DATED PREDICTION SCOREBOARD.

[Author name], Helunar (helunar.com; contact [e-mail]).

**Introduction:** Global estimates of solar-wind-implanted ³He in lunar regolith exist [1-3], but none we could find is released as an open, downloadable grid with a per-cell range, versioned coefficients and published errors against returned samples. Commercial and agency interest in lunar ³He now outpaces ground truth: every planned ³He measurement (lander mass spectrometry, an extraction payload) is still years away [4]. We present LHA-1.1, an open model and dataset (GeoTIFF, CC BY 4.0) built to be tested, and a public scoreboard of predictions frozen before missions report. We do not claim a resource estimate.

**Model:** LHA-1.1 follows the structure of Johnson et al. [1] and Fa and Jin [2]: ³He rises linearly with TiO₂ (ilmenite proxy) and scales with normalized solar wind fluence Fn. Coefficients are fitted on open site values, because the originals are not published.

*Titanium (T, wt%).* LROC WAC TiO₂ [5] (16 px/deg) blended with Lunar Prospector GRS TiO₂ [6]: WAC alone at ≥2.5 wt%, Lunar Prospector alone at ≤1.5 wt% (below the WAC detection limit), linear mix between; Lunar Prospector alone above 70°. Each cell carries a quality code (0 mostly WAC, 1 mostly Lunar Prospector, 2 above 70°).

*Fluence.* Fn = cos λ · (2 − s(2 − g(p)))/2, with the magnetotail geometry g(p) of Fa and Jin as written by Shukla et al. [2,7], 4.5 days per lunation inside the tail [8] (f = 0.152) and a blocked flux share s = 0.77. Fn is 0.65 at the near-side center and 1.00 on the far-side equator.

*Calibration.* Version A (central): C = (0.641 + 1.300 T) · Fn / 0.649 ppb, fitted on the "most representative" bulk-soil values compiled by Slyuta et al. [9] at 9 sites (Apollo 11, 12, 14, 15, 16, 17; Luna 16, 20, 24), with T read from the map itself (3 × 3 cells of 0.0625° around each site). Two alternatives define the range: B, TiO₂ only (0.825 + 1.430 T), and C, Ding et al. 2023 (1.379 + 1.072 T) [10]. Per cell, C_low = max(0, min(A,B,C) − w) and C_high = max(A,B,C) + w, with w = 3.34 ppb (the leave-one-out RMSE of A) + 1 ppb × the Lunar Prospector share. Soil maturity is not in the model: adding Kaguya OMAT [11] as a linear term raised leave-one-out RMSE from 3.34 to 4.30 ppb, so it is shown only as a context layer. Grid: 0.25° (1440 × 720), IAU Moon sphere; no claim above 70° latitude.

**Results:** *Fit (n = 9).* A: R² 0.61, RMSE 2.37 ppb, leave-one-out RMSE 3.34 ppb. B: R² 0.74, RMSE 1.94, leave-one-out 2.76. C (not fitted here): R² 0.65, RMSE 2.26. Refitting with shielding s from 0 to 1 gives leave-one-out errors of 2.68 to 3.67 ppb, best with no shielding: the samples cannot constrain the fluence term. All 9 sites fall inside the range, Apollo 11 (15.1 measured, 11.1 map) at its top; this is expected by construction and is not a test.

*Inventory (top 3 m, ρ = 1,660 kg/m³ [12]).* Low / central / high: about 67,000 / 423,000 / 1,320,000 t. About 61% of the central total sits in low-Ti (quality 1) cells, where the value rests mostly on the fitted intercept; moving it across its leave-one-out range gives 241,000 to 685,000 t. Area medians: Mare Tranquillitatis 11.3 ppb, western Oceanus Procellarum 10.3, far-side highlands 1.6.

*Independent checks (held out, never fitted).* ³He was derived from published ⁴He and ³He/⁴He (1 cm³ STP/g of ³He = 1.3456 × 10⁵ ppb):

| Site | Measured ³He (ppb) | Map central (range) | Inside? |
|---|---|---|---|
| Chang'e-5, Li J. et al. 2023 [13] | 3.74 (2.53–4.56) | 8.34 (4.98–13.89) | no |
| Chang'e-5, Zhang X. et al. 2024 [14] | 11.2 (~10.1–12.3) | 8.34 (4.98–13.89) | yes |
| Chang'e-6, Zhang X.-H. et al. 2026 [15] | 4.42 (2.69–5.99) | 9.90 (4.59–13.24) | no |

At Chang'e-6 the map reads 2.2 times the measured value, outside its range. At Chang'e-5 the two published bulk values differ by about 3× (⁴He differs ~2.5× while ³He/⁴He agrees within 5%), and the map lies between them; Chang'e-5 neither confirms nor rejects the map.

*Where the map fails and why.* We reran the map at each site with the TiO₂ measured in the returned soil in place of the orbital value, same fluence and range rule. Chang'e-6: map 6.11 wt%, soil 2.7 wt% [16] (diluted by non-mare ejecta); the map would read 4.78 ppb against 4.42 measured, so titanium explains about 93% of the miss. Chang'e-5: map 6.79 wt%, soil 5.00 wt% [17]; the map would read 6.28 ppb, explaining about 45% of the miss against Li 2023; the rest is probably weaker retention in young, less developed soil. The fluence term also points the wrong way: same-laboratory Chang'e-6/Chang'e-5 ³He is 4.42/11.2 = 0.39, Zhang et al. find helium following ilmenite (~2.8× lower) [15], titanium alone predicts 0.58 to 0.59, and A, which gives the far-side site 1.31× the fluence (Fn 0.748 vs 0.571), predicts 0.76 even with soil TiO₂. One pair of sites cannot settle it, but it is evidence against the extra far-side fluence in A.

**Prediction scoreboard:** On 2026-12-20 we froze LHA-1.1 predictions for announced landing areas (area mean over a stated radius), published as a JSON file that is never edited, only scored. Example: IM-3, Reiner Gamma (30 km radius), central 6.71 ppb, range 1.38–10.63 ppb. Griffin-1, Chang'e-7, Chang'e-8, Chandrayaan-4 and LUPEX target areas above 70°, where the map makes no claim; the Interlune extraction payload (2028) and Magna Petra's MSOLO instrument (2029) sites are not yet public. Future model versions add entries and never replace old ones.

**What LHA-1.2 changes (pre-registered, not yet released):** (1) B, which predicts better at the 9 sites and at Chang'e-6, becomes the central model; A stays as a declared alternative, with a stated rule to return to A if new samples favor the fluence term. (2) The range will include the error between orbital and soil TiO₂, estimated at the sites where both exist, since that error is the largest source of the Chang'e-6 miss and is absent from the LHA-1.1 range. LHA-1.1 remains downloadable and scored.

**Limitations:** Nine near-side, mostly mare calibration sites; 7.6 km cells compared with gram samples; grain-size effects and possible handling losses (up to ~40% [4]) not modelled; no polar estimate.

**Data:** helunar.com/en/learn/data/ (LHA-1.1 grids, README, CHANGELOG, CITATION.cff, SHA256SUMS). [Zenodo DOI and code repository: to add before submission.]

**References:** [1] Johnson J. R. et al. (1999) *GRL* 26, 385, doi:10.1029/1998GL900305. [2] Fa W. and Jin Y.-Q. (2007) *Icarus* 190, 15, doi:10.1016/j.icarus.2007.03.014. [3] Fa W. and Jin Y.-Q. (2010) *Chin. Sci. Bull.* 55, 4005, doi:10.1007/s11434-010-4198-9. [4] Crawford I. A. (2015) *Prog. Phys. Geogr.* 39, 137, doi:10.1177/0309133314567585. [5] Sato H. et al. (2017) *Icarus* 296, 216, doi:10.1016/j.icarus.2017.06.013. [6] Prettyman T. H. et al. (2006) *JGR* 111, E12007, doi:10.1029/2005JE002656. [7] Shukla S. et al. (2020) *Remote Sens.* 12, 3350, doi:10.3390/rs12203350. [8] Hapgood M. A. (2007) *Ann. Geophys.* 25, 2037, doi:10.5194/angeo-25-2037-2007. [9] Slyuta E. N. et al. (2007) *LPSC XXXVIII*, Abstract #2175. [10] Ding C. et al. (2023) *IEEE JSTARS* 16, 2764, doi:10.1109/JSTARS.2023.3253499. [11] Lemelin M. et al. (2019) *PSS* 165, 230, doi:10.1016/j.pss.2018.10.003. [12] Carrier W. D. et al. (1991) in *Lunar Sourcebook*, Cambridge Univ. Press. [13] Li J. et al. (2023) *Commun. Earth Environ.* 4, 278, doi:10.1038/s43247-023-00937-9. [14] Zhang X. et al. (2024) *EPSL* 637, 118725, doi:10.1016/j.epsl.2024.118725. [15] Zhang X.-H. et al. (2026) *Nat. Geosci.* 19, 887, doi:10.1038/s41561-026-02042-w. [16] Li C. et al. (2024) *Natl. Sci. Rev.* 11, nwae328, doi:10.1093/nsr/nwae328. [17] Li C. et al. (2022) *Natl. Sci. Rev.* 9, nwab188, doi:10.1093/nsr/nwab188.

---

## Figure plan (two pages leave room for one figure, at most two small panels)

| Fig. | Content | Existing source | Work needed |
|---|---|---|---|
| 1a (main) | Global central ³He map, equirectangular, 70° mask, legend 0 to 18 ppb, 11 sample sites marked (9 calibration dots, Chang'e-5 and Chang'e-6 as distinct markers) | `web/public/images/he3_2048.webp` (same colours as the site tiles) or `data/release/lha-1.1/he3.tif` | Add site markers, lat/lon ticks and colour bar; export at 300 dpi; grayscale-safe check |
| 1b (main) | "The map against every soil ever measured": per-site range bar, central dot, measured value; Chang'e-5 (two values) and Chang'e-6 highlighted | `web/src/components/learn/CalibrationChart.astro` (on /en/learn/ and /en/learn/method/) | Re-plot from the manifest `validation` block as a static figure; add the soil-TiO₂ counterfactual for Chang'e-5/6 as hollow markers (6.28, 4.78 ppb) |
| Alt. (if space) | Range width (he3_high − he3_low) or quality code map | `he3_low.tif`, `he3_high.tif`, `he3_quality.tif` in the release | New render; shows where the map is weakest (Lunar Prospector cells) |
| Not used | TiO₂ (`tio2_2048.webp`) | | Only if a reviewer wants the input; the WAC raw file has a 1.0 wt% placeholder in 23% of cells (panel item 3), so label it carefully |

Suggested caption 1: "LHA-1.1 central ³He (ppb, top 3 m mixed regolith), no estimate above 70°. Right: map range (bar) and central value (dot) against measured bulk soil at the 9 calibration sites and the 2 held-out Chang'e sites; hollow markers are the map rerun with returned-soil TiO₂."

## Notes for the owner before submitting

1. **Deadline 2027-01-05, 11:59 p.m. CT, unverified by me directly** (official page 403). Read the call by hand.
2. **Format rules are the 2026 ones (assumption).** The Markdown above is roughly 1,250 words of body plus a table and references; in the LPI template with one figure it will likely run over two pages. Cuts in order: the Limitations paragraph, the inventory sentence on medians, the inline table (move into the figure).
3. **Maturity:** the brief mentioned a "fluence/maturity term". LHA-1.1 has a fluence term only; maturity was tested and rejected (LOO 3.34 → 4.30 ppb). The draft says so.
4. **LHA-1.2** is a pre-registered plan (expert panel 2026-12-19, decision 4.2 and item 10). No LHA-1.2 numbers exist, so none are quoted. If LHA-1.2 is built before 2027-01-05, its fit, inventory and Chang'e checks would need a rewrite of the Results.
5. **Before a reviewer downloads the package:** the README/CHANGELOG still described Chang'e-5 as "2.2 times high" at the time of the panel (decision 4.1, LHA-1.1.1 fix); the code is not public and there is no Zenodo DOI (panel item 3); the 9 Slyuta values were not checked against primary sources. The abstract says "open" and "reproducible" only if those are fixed.
6. **Do not write "first map"** (panel decision 4.3); the draft says "none we could find".
7. The ~40% handling loss is cited to Crawford 2015 [4], as in methodology section 5.
