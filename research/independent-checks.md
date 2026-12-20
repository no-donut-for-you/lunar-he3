# Independent checks of the He-3 map (LHA-1.1, 2026-12-19)

Written by the data pipeline. The model is fitted on nine Apollo and Luna site values (Slyuta et al. 2007). Chang'e-5 and Chang'e-6 are held out and never fitted.

## Measured values used

| Site | Lat, lon | Measured 3He (ppb) | How derived | Source |
|---|---|---|---|---|
| Chang'e-5 | 43.06 N, 51.92 W | 3.74 (2.53 to 4.56) | three bulk soils: 4He 4.49, 7.86, 8.51 x 1e-2 cm3 STP/g; 3He/4He 4.18, 3.91, 3.98 x 1e-4 (Supplementary Data 1) | Li, J., Li, Z., Huang, Z. et al. (2023) "Weak influence of the secondary surface processes on the regolith of Chang'E-5 landing site", Communications Earth and Environment 4, 278, doi:10.1038/s43247-023-00937-9 |
| Chang'e-6 | 41.6 S, 153.98 W | 4.42 (2.69 to 5.99) | regolith aliquots: mean 4He (7.9 +/- 2.4) x 1e-2 cm3 STP/g (4.8 to 10.7); 3He/4He (4.16 +/- 0.15) x 1e-4 | Zhang, X.-H., Su, F., Li, Y.-J. et al. (2026) "Deeper solar wind penetration on the Moon's farside from noble gas records", Nature Geoscience 19, 887-892, doi:10.1038/s41561-026-02042-w |
| Chang'e-5 (second study) | 43.06 N, 51.92 W | 11.2 (about 10.1 to 12.3 from the 4He spread) | scooped soil CE5C0600YJFM00306, nine 0.2 to 1 mg subsamples, total fusion (B1 to B3) and step heating summed (SH1); mean 4He (19.85 +/- 2.1) x 1e-2 cm3 STP/g, 3He/4He (4.20 +/- 0.02) x 1e-4 | Zhang, X., Su, F., Avice, G. et al. (2024) "Presence of non-solar derived krypton and xenon unveiled by Chang'e-5 lunar soils", Earth and Planetary Science Letters 637, 118725, doi:10.1016/j.epsl.2024.118725 |

Conversion: 3He (ppb by mass) = 4He (cm3 STP/g) x 3He/4He x 3.016 / 22414 x 1e9 (1 cm3 STP/g of 3He = 1.3456e5 ppb). All three DOIs resolve (doi.org, Crossref metadata checked 2026-12-19).

## Which Chang'e-5 value is the bulk soil?

Both are bulk soil, total gas, same units (cm3 STP/g) and the same conversion; neither is a size fraction. Li 2023 melted three ~0.1 mg aliquots of scoop CE5C0100YJFM001 in one laser step (size fractions and mineral separates were measured separately and are not used here). Zhang 2024 used 0.2 to 1 mg subsamples of another scoop, CE5C0600YJFM00306, by total fusion and by step heating summed over all steps; its 4He agrees with typical lunar soils (Fegley and Swindle 1993) and it notes its 3He/4He is higher than Li 2023's, which it puts down to larger, more representative aliquots and heterogeneity between allocated samples. The 4He differs by about 2.5x (4.5 to 8.5 vs about 19.9 x 1e-2 cm3 STP/g) while 3He/4He agrees within 5%, so the gap is in how much gas the aliquots hold, not in the ratio. Sub-milligram aliquots of fine soil are easily unrepresentative; nothing in the papers lets us call one of them the bulk value.

Decision: report both as the measured span for Chang'e-5, `measuredLow` 3.74 and `measuredHigh` 11.2 with both DOIs in the manifest. `measured` (used for the residual) stays 3.74. Zhang 2024 is from the same laboratory and method as the Chang'e-6 value (Zhang 2026), which compares Chang'e-6 against it (its ref. 5), so for a near side vs far side comparison Zhang 2024 is the like-for-like Chang'e-5 number.

## Map against held-out sites (LHA-1.1)

| Site | Measured | Map central | Map range | Inside range | Map TiO2 (wt%) |
|---|---|---|---|---|---|
| Chang'e-5 | 3.74 | 8.34 | 4.98 to 13.89 | no | 6.79 |
| Chang'e-5, Zhang 2024 | 11.2 | 8.34 | 4.98 to 13.89 | yes (map 0.74x) | 6.79 |
| Chang'e-6 | 4.42 | 9.90 | 4.59 to 13.24 | no | 6.11 |

Against the Chang'e-5 span 3.74 to 11.2 ppb the map's 8.34 lies inside (`insideMeasuredRange: true`).

## How much of the miss is titanium?

The map run again at each site with the measured soil TiO2 in place of the map's, same fluence and range rule (manifest `counterfactual`). Soil TiO2: Chang'e-5 5.00 wt% (XRF bulk soil, Li, C. et al. 2022, Natl Sci. Rev. 9, nwab188, doi:10.1093/nsr/nwab188, Table 1); Chang'e-6 2.7 wt% (two scooped soils, Li, C. et al. 2024, Natl Sci. Rev. 11, nwae328, doi:10.1093/nsr/nwae328, Table 2; the local basalt is 5.08 wt%, and the paper notes remote sensing gave about 6.2 wt%).

| Site | TiO2 map / soil | Map | With soil TiO2 | Range with soil TiO2 | Measured | Ratio after | Share of miss from TiO2 |
|---|---|---|---|---|---|---|---|
| Chang'e-5 (Li 2023) | 6.79 / 5.00 | 8.34 | 6.28 | 2.93 to 11.33 | 3.74 | 1.68x | 45% |
| Chang'e-6 | 6.11 / 2.7 | 9.90 | 4.78 | 0.93 to 8.13 | 4.42 | 1.08x | 93% |

Against Zhang 2024 (11.2 ppb) the Chang'e-5 counterfactual reads low (0.56x). Finding: at Chang'e-6 almost all of the miss is the remote-sensing TiO2 (far-side soil diluted by non-mare ejecta). At Chang'e-5 TiO2 explains under half against Li 2023, and against Zhang 2024 there is no overestimate to explain.

## Evidence on the far-side fluence term

Zhang 2026 finds Chang'e-6 4He about 2.5x lower than Chang'e-5 (their own lab's Zhang 2024 value) and ilmenite content about 2.8x lower, with 3He/4He the same, and reads this as He concentration tracking ilmenite, not exposure. Measured, same laboratory: Chang'e-6 / Chang'e-5 = 4.42 / 11.2 = 0.39. Model A gives the far-side site 1.31x the fluence of Chang'e-5 (Fn 0.748 vs 0.571), so even with the measured soil TiO2 it predicts 4.78 / 6.28 = 0.76; titanium alone (A at equal fluence, or B) predicts 0.58 to 0.59. The fluence term moves the ratio away from the measurement. This is one pair of sites, and Zhang 2026 itself reports deeper solar wind implantation on the far side, but it is evidence against the far-side fluence term in A (and for B, which has none). Not acted on in LHA-1.1.

## Does soil maturity help?

Kaguya MI OMAT, sampled like TiO2 (3 x 3 cells at 0.0625 deg), tested as a second predictor. LOO = leave-one-out RMSE on the nine fit sites (ppb); CE-5 and CE-6 = map minus measured (ppb).

| Model | LOO | In-sample RMSE | CE-5 residual | CE-6 residual |
|---|---|---|---|---|
| A, LHA-1.1 (adopted) | 3.34 | 2.37 | +4.59 | +5.47 |
| A + c OMAT | 4.30 | 2.09 | +2.91 | +4.95 |
| A x clamp(0.15 / OMAT, 0.5, 1) | 3.30 | 2.33 | +3.89 | +5.58 |
| B, LHA-1.1 | 2.76 | 1.94 | +6.80 | +5.15 |
| B + c OMAT | 3.99 | 1.74 | +5.19 | +4.73 |
| B x clamp(0.15 / OMAT, 0.5, 1) | 2.74 | 1.92 | +5.90 | +5.24 |

Finding: the linear OMAT term overfits (LOO worse by about 1 ppb). The heuristic factor changes LOO by 0.04 ppb and moves the two Chang'e sites in opposite directions. Not adopted; LHA-1.1 stays. The 2.2x overestimate at both young basalt sites more likely comes from the TiO2 input (WAC 6.8 and 6.1 wt%; the soils measure 5.0 and 2.7 wt%, see above) or from lower He retention in young, glass-rich soils, which the nine-site fit cannot see.
