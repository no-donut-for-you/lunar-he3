# Per-sample calibration dataset (LHA-1.3 step 1)

Built 2026-12-20. Code: `pipeline/calibration_samples.py` (dataset) and `pipeline/calibration_analysis.py` (analyses). Rules and analyses were pre-registered in `decisions/log.md` ("LHA-1.3 step 1", 2026-12-20) before any per-sample value was compiled. Findings: `research/lha-1.3-plan.md`.

```bash
pipeline/.venv/bin/python -m pipeline.calibration_samples hls <pdftotext -layout of LunarSoils.pdf>   # sources/hls_soils.csv
pipeline/.venv/bin/python -m pipeline.calibration_samples stations    # stations.csv
pipeline/.venv/bin/python -m pipeline.calibration_samples samples     # samples.csv
pipeline/.venv/bin/python -m pipeline.calibration_analysis            # analysis.json
```

## Files

| File | What it is |
|---|---|
| `samples.csv` | One row per published helium analysis: 685 rows, 106 samples or core sections, 32 papers. Bulk, size fractions, core sections, duplicates and mineral separates are separate rows. |
| `stations.csv` | 62 sampling stations: coordinates, their source and uncertainty, mean Handbook soil TiO2 at the station. Chang'e-5 and Chang'e-6 are `held_out = yes`. |
| `analysis.json` | Output of the pre-registered analyses (a), (b), (d) and their sensitivity runs. |
| `sources/he_*.csv` | Helium values transcribed as printed (value and unit exactly as in the paper, with page and table). |
| `sources/corrections.csv` | The only changes made to transcribed values, each with its reason. |
| `sources/hls_soils.csv` | 169 soil sheets from the Handbook of Lunar Soils (Morris et al. 1983, JSC 19069, https://www.lpi.usra.edu/lunar/samples/LunarSoils.pdf): TiO2, FeO, Is/FeO, mean grain size Mz, location comment, station. |
| `sources/chem_extra.csv` | Chemistry for Luna 24, Chang'e-5 and Chang'e-6 samples (sources per row). |
| `sources/luna_change_chem_transcribed.csv` | Full chemistry transcription for Luna and Chang'e (reference). |
| `sources/station_positions.csv` | Hand-entered station coordinates with sources. |

## samples.csv columns

| Column | Meaning |
|---|---|
| `row_id` | running number |
| `sample_id`, `split` | sample number and split as printed (Apollo fines numbers, e.g. 15251, or Chang'e scoop ids) |
| `soil_id` | Handbook soil number the sample maps to (15251 -> 15250); empty if there is no Handbook sheet (cores, Luna, Chang'e) |
| `mission`, `station`, `lat`, `lon` | landing site, station key (see stations.csv) and its coordinates |
| `material` | soil, trench, core, ilmenite, other, agglutinate, regolith breccia, secondary (quoted from another lab, not used) |
| `fraction`, `is_bulk` | size fraction as printed; `is_bulk = yes` for unsieved, < 1 mm, "fines" given as bulk, or bulk < 250 um (Luna 24) |
| `depth_cm` | depth or interval as printed (for some cores the interval in the core tube; see `notes`) |
| `he4_ccstp_g`, `he3_ccstp_g` | 4He and 3He in cm3 STP/g, converted from the printed unit |
| `he4_he3` | 4He/3He of the row |
| `he3_ppb` | 3He in ppb by mass = 3He (cm3 STP/g) x 1.3456e5 |
| `he3_derivation` | `printed_3He`: 3He printed; `derived_ratio`: from printed 4He and printed ratio of the same analysis; `ratio_imputed (...)`: 4He only, ratio = median of the mission's bulk analyses (derived) |
| `tio2_wt`, `feo_wt`, `is_feo`, `maturity`, `mz_um` | bulk chemistry and maturity of the soil (Handbook sheet first, else chem_extra) |
| `chem_source` | where the chemistry came from; `proxy` marks chemistry taken from another sample (site value or nearest depth): derived |
| `paper`, `bibcode_or_doi`, `url_opened`, `page_table` | the helium source, the URL that was opened, page and table |
| `he_source_file`, `notes` | transcription file; notes from the transcriber and any correction applied |

## Inclusion rules

- Every bulk, size-fraction or core-section helium analysis of returned soil found in the papers listed in `samples.csv` (Apollo 11 to 17, Luna 24, Chang'e-5, Chang'e-6). Mineral separates and breccias in the same tables are kept and flagged, never used.
- Values are as printed. The only changes are in `sources/corrections.csv`: two misprinted unit exponents (Bogard and Hirsch 1978, p.1984), the Chang'e-6 per-gram reading and the conversion of one absolute amount to a concentration (Zhang et al. 2026, SH1), and one unitless secondary sub-table set aside.
- The analyses use bulk rows of soil, trench and core only; a sample value is the mean of its bulk analyses; core sections are separate samples. Chemistry marked `proxy` is not used for the TiO2 and maturity fits (pre-registered "sample TiO2"), only in a sensitivity run.

## Coverage and gaps

- Bulk samples with He-3: 104 (Apollo 11: 3, 12: 3, 14: 1, 15: 20 incl. 16 drill-core sections, 16: 29 surface and trench plus 114 drill-core sections, 17: 37 incl. 11 drive-tube sections, Luna 24: 5 core levels, Chang'e-5: 2 scoops, Chang'e-6: 1 scoop). With sample TiO2 and Is/FeO (not proxy): 62.
- **Luna 20 has a bulk analysis:** Eugster et al. 1975 (Proc. Lunar Sci. Conf. 6, 1989-2007, Table 1; https://articles.adsabs.harvard.edu/pdf/1975LPSC....6.1989E), L2010 bulk < 400 um, 5.99 mg, 4He 4.56e-2 cm3 STP/g, 4He/3He 2630, i.e. **2.33 ppb** (one aliquot, from 19 to 23 cm). An earlier version of this file said no per-sample helium existed for Luna 20; that was wrong (research/lha-1.3-review.md). Slyuta et al. 2007's 3.1 ppb is close to the mean of this bulk and the grain-size fractions. The value enters with LHA-1.3 amendment R1 (decisions/log.md). **Luna 16:** no per-sample helium found (its noble gas papers are in Elsevier journals the tools could not open); Slyuta's site value is used there.
- Apollo 14 has one sample (14163) and Apollo 12 three: the main Proc. LSC 3 papers (Bogard and Nyquist 1972, Kirsten et al. 1972, Heymann et al. 1972, Eberhardt et al. 1972) are not served by ADS. Apollo 12 and 14 cores and trenches have no data here.
- Not yet transcribed (candidates for completeness): Eugster et al. 1981 (74001/2), Bogard et al. 1973 (EPSL, Apollo 15/16 drill cores), Jordan et al. 1974, Frick et al. 1975, Bernatowicz et al., Kiko, Megrue 1973, Hintenberger et al. 1975.
- TiO2 missing for 10087, 65510, 70051, 75120 and all drill-core sections (Handbook has no core sheets).

## Known biases

- **Grain size.** Helium sits on grain surfaces: in 12 soils with both, the finest fraction (< 20 um) holds 1.1 to 2.9 times the bulk value. Bulk values depend on how much fine material an aliquot holds; sub-milligram aliquots (Chang'e) scatter most (Chang'e-5: 3.7 vs 11.2 ppb in two labs).
- **Handling loss.** Size-fraction sums fall 22 to 31% below bulk for 10084 (Cameron 1992); samples may have lost helium before analysis. All values would then be low, the same way for every site.
- **Core vs surface.** Drill and drive cores sample older, reworked layers: Apollo 16 drill-core sections average 2.3 ppb, its 29 surface and trench soils 1.8 (0.4 to 2.7). The Apollo 17 drive tube 74001/2 is pyroclastic orange and black glass with 0.02 to 0.9 ppb, far below any soil of its TiO2; it pulls the Apollo 17 site mean down (4.4 ppb with it, 6.4 station-weighted).
- **Site means are sample-weighted.** Apollo 16 has 143 samples (114 of them drill-core sections), Apollo 14 one. Site truth is the plain mean of samples, as pre-registered; a station-weighted mean is reported as exploratory.
- **Station positions.** Apollo 17 stations are from Haase et al. 2019 (to about 50 m); Apollo 15 and 16 stations are placed on named features and carry 0.5 to 1.5 km uncertainty; LRV stops 1 to 1.5 km.
- **Handbook OCR.** Handbook values were read from OCR text; 5 sheets were checked by eye against the Lunar Sample Compendium (10084, 70181, 72501, 76501, 64501). Rare digit errors may remain.
- **Ratio imputed.** 14 rows have 4He only; their 3He uses the mission median ratio (flagged). Excluding them changes no result (sensitivity `noImputed`).
