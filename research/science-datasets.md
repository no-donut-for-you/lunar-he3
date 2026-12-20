# Lunar He-3 Atlas: science basis and datasets

Research date: 2026-12-19. Scope: what a developer needs to compute a defensible global He-3 abundance map of the Moon from public data, plus the supporting layers. No app code.

Status flags used below:
- **[V]** verified in this pass (URL resolved with `curl -I`, or I read the number in the source myself)
- **[S]** secondary source (number quoted by another paper or review, original not read)
- **[U]** unverified (from memory or background knowledge; check before you publish it)

---

## 0. TL;DR for the developer

1. **No downloadable published He-3 raster exists.** I searched GitHub, Zenodo, Figshare, USGS and PDS and found none. Fa & Jin (2007, 2010) and Johnson et al. (1999) only publish figures. We have to compute the map ourselves.
2. **Model chosen (LHA-1): an Fa & Jin-type model recalibrated on open sample data.** He-3 is a linear function of TiO2, scaled by a solar-wind fluence factor that depends on latitude and longitude (magnetotail shielding). Section 1.4 writes it out step by step. Every coefficient is either published or fitted here from published site values. I could not read the original Fa & Jin coefficients (paywall plus CAPTCHA), so I did not copy them.
3. **Core inputs, all small:**
   - LROC WAC TiO2 (Sato 2017): 8 tiles of about 146 MB each.
   - Kaguya MI FeO and OMAT at 4 ppd: 2.3 MB each.
   - Lunar Prospector GRS Ti, Fe, Th, K and H: 0.5 MB each.
   - LOLA LDEM 4 or 16 ppd: 4 MB or 66 MB.
   - LROC WAC basemap at 4 to 64 ppd: 4 MB to 1.06 GB.
   - Diviner Tbol: 8 MB xyz.
   - LOLA PSR maps: 51 to 82 MB.
   - USGS Unified Geologic Map: 224 MB.
4. **Uncertainty is large.** Mare surface values are good to about ±30 to 50% (1σ). Highlands and poles are only good to a factor of 2 or worse. The published global totals differ by about 4×: 6.5×10^8 kg against 2.47×10^9 kg.

---

## 1. Published He-3 estimation models

### 1.1 Physical basis (common to all models)

- **Source.** He-3 is implanted by the solar wind into grain rims, only tens of nm deep. Solar wind He/H is about 0.04 by number, and 3He/4He in the solar wind is about 4.6×10^-4. That makes 3He about 0.002% of solar-wind nuclei ([Olson 2021, NASA NTRS](https://ntrs.nasa.gov/api/citations/20210022801/downloads/AIAA%20ASCEND%202021%20Paper_211018.pdf) [V]; Crawford 2015 [V]).
- **Retention.** Ilmenite (FeTiO3) retains He much better than other phases. The commonly quoted figure is 10 to 100× more than pyroxene, olivine or plagioclase ([Ding et al. 2023](https://doi.org/10.1109/JSTARS.2023.3253499) [V]). The order of retention is ilmenite > olivine/pyroxene > plagioclase ([Li et al. 2023, Chang'e-5](https://doi.org/10.1038/s43247-023-00937-9) [V], citing Signer et al.). This is why TiO2 is the main predictor.
- **Maturity.** Longer surface exposure means more implanted gas, and the gas sits mostly in fine grains. In Apollo 11 soil 10084, about 88% of the He is in grains under 100 µm (Olson 2021 [V]). About 80% of trapped He is in grains under 50 µm, which make up about 50% of the soil mass, and about 90% is in grains under 100 µm ([Slyuta et al. 2007, LPSC 2175](https://www.lpi.usra.edu/meetings/lpsc2007/pdf/2175.pdf) [V]).
- **Grain-size dependence (Apollo 17, ppb He-3).** Light mantle soil 72501 (1.59 wt% TiO2) runs from 5.6 ppb at <20 µm to 0.3 ppb at 120 to 200 µm. Dark mantle soil 76501 (3.18 wt% TiO2) runs from 8.8 ppb at <20 µm to 1.0 ppb at 250 to 1000 µm. Orange glass 74220 (8.62 wt% TiO2) has 1.1 ppb at <20 µm: high Ti, but glassy, so it retains poorly ([Shukla et al. 2020, Table 5](https://doi.org/10.3390/rs12203350) [V]).
- **Depth.** Impact gardening mixes the regolith, so concentrations are roughly constant in the upper 2 to 3 m of Apollo drill cores (Fegley & Swindle 1993, in *Resources of Near-Earth Space*, Univ. Arizona Press [S] via [Crawford 2015](https://doi.org/10.1177/0309133314567585) [V]). An alternative is an exponential profile C(z) = C0·exp(−0.347 z), with z in m (Swindle et al. 1990, quoted in Shukla 2020 [V]).
- **Temperature.** Weakly bound inter-granular He depends on temperature and is lost when samples are disturbed. Theoretical high-latitude values reach about 44 ppb (Slyuta 2007 [V]; speculative). Schmitt argues Apollo values are low by up to 40% because of handling losses ([Schmitt, LEAG white paper](https://www.lpi.usra.edu/decadal/leag/DecadalHelium3.pdf) [V]; Crawford 2015 [V]).

### 1.2 Model inventory

| Model | Formula / approach | Inputs | Validation | Typical values / totals |
|---|---|---|---|---|
| **Wittenberg, Santarius & Kulcinski 1986**, Fusion Technol. 10:167, [doi:10.13182/FST86-A24972](https://doi.org/10.13182/FST86-A24972) [U-DOI] | Scale-up from Apollo/Luna sample averages; first He-3 fusion resource case | Sample means, regolith volume | Apollo/Luna | About 10^9 kg (1 million t) total; "at least a million tonnes in the first 3 m" (Olson 2021 [V]) |
| **Cameron 1987/1988/1992** (Wisconsin WCSAR reports) [S] | Ti-based site selection, He vs TiO2 correlation | Earth-based TiO2 maps | Apollo 11/17 | Mare Tranquillitatis, 84,000 km² of high-grade regolith: at least 5,000 t recoverable He-3 (Cameron 1990 via Schmitt [V]) |
| **Fegley & Swindle 1993** (Resources of Near-Earth Space) [S] | Compilation of sample volatiles | Sample data | n/a | Average 3He 4.2 ± 3.4 ppb, 4He 14.0 ± 11.3 ppm; 0.007 g He-3 per m³ at 1660 kg/m³ (Crawford 2015, Table 1 [V]) |
| **Taylor 1994**, Eng. Constr. Oper. Space IV, 678–686 [S] | Model assumptions and abundances; grain-size and ilmenite control | Sample data | Apollo | Cited by Slyuta 2007 for the trapping mechanism |
| **Johnson, Swindle & Lucey 1999**, GRL 26(3):385–388, [doi:10.1029/1998GL900305](https://doi.org/10.1029/1998GL900305) [V] | He-3 = f(maturity, TiO2, fluence); combines Clementine OMAT and TiO2 with a fluence model including magnetotail shielding | Clementine TiO2, OMAT; fluence(lat, lon) | "Good correlation" with landing sites (abstract [V]) | Highest values in **farside maria** (more fluence) and nearside high-Ti mare (abstract [V]) |
| **Shkuratov et al. 1999**, Sol. Syst. Res. 33:409 [U]; **Shkuratov & Bondarenko 2001**, Icarus 149:329 [S] | Optical (Clementine) plus radar regolith thickness, nearside | TiO2, maturity, 70 cm radar | Apollo | Nearside 1.034×10^6 t (Slyuta 2007 [V], citing S&B 2001) |
| **Fa & Jin 2007**, Icarus 190:15–23, [doi:10.1016/j.icarus.2007.03.014](https://doi.org/10.1016/j.icarus.2007.03.014) [V-meta] | **Linear relation between He-3 and normalized solar-wind flux, OMAT and TiO2**, fitted to Apollo samples (25 samples per Shukla 2020 [V]). Flux = F0·cos(lat) times a piecewise magnetotail term (Section 1.4, eq. F) | Clementine UVVIS TiO2 and OMAT; F(lat, lon) | Apollo; standard error 0.56 ppb on 25 samples as re-evaluated by Shukla 2020 App. A [V] | Global **6.50×10^8 kg** (nearside 3.72×10^8, farside 2.78×10^8) [S, quoted in search abstract]; >20 ppb in Mare Tranquillitatis and Oceanus Procellarum (about 2×10^6 km²); 2×10^8 kg in those two at 3 m (Crawford 2015 [V]). Original coefficients **not retrieved** (paywalled) |
| **Slyuta, Abdrakhimov & Galimov 2007**, LPSC XXXVIII #2175, [pdf](https://www.lpi.usra.edu/meetings/lpsc2007/pdf/2175.pdf) [V] | Reserve categories: representative site He-3 × area (from Clementine TiO2 class) × regolith thickness × density | TiO2 classes, regolith thickness, density 1900–2000 kg/m³ | Site table (Section 2) | Cat I (TiO2 5–10%): 15.1 ppb, 487,114 km², 4.4 m, 61,491 t. Cat II (3–5%): 8 ppb, 1,518,587 km², 4.8 m, 110,796 t. Cat III (1–3%): 5.7 ppb, 1,586,312 km², 8.1 m, 146,480 t. Cat IV (0–1%): 3.1 ppb, 34,340,315 km², 10.1 m, 2,150,391 t. **Total 2.469×10^6 t** (87% in highlands because of thick regolith) [V] |
| **Fa & Jin 2010**, Chin. Sci. Bull. 55:4005–4009, [doi:10.1007/s11434-010-4198-9](https://doi.org/10.1007/s11434-010-4198-9) [V-meta] | 2007 surface model × regolith thickness inverted from Chang'e-1 microwave radiometer (3, 7.8, 19.35, 37 GHz) | CE-1 MRM Tb; 30–50 km footprint | Same | **6.6×10^8 kg** (nearside 3.7×10^8, farside 2.9×10^8) [S] |
| **Wang et al. 2010**, Sci. China Earth Sci. 53:1365, [doi:10.1007/s11430-010-4022-z](https://doi.org/10.1007/s11430-010-4022-z); **Li et al. 2010**, Sci. China 53:1103, [doi:10.1007/s11430-010-3071-7](https://doi.org/10.1007/s11430-010-3071-7) [V-meta] | CE-1 microwave: dielectric constant, regolith thickness and He-3 | CE-1 MRM | n/a | Not read |
| **Cocks et al. 2010**, Icarus 206:778–779, [doi:10.1016/j.icarus.2009.12.032](https://doi.org/10.1016/j.icarus.2009.12.032) [V-meta] | Polar PSR He-3 retention argument | Temperature | none | Basis of the "polar enhancement" claim (Section 4) |
| **Shukla, Tolpekin, Kumar & Stein 2020**, Remote Sens. 12:3350, [doi:10.3390/rs12203350](https://doi.org/10.3390/rs12203350) (open access) [V] | He-3 ∝ F·T·C/(I·A): fluence (topography-corrected) × TiO2 × M3 continuum slope / (integrated band-depth ratio × 1578 nm albedo); TiO2 from log10(TiO2) = 0.06·FeO − 0.54 | M3, Mini-RF, GLDEM100, FeO | 61 Apollo/Luna samples; site-averaged r = 0.93; standard error 1.19 ppb; on Fa & Jin's 25 samples SE 0.50 vs 0.52/0.56 | Aristarchus pyroclastics >7.3 ppb; ejecta about 1.45 ppb; Luna sites receive about 37% more flux than the Apollo mean |
| **Ding et al. 2023**, IEEE JSTARS 16:2764–2776, [doi:10.1109/JSTARS.2023.3253499](https://doi.org/10.1109/JSTARS.2023.3253499) (open access) [V] | **He-3 (ppb) = 1.072·TiO2(wt%) + 1.379, R² = 0.81**, Apollo 12/14/15/16/17 soils. Reservoir = ∫ρC over the GPR-derived thickness | Yutu APXS/VNIS TiO2 4.6–5.2 (mean 5.0) wt%; GPR thickness | Apollo | Chang'e-3 route (445 m²): 37–51 g; **0.083–0.114 g/m²**, rising to 0.138–0.190 g/m² with the +40% Schmitt correction. Apollo average 3.59 ppb. Chang'e-3 OMAT about 0.147 (immature) |
| **He3-Seeker (Li et al. 2026)**, [arXiv:2606.28746](https://arxiv.org/abs/2606.28746) [V] | Uses the Fa & Jin form He = f(TiO2, OMAT, F) on Kaguya MI FeO/OMAT (USGS) with TiO2 derived from FeO; robotic sampling simulation | Kaguya MI | none | Confirms Kaguya MI + Fa & Jin as the current open-data practice |
| **Olson 2021**, NASA KSC, AIAA ASCEND, [NTRS 20210022801](https://ntrs.nasa.gov/citations/20210022801) [V] | Mining/extraction review (Mark I–III, HEAT experiments) | — | — | Section 4 numbers |

### 1.3 Which model to implement

The **Fa & Jin structure** (TiO2 × fluence, with an optional maturity term) is the best documented and the most reused: Johnson 1999, Fa & Jin 2007 and 2010, Shukla 2020 and He3-Seeker 2026 all use it. Its fluence model is fully reconstructible: Shukla 2020 gives it as eq. 4, and I re-derived it below. The **coefficients** of the original fit are behind a paywall, so LHA-1 refits them on open site data. That makes every number traceable. Ding 2023 is kept as a published, independent cross-check.

### 1.4 LHA-1, step by step

**Constants**

| Symbol | Value | Source |
|---|---|---|
| R_moon | 1737.4 km | IAU Moon 2000 (all USGS/PDS products) |
| f (magnetotail shielded fraction of orbit) | 0.20 default; sensitivity 0.14 to 0.27 | Shukla 2020 eq. 4 range; 4 to 8 days per 29.53-day month [V] |
| F̄_Apollo (mean normalized flux at the 6 Apollo sites, f = 0.20) | 0.437 | computed here |
| Calibration A (with flux) | C0 = (1.287 + 1.655·T)·Fn/0.437; R² = 0.91, RMSE 1.13 ppb (n = 9, in-sample) | fitted here on Slyuta 2007 site values, approximate site TiO2 |
| Calibration B (TiO2 only) | C0 = 1.741 + 1.735·T; R² = 0.95, RMSE 0.84 ppb | same |
| Calibration C (published) | C0 = 1.072·T + 1.379; R² = 0.81 | Ding 2023 [V]; against the Slyuta values RMSE is 2.65 ppb (systematically low) |
| Bulk density profile | ρ(z) = 1.92·(z + 12.2)/(z + 18) g/cm³, z in cm | Carrier et al. 1991, Lunar Sourcebook [U: standard formula, check edition] |
| Column mass, 0–3 m | ∫ρ dz = 1.92·[D − 5.8·ln((D + 18)/18)], D = 300 cm, gives 544 g/cm² = **5,440 kg/m²** (mean 1.81 t/m³) | computed |
| Alternative density | 1660 kg/m³ (Crawford 2015, after Carrier 1991); 1900–2000 kg/m³ (Slyuta 2007) | [V] |
| Regolith thickness | mare 4–5 m; highlands about 10 m (Slyuta 2007 site table [V]); mining depth cap 3 m | |
| Recovery | 0.67 (Mark III: 66 kg/yr from 4.96 Mt/yr at 20 ppb); 0.80 (Crawford 2015 upper estimate) | [V] |

**Step 1: TiO2 composite T(lat, lon) in wt%, on a 4 ppd or 16 ppd equirectangular grid**
1. Primary, 70°S to 70°N: LROC WAC TiO2 (Sato et al. 2017, 400 m/px). Values under 2 wt% are set to 1 wt% (detection limit). Distrust values above 15% and high-latitude anomalies (LROC README [V]). Average down to the grid.
2. Fill, 50°S to 50°N, mare only: Kaguya MI FeO → TiO2 using log10(TiO2) = 0.06·FeO − 0.54. This regression is for nearside mare (Shukla 2020 eq. 9 [V]). Apply only where FeO > about 14 wt%. Check: FeO 18 gives 3.5 wt%, FeO 20 gives 4.6 wt%.
3. Global fallback, including the poles: Lunar Prospector GRS titanium (2° = 60 km, or 5°). Check the label for units, Ti wt% or TiO2 wt%. If the unit is Ti, convert with TiO2 = 1.668·Ti.
4. Floor at 0.3 wt%, and record per-pixel provenance (WAC, MI or LP) in a source band.

**Step 2: normalized solar-wind fluence Fn(lat, lon) on [0, 1]**

Let λ be latitude and p = |φ| be the longitude distance from the sub-Earth meridian, with φ wrapped to (−180°, 180°] and in radians. Derivation: integrate cos(incidence) over one lunation and remove the subsolar longitudes within ±fπ of full Moon. The result matches Shukla 2020 eq. 4, attributed to Fa & Jin 2007:

```
g(p) = 2 + sin(p − fπ) − sin(p + fπ)    if p ≤ π(0.5 − f)
g(p) = 1 + sin(p − fπ)                  if π(0.5 − f) < p ≤ π(0.5 + f)
g(p) = 2                                if p > π(0.5 + f)
Fn   = cos(λ) · g(p) / 2                (eq. F)
```

Values at f = 0.20: nearside centre 0.412, farside equator 1.000. A11 0.461, A12 0.460, A14 0.438, A15 0.371, A16 0.428, A17 0.465, L16 0.674, L20 0.675, L24 0.703. The Luna/Apollo ratio is about 1.5, against about 1.37 in Shukla 2020. At f = 0.14 the nearside centre is 0.574; at f = 0.27 it is 0.250.
Optional topographic term: multiply by cos(θ_local) from LOLA slope and aspect (Shukla eqs. 1–2). This matters only below about 1 km resolution.

**Step 3: surface concentration C0 (ppb by mass)**
```
C0 = (1.287 + 1.655·T) · Fn / 0.437                 (Calibration A, default)
```
Also store layers for B (1.741 + 1.735·T) and C (Ding: 1.072·T + 1.379). Display the A–B–C spread as model uncertainty.
Flag any value above 18 ppb as an extrapolation: the maximum single measurement is 17.9 ppb (Apollo 11, 10084) and the maximum site mean is 15.1 ppb. Do not clip.
Expected ranges with A: high-Ti nearside mare (T 6–9) gives 9–15 ppb. Low-Ti mare (T 1–3) gives 3–7 ppb. Nearside highlands (T about 0.5) give about 2 ppb. Farside highlands give about 4–5 ppb (Fn about 1). Farside maria and the South Pole-Aitken basin (T about 1–2) give 6–10 ppb. Polar latitudes above 80° drop below 1 ppb because Fn ∝ cos λ. See Section 4 for the caveat.

**Step 4: maturity (optional, off by default)**
Fa & Jin and Johnson include OMAT. Lower OMAT means more mature, which means more He. The coefficient is not published in any source I could read. If you enable it, use a clearly labeled heuristic: M = clamp(0.15/OMAT, 0.5, 1.0) applied to C0, using Kaguya MI OMAT (50°S to 50°N). Fresh crater ejecta drop toward 0.5×. **Do not call it Fa & Jin.** The Chang'e-3 site, with OMAT 0.147, is a useful test point.

**Step 5: column inventory (g/m²)**
```
I = C0 [ppb] × 1e-9 × M_col
M_col = 5,440 kg/m² for 3 m (Carrier profile)
I ≈ C0 × 5.44 mg/m²
```
At 20 ppb this gives 0.109 g/m², consistent with Ding 2023 (0.083–0.114 g/m²) and with Crawford 2015 (2×10^8 kg over 2×10^6 km² at 3 m and 1660 kg/m³, that is 0.10 g/m²).
For a full-depth inventory, replace 3 m with the regolith thickness h (mare 4.5 m, highlands 10 m, mapped by unit from the USGS geologic map). Alternative: the exponential profile, I = ρ·C0·(1 − e^(−0.347h))/0.347.

**Step 6: recoverable inventory**
I_rec = I × 0.67 by default. 0.67 is the Mark III effective recovery, which already includes the fines-only processing (<100 µm, about 50% of the mass, about 90% of the He) and release at 700 °C. Upper case 0.80.

**Step 7: uncertainty layer (1σ, multiplicative)**
- Combine in quadrature:
  - Fit: about 1 ppb absolute, or ±20% relative at 5 ppb.
  - TiO2 map: ±1 wt% gives ±1.7 ppb.
  - Fluence f range: ±25% on the nearside, ±0% at farside p > 126°.
  - Handling-loss bias: +0 to +40%.
- Report **mare ±35–50% and highlands ±60–100%**. Above 70° latitude, report the result as "not constrained".

**Validation targets:** the Section 2 table, plus the Chang'e-3 point (5.0 wt% TiO2 gives 9.6 ppb with A, 6.7 ppb with C).

---

## 2. Sample He-3 measurements (validation table)

Site coordinates use the LRO-era landing coordinates [U, check against `Apollo_Luna_ChangE_Sites.zip` in Section 3]. "TiO2 (approx)" is the typical bulk-soil value from the Lunar Sourcebook range [U]. Replace it with site-specific values from Blewett et al. 1997 (JGR 102:16319) before final fitting.

| Site | Lat, Lon (°) | Terrain | He-3 (ppb), Slyuta 2007 "most representative" [V] | Other measurements | TiO2 (approx, wt%) | Regolith thickness (m), Slyuta 2007 |
|---|---|---|---|---|---|---|
| Apollo 11 | 0.674 N, 23.473 E | high-Ti mare (Tranquillitatis) | **15.1** | 10084: 11 analyses, mean **11.8**, range **9.22–17.9** (Hintenberger et al. 1970 via Olson 2021 [V]); in-situ estimate 20 (Schmitt [V]) | 7.5 | 4.4–4.7 |
| Apollo 12 | 3.012 S, 23.422 W | low/mid-Ti mare (Procellarum) | **7.1** | about 12 [S, fragmentary] | 2.7 | 3.7–5.3 |
| Apollo 14 | 3.645 S, 17.471 W | Fra Mauro (KREEP, "mare region" per Slyuta) | **5.7** | — | 1.7 | 8.1–8.5 |
| Apollo 15 | 26.132 N, 3.634 E | mare/Apennine front | **4.4** | — | 1.5 | 4.4–6.0 |
| Apollo 16 | 8.973 S, 15.500 E | highlands | **1.4** | — | 0.6 | 10.1–12.2 |
| Apollo 17 | 20.191 N, 30.772 E | high-Ti mare and highland mix (Taurus-Littrow) | **8.0** | 76501 <20 µm 8.8; 72501 <20 µm 5.6; 74220 orange glass <20 µm 1.1 (Shukla 2020 T5 [V]) | 4.5 (mare soils 7–10) | 6–12 |
| Luna 16 | 0.513 S, 56.364 E | mare (Fecunditatis) | **7.9** | — | 3.3 | 1–5 |
| Luna 20 | 3.787 N, 56.625 E | highlands (Apollonius) | **3.1** | — | 0.5 | 0.4–11.6 |
| Luna 24 | 12.714 N, 62.213 E | VLT mare (Crisium); 218 cm drill-core weighted mean | **3.4** | — | 1.0 | 2.0–3.9 |
| Chang'e-5 | 43.058 N, 51.916 W | young (about 2.0 Ga) mid-Ti mare (Rümker region) | Bulk He-3 concentration is in Supplementary Data 1 only (not extracted) | Bulk (3He/4He) **(4.02 ± 0.11)×10^-4** (range 3.91–4.18×10^-4); high 4He/36Ar and less-fractionated trapped He than Apollo, meaning weaker secondary processes; ilmenite has the highest He retention (Li et al. 2023, [doi:10.1038/s43247-023-00937-9](https://doi.org/10.1038/s43247-023-00937-9) [V]) | about 5 (CE-5 soil) [U] | — |
| Chang'e-3 (not a sample) | 44.121 N, 19.512 W | Imbrium mare | 0.083–0.114 g/m² (model plus GPR) | TiO2 5.0 wt% (APXS/VNIS), OMAT 0.147 (Ding 2023 [V]) | 5.0 | GPR route |

Global sample averages:
- 3He: **4.2 ± 3.4 ppb**; 4He: 14.0 ± 11.3 ppm; H: 46 ± 16 ppm (Fegley & Swindle 1993 via Crawford 2015 [V]).
- Apollo average 3.59 ppb (Ding 2023 [V]).
- Maximum measured about 10 ppb per Crawford, or 17.9 ppb for a single 10084 analysis.

Conversion: He-3 (ppb by mass) = 4He (ppm) × (3He/4He number ratio) × (3.016/4.0026) × 1000. Check: 14.0 ppm × 4.0×10^-4 × 0.7535 × 1000 = 4.2 ppb ✓.

---

## 3. Public datasets (verified with `curl -I` on 2026-12-19 unless marked)

Projection key:
- EC = equirectangular / simple cylindrical, Moon 2000 sphere R = 1737.4 km, unless noted.
- PS = polar stereographic.
- ppd = pixels per degree (4 ppd ≈ 7.6 km/px, 16 ppd ≈ 1.9 km, 64 ppd ≈ 474 m, 128 ppd ≈ 237 m at the equator).

Two hosts redirect:
- `planetarymaps.usgs.gov/mosaic/...` redirects to `asc-pds-services.s3.us-west-2.amazonaws.com/mosaic/...`. The bucket can be listed with the S3 ListObjectsV2 API (`?list-type=2&prefix=...`).
- `pds.lroc.im-ldi.com/...` (formerly lroc.asu.edu) redirects to `pds.mcp.nasa.gov/data/store/img/lunar_reconnaissance_orbiter/pds4/lroc/...`.

### 3.1 TiO2, FeO, maturity (He-3 inputs)

| Layer | URL | Format / projection | Resolution / extent | Size | Notes |
|---|---|---|---|---|---|
| **LROC WAC TiO2** (Sato et al. 2017, Icarus 296:216, [doi:10.1016/j.icarus.2017.06.013](https://doi.org/10.1016/j.icarus.2017.06.013)) | Index: https://wms.lroc.asu.edu/lroc/view_rdr/WAC_TIO2 → data.lroc.im-ldi.com. Tile example: https://pds.lroc.im-ldi.com/data/LRO-L-LROC-5-RDR-V1.0/LROLRC_2001/DATA/SDP/WAC_TIO2/WAC_TIO2_E350N0450.IMG. Tiles: `WAC_TIO2_E350{N,S}{0450,1350,2250,3150}.IMG`; raw variant `WAC_TIO2_RATIO_*`; README `.../WAC_TIO2/WAC_TIO2_README.TXT`; browse `.../EXTRAS/BROWSE/WAC_TIO2/*.TIF` | PDS IMG, EC | 400 m/px, 70°S–70°N, 8 tiles of 70°×90° | **145.6 MB per tile** (about 1.16 GB total) [V] | Under 2 wt% set to 1; above 15% untrustworthy. **Primary TiO2.** |
| **Kaguya MI FeO + OMAT + minerals, 4 ppd** (Lemelin et al. 2016, LPSC 47 #2994) | https://planetarymaps.usgs.gov/mosaic/Lunar_MI_mineral_maps/4ppd/Lunar_Kaguya_MIMap_MineralDeconv_FeOWeightPercent_50N50S.tif ; https://planetarymaps.usgs.gov/mosaic/Lunar_MI_mineral_maps/4ppd/Lunar_Kaguya_MIMap_MineralDeconv_OpticalMaturityIndex_50N50S.tif ; index https://asc-pds-services.s3.us-west-2.amazonaws.com/mosaic/Lunar_MI_mineral_maps/index.html | GeoTIFF Float32, EC (GCS_Moon_2000) | 1440×400 px, 0.25°, 50°N–50°S | **2.3 MB each** [V] | Also OPX, CPX, olivine, plagioclase, SMFe. The tag lists 9 band names but the files are 2.3 MB (one Float32 band), so check the band count. |
| Kaguya MI mineral maps, full res | same folder without `/4ppd/`, e.g. `.../Lunar_MI_mineral_maps/Lunar_Kaguya_MIMap_MineralDeconv_FeOWeightPercent_50N50S.tif` | GeoTIFF, EC | 512 ppd (59 m) | **37.7 GB each** [V] | Too big; use a regional crop through `/vsicurl/` if needed |
| Clementine UVVIS Lucey FeO/TiO2/OMAT (USGS copy) | https://asc-pds-services.s3.us-west-2.amazonaws.com/pigpen/moon/clementine/pre-ULCN2005_controlled/derived_Lucey/clementine_derived_Lucey_8bit_rgb.zip | 8-bit **stretched RGB** GeoTIFF, EC, 1 km | global | 120.6 MB [V] | **Not quantitative** (README: stretched to show units). Visual only. |
| Clementine FeO binned | https://planetarymaps.usgs.gov/mosaic/Lunar_Clementine_UVVIS_FeO_ClrBinned_70S70N_1km.tif | colour-binned GeoTIFF | 1 km, 70°S–70°N | 139.3 MB [V] | Colour classes, not values |
| Clementine UVVIS 5-band (to recompute Lucey 2000 yourself) | https://planetarymaps.usgs.gov/mosaic/Lunar_Clementine_UVVIS_WarpMosaic_5Bands_200m.tif | GeoTIFF | 200 m | 14.9 GB [V] | Only if you want Lucey 2000 TiO2/OMAT reproduced exactly |
| Kaguya MI reflectance tiles (JAXA DARTS) | https://data.darts.isas.jaxa.jp/pub/pds3/sln-l-mi-5-map-v3.0/ (folders `lon000/` …); portal https://darts.isas.jaxa.jp/planet/pdap/selene/ | PDS3 tiles | 2048 ppd [U] | large | Raw route; no TiO2 product found |
| **Lunar Prospector GRS/NS special products** (Lawrence 2002; Prettyman 2002/2006; Feldman/Maurice) | Page: https://pds-geosciences.wustl.edu/missions/lunarp/reduced_special.html. Files `https://pds-geosciences.wustl.edu/missions/lunarp/reduced/<name>.dat`: `titanium2d.dat`, `titanium5d.dat`, `ironhd.dat` (FeO wt%), `thoriumhd.dat` (ppm), `potassium2d.dat`, `hydrogenhd.dat`, `epis.dat` (epithermal neutrons) | binary int16 image (values ×10 except K, Rn, Po) plus ASCII `.txt` versions (13.9 MB) | 0.5° (hd), 2° (60 km), 5° (150 km), global | **518,400 B each** (720×360×2) [V] | Global Ti and FeO including the poles; H map for polar context |
| Same, USGS repackaged | https://asc-pds-services.s3.us-west-2.amazonaws.com/pigpen/moon/prospector_spectrometer/prospector_spectrometer.zip | ESRI .bil 16-bit, EC | as above | 0.85 MB [V] | GIS-ready |

### 3.2 Basemaps (imagery)

| Layer | URL | Format | Res / extent | Size |
|---|---|---|---|---|
| **LROC WAC global, 4/8/16/32/64 ppd** | `https://pds.lroc.im-ldi.com/data/LRO-L-LROC-5-RDR-V1.0/LROLRC_2001/DATA/BDR/WAC_GLOBAL/WAC_GLOBAL_E000N0000_{004,008,016,032,064}P.IMG` | PDS IMG, EC | 4 ppd to 64 ppd (474 m) | **4.2 MB / 16.6 MB / 66.4 MB / 265 MB / 1.06 GB** [V] (no 128P) |
| WAC global, GeoTIFF browse | https://pds.lroc.im-ldi.com/data/LRO-L-LROC-5-RDR-V1.0/LROLRC_2001/EXTRAS/BROWSE/WAC_GLOBAL/WAC_GLOBAL_E000N0000_016P.TIF | 8-bit TIF | 16 ppd | 16.6 MB [V] |
| WAC global morphology mosaic, 100 m (USGS) | https://planetarymaps.usgs.gov/mosaic/Lunar_LRO_LROC-WAC_Mosaic_global_100m_June2013.tif | GeoTIFF, EC, ±90° | 100 m (303 ppd) | **5.96 GB** [V] (over the 2 GB budget) |
| Same as JPEG2000 | https://planetarymaps.usgs.gov/mosaic/LRO_WAC_Mosaic_Global_303ppd_v3.jp2 | JP2 | 303 ppd | 2.50 GB [V] |
| WAC 100 m JP2 (ASU) | https://asc-pds-services.s3.us-west-2.amazonaws.com/pigpen/moon/LROC/wac_mosaic_asu/WAC_morphology_globe_June2013_dd0_100m.jp2 | JP2 | 100 m | 1.46 GB |
| WAC polar 100 m | `.../pigpen/moon/LROC/wac_mosaic_asu/polar/WAC_morphology_{NP,SP}_June2013_100m_8bit.jp2` | JP2, PS | 100 m | 197 / 187 MB |
| USGS product page | https://astrogeology.usgs.gov/search/map/moon_lro_lroc_wac_global_morphology_mosaic_100m | HTML | — | [V] |
| Kaguya TC ortho 64 ppd | https://planetarymaps.usgs.gov/mosaic/Lunar_Kaguya_TC_Ortho_Global_64ppd_v02.tif | GeoTIFF | 474 m | 531 MB |

### 3.3 Topography and hillshade

| Layer | URL | Format | Res / extent | Size |
|---|---|---|---|---|
| **LOLA LDEM 4 ppd** | https://imbrium.mit.edu/DATA/LOLA_GDR/CYLINDRICAL/FLOAT_IMG/LDEM_4_FLOAT.IMG (+ `.LBL`) | PDS Float32 km, EC | 7.6 km, global | **4.1 MB** [V] |
| LOLA LDEM 16 / 64 / 128 ppd | same folder: `LDEM_16_FLOAT.IMG`, `LDEM_64_FLOAT.IMG`, `LDEM_128_FLOAT.IMG` | as above | 1.9 km / 474 m / 237 m | **66 MB / 1.06 GB / 4.25 GB** [V] |
| **SLDEM2015 (LOLA + Kaguya TC)** | https://imbrium.mit.edu/DATA/SLDEM2015/GLOBAL/FLOAT_IMG/SLDEM2015_128_60S_60N_000_360_FLOAT.IMG ; JP2 `.../GLOBAL/JP2/SLDEM2015_{128,256,512}_60S_60N_000_360.JP2` | Float32 IMG or JP2, EC | 60°S–60°N; 128 ppd (237 m) | IMG 2.83 GB (128), 11.3 GB (256); JP2 512 ppd 5.46 GB [V]. Over budget, so use LDEM_64 or `/vsicurl/` crops |
| SLDEM2015 on PDS Geo | https://pds-geosciences.wustl.edu/lro/lro-l-lola-3-rdr-v1/lrolol_1xxx/data/sldem2015/ | — | — | [V] 200 |
| **LOLA hillshade 128 ppd** | https://planetarymaps.usgs.gov/mosaic/Lunar_LRO_LOLA_Shade_Global_128ppd_v04.tif | GeoTIFF 8-bit | 237 m | 1.06 GB [V] |
| LOLA colour shaded relief 32 ppd | https://planetarymaps.usgs.gov/mosaic/Lunar_LRO_LOLA_ClrShade_Global_32ppd_v04.tif | GeoTIFF RGB | 948 m | 199 MB [V] |
| LOLA polar hillshade 100 m | https://asc-astropedia.s3.us-west-2.amazonaws.com/Moon/LMMP/LOLA-derived/ancillary/LRO_LOLA_Shade_SPole45_100m_v04.tif (and `NPole45`) | GeoTIFF, PS | 45°–90° | 830 MB each |
| Kaguya LALT DEM | https://planetarymaps.usgs.gov/mosaic/Moon_Kaguya_LALT_DEM_global_1895m.cub | ISIS cube | 1.9 km | 33 MB |

### 3.4 Temperature, polar ice stability, illumination, PSRs

| Layer | URL | Format | Res / extent | Size |
|---|---|---|---|---|
| **Diviner Tbol global maps** (Williams et al. 2017, Icarus 283:300) | https://luna1.diviner.ucla.edu/~jpierre/diviner/level4_raster_data/diviner_tbol_max.xyz ; `diviner_tbol_min.xyz` ; `diviner_tbol_hour00/hour12`, `diviner_tbol_snapshot_XXXE` (`.xyz`, `.tif`, `.png`) | **`.xyz` = values (K)**; `.tif` is **8-bit RGB colourised** (720×360) | 0.5° (0.5 ppd), global; compiled from data 2009-07-05 to 2015-04-01 | xyz 8.0 MB, tif 0.78 MB [V] |
| Diviner GCP (source of the above) | https://pds-geosciences.wustl.edu/lro/lro-l-dlre-4-rdr-v1/lrodlr_1001/data/gcp/ → `urn-nasa-pds-lro_diviner_derived1/data_derived_gcp/` | PDS4 | 0.5°, 0.25 h local time | [V] |
| Diviner GDR L3 | https://pds-geosciences.wustl.edu/lro/urn-nasa-pds-lro_diviner_derived1/data_derived_gdr_l3/ | PDS4 | — | [V] 200 |
| **Diviner polar seasonal temperatures** (Williams et al. 2019, JGR 124:2505, [doi:10.1029/2019JE006028](https://doi.org/10.1029/2019JE006028)) | https://luna1.diviner.ucla.edu/~jpierre/diviner/level4_polar/ ; e.g. `additional_maps/fraction_below_110_south_summer.grd` (ice-stability proxy), `polar_north_80_summer_avg-float.tif` | GMT grd / float TIF, PS | 240 m, >80° | grd 51 MB [V] |
| Ice Favorability Index (USGS) | https://planetarymaps.usgs.gov/mosaic/Lunar_Research/IceFavorabilityIndex/Moon_IceFavorabilityIndex_90S000E_591mp.tif (and `90N000E`) | GeoTIFF Float32, PS (Moon2000_spole) | 591 m, 1000×1000, to about 75.9° | **4.0 MB** [V] |
| **LOLA permanently shadowed regions** (Mazarico et al. 2011) | https://imbrium.mit.edu/EXTRAS/ILLUMINATION/IMG/LPSR_65S_240M_201608.IMG ; `LPSR_{65,75,85}{N,S}_{240,120,060}M_201608.IMG` ; README https://imbrium.mit.edu/EXTRAS/ILLUMINATION/README_ILLUMINATION_2016.TXT ; JP2 in `.../ILLUMINATION/JP2/` | PDS IMG, PS | 240 m (to 65°), 120 m (to 75°), 60 m (to 85°) | 82.4 MB (65S), 51.2 MB (85S) [V] |
| **LOLA average illumination** | same folder `AVGVISIB_{65,75,85}{N,S}_*_201608.IMG` (+ `_EARTH` = Earth visibility) | PDS IMG, PS | same | 51.2 MB (85S) [V] |
| Artemis "84S" / LMAP south-pole products | https://planetarymaps.usgs.gov/mosaic/Lunar_safed/LMAP/SouthPolar/ldem_87s_5mpp_hillshade_cog.tif | COG | 5 m, >87°S | 807 MB [V-listed] |

### 3.5 Geology

| Layer | URL | Format | Size |
|---|---|---|---|
| **USGS Unified Geologic Map of the Moon, 1:5M (Fortezzo et al. 2020)** | Page https://astrogeology.usgs.gov/search/map/unified_geologic_map_of_the_moon_1_5m_2020 ; GIS https://asc-astropedia.s3.us-west-2.amazonaws.com/Moon/Geology/Unified_Geologic_Map_of_the_Moon_GIS_v2.zip | Esri GDB/shapefiles, EC and polar | **224 MB** [V] |
| Same, raster | https://asc-astropedia.s3.us-west-2.amazonaws.com/Moon/Geology/Ancillary/unified_geologic_map_of_the_moon_raster.zip | GeoTIFF | **37 MB** [V] |
| Same, PDF plate | https://asc-astropedia.s3.us-west-2.amazonaws.com/Moon/Geology/Ancillary/Unified_Geologic_Map_of_The_Moon.pdf | PDF | 746 MB [V-listed] |
| Reference | Fortezzo, Spudis & Harrel 2020, LPSC 51 #2760, https://www.hou.usra.edu/meetings/lpsc2020/pdf/2760.pdf | | |
| Pyroclastic deposits (Gaddis) | https://asc-pds-services.s3.us-west-2.amazonaws.com/pigpen/moon/pyroclastic_deposits/pyroclastic_deposits.zip | shapefile | 0.3 MB [V-listed] |

Use: mare vs highland mask for regolith thickness (mare 4.5 m, highlands 10 m), and unit ages as a proxy for exposure.

### 3.6 Landing sites

USGS shapefile: https://asc-pds-services.s3.us-west-2.amazonaws.com/pigpen/moon/landing_sites/Apollo_Luna_ChangE_Sites.zip (5.8 KB) [V]. Coordinates below are [U]; verify against that file and the LROC published coordinates. Coordinates are planetocentric, east-positive.

| Mission | Lat | Lon | Notes |
|---|---|---|---|
| Apollo 11 | 0.674 N | 23.473 E | sample site |
| Apollo 12 | 3.012 S | 23.422 W | |
| Apollo 14 | 3.645 S | 17.471 W | |
| Apollo 15 | 26.132 N | 3.634 E | |
| Apollo 16 | 8.973 S | 15.500 E | |
| Apollo 17 | 20.191 N | 30.772 E | |
| Luna 16 | 0.513 S | 56.364 E | |
| Luna 20 | 3.787 N | 56.625 E | |
| Luna 24 | 12.714 N | 62.213 E | |
| Chang'e-3 | 44.121 N | 19.512 W | Yutu GPR He-3 study |
| Chang'e-4 | 45.445 S | 177.599 E | farside, Von Kármán |
| Chang'e-5 | 43.058 N | 51.916 W | samples |
| Chang'e-6 | 41.63 S | 153.99 W | farside samples (SPA) |
| Chandrayaan-3 | 69.37 S | 32.32 E | |
| SLIM | 13.32 S | 25.25 E | |
| CLPS IM-1 (Odysseus) | 80.13 S | 1.44 E | near Malapert A, tipped over |
| CLPS Blue Ghost M1 | 18.56 N | 61.81 E | Mare Crisium (Mons Latreille) |
| CLPS IM-2 (Athena) | about 84.8 S | about 29 E | Mons Mouton area, approx. |
| Artemis III candidate regions (NASA, Oct 2024: 9 regions) | approx. | | Peak near Cabeus B; Haworth; Malapert Massif; Mons Mouton Plateau; Mons Mouton; Nobile Rim 1; Nobile Rim 2; de Gerlache Rim 2; Slater Plain. All within about 6° of the south pole. NASA publishes no official polygons as data, so draw approximate centres and mark them "approximate". |

### 3.7 Published He-3 rasters

**None downloadable.** I checked USGS, PDS, GitHub, Zenodo and Figshare. The literature has figures only: Fa & Jin 2007 Fig. (reprinted in Crawford 2015 Fig. 6), Johnson 1999, Fa & Jin 2010 (CE-1 MRM, 30–50 km footprint, about 10 m penetration [S]), and Shukla 2020 (Aristarchus, regional). The atlas will be the first open raster, so state the model ID (LHA-1) and its coefficients on the page.

### 3.8 Recommended minimal download set (about 1.5 GB)

1. 8 WAC TiO2 tiles (1.16 GB)
2. Kaguya MI FeO and OMAT at 4 ppd (4.6 MB)
3. LP `titanium2d.dat`, `ironhd.dat`, `thoriumhd.dat`, `hydrogenhd.dat` (2 MB)
4. LOLA `LDEM_16_FLOAT.IMG` (66 MB)
5. `WAC_GLOBAL_E000N0000_016P.IMG` (66 MB), plus the 064P later (1.06 GB)
6. Diviner `tbol_max.xyz` and `tbol_min.xyz` (16 MB)
7. `LPSR_65S` and `LPSR_65N` (165 MB)
8. Unified geologic map raster (37 MB) and GIS (224 MB)
9. Landing sites zip

---

## 4. Caveats

**Depth and inventory**
- Concentration in ppb is not the resource. Integrate over depth: per-area inventory I = C·∫ρ dz.
  - At 20 ppb over 3 m this gives about 0.10–0.11 g/m², which is about 100 kg/km².
  - At the global average of 4.2 ppb it gives 0.007 g per m³ (Crawford 2015 Table 1 [V]).
- Total inventory depends mostly on regolith thickness, and thickness is poorly known.
  - Slyuta's highland category IV (10 m, 3.1 ppb) holds 87% of their 2.47×10^6 t.
  - Fa & Jin 2010 use microwave-derived thickness and get 6.6×10^8 kg.
  - The difference between these two estimates comes from thickness and density assumptions more than from surface chemistry.

**Uncertainty sources**
- Remote-sensing TiO2 error is about ±1 wt%, and WAC TiO2 is clipped below 2 wt%.
- Apollo/Luna samples are nearside, low-latitude and mostly mare. Nothing calibrates the farside or the poles. Chang'e-6 farside samples will help once noble-gas data are published.
- There are grain-size biases and possible handling loss of up to +40% (Schmitt).
- Fluence shielding fraction: f = 0.14 to 0.27 changes nearside values by ±25–40%.
- With the flux term (Calibration A), the fit on 9 sites does not beat TiO2 alone (Calibration B): R² 0.91 against 0.95. The flux term is physically required but weakly constrained by the samples.
- Published totals span 6.5×10^8 kg (Fa & Jin 2007) to 2.47×10^9 kg (Slyuta 2007) to about 10^9 kg (Wittenberg 1986).

**Polar enhancement claims (unproven)**
- Schmitt cites neutron-spectrometer hydrogen data to say He-3 "may triple in average abundance at latitudes above 70° due to cold trapping" (Schmitt, LEAG white paper [V]).
- Slyuta 2007: weakly bound He-3 at high latitudes could exceed twice the high-Ti mare value, up to 44 ppb (theoretical) [V].
- Cocks et al. 2010 (Icarus 206:778) argue for He-3 in permanently shadowed surfaces.
- Against: polar fluence ∝ cos λ, so solar-wind delivery is low, and polar regolith is low in Ti. Crawford 2015: "the extent to which the lower temperatures of polar regoliths may enhance retention of 3He is not currently known" [V].
- **In the atlas,** show the polar He-3 layer as "model not constrained" above about 70°. Overlay the LP hydrogen and PSR layers as context only.

**Extraction**
- Release curves:
  - Apollo 10084: about 50% of 3He released by 500 °C, about 95% by 800 °C (Pepin et al. 1970 via Olson 2021 [V]).
  - 700 °C releases most of the H and He (Gibson & Johnson 1971; Haskin & Warren 1991, via Crawford [V]).
  - A collection and purification efficiency of about 80% is reasonable (Crawford 2015, after Kulcinski 1988 [V]).
  - Heating regolith to 700 °C costs about 5% of the fusion energy without heat recovery (Crawford [V]).
- Wisconsin Mark III miner (Gajda 2006, via Olson 2021 [V]):
  - Excavates 1,258 t/h, heats 556 t/h (fines under 100 µm), moves at 23 m/h and draws about 350 kW.
  - Over 3,942 h/yr it yields 33 kg He-3 at 10 ppb, or 66 kg at 20 ppb.
  - Its mass is about 10 t. The heat-pipe heat exchanger brings 157 kg/s from 30 to 700 °C with 85% heat recovery, using 12.3 MW of solar heat.
  - By-products per tonne mined at 700 °C: H2 43 g, 4He 22 g, 3He 0.007 g, H2O 23 g, N2 4 g, CH4 11 g, CO 13.5 g, CO2 12 g. That is 6,100 kg H2 and 3,100 kg 4He for every kg of 3He.
- HEAT simulant test (Olson 2021 [V]): 70% of implanted 4He was removed at a flow of 1.5 g/s and 96% at 9 g/s.

**Regolith tonnage per gram of He-3**
- In place: 1000/C tonnes. That is 50 t at 20 ppb, 100 t at 10 ppb, 238 t at 4.2 ppb.
- Excavated, Mark III effective recovery about 0.67: about **75 t per gram at 20 ppb** and about **150 t per gram at 10 ppb**. Check: 4.96 Mt/yr ÷ 66 kg = 75 t/g ✓.
- Area: 1 km² × 3 m at 20 ppb holds about 100 kg in place. Schmitt: 100 kg/yr needs about 2 km² mined to 3 m.

**Energy per gram**
- D + 3He → 4He + p + 18.35 MeV.
- 1 g He-3 = 1.997×10^23 nuclei, which gives 5.87×10^11 J, or **163 MWh thermal**.
- 100 kg would supply about 1 GWe for a year at about 54% conversion, consistent with Schmitt.
- Crawford: to supply 10% of 2040 world electricity (1.4×10^20 J/yr) at 50% end-to-end efficiency, about 500 km²/yr of 20 ppb regolith would have to be mined to 3 m.

---

## 5. Plain-language translation (for the product UI)

Numbers below were checked by arithmetic in this file. Each concept gets a 1-2 sentence explanation and one comparison.

| Concept | Explanation for a 14-year-old | Comparison (checked) |
|---|---|---|
| **Where He-3 comes from** | The Sun constantly blows a thin wind of particles into space. The Moon has no air or magnetic shield, so for billions of years these particles have stuck into its dust, including a rare kind of helium called helium-3. | Only about 2 in every 100,000 particles in the solar wind are helium-3. |
| **Why titanium matters** | Helium is slippery and escapes from most minerals. A titanium-rich mineral called ilmenite holds on to it far better, so dark, titanium-rich lava plains keep the most. | Ilmenite holds roughly 10 to 100 times more helium than the common minerals around it. |
| **Maturity** | Soil that has sat at the surface longer has been "sunbathing" longer, so it has collected more helium and turned darker. Fresh soil thrown out by a recent impact hasn't had time to collect much. | Like a suntan: the longer the exposure, the deeper the tan. |
| **ppb (parts per billion)** | A billion is a thousand million. 20 ppb means 20 grams of helium-3 spread through 1,000 tonnes of moon dust. | 1 ppb is about 1 drop of water in a large backyard swimming pool. |
| **Tonnes of regolith per gram** | Even in the best spots you have to dig and heat a lot of dust to get a little helium-3. | About 75 tonnes of dug-up soil for 1 gram in the best areas (20 ppb, realistic recovery). That is about six 13-tonne dump trucks, or a pile the size of a small room (about 45 m³). |
| **What 1 gram is worth in energy** | If fusion reactors that burn it are ever built, helium-3 would be extremely concentrated fuel. | 1 gram could release about the same energy as burning 24 tonnes of coal. As electricity, that is enough for about 7 to 8 US homes for a year. |
| **How much space 1 gram takes** | Helium is a very light gas. | 1 gram of helium-3 gas fills about 7.4 litres, about four 2-litre soda bottles. |
| **Poles vs maria** | The dark "seas" (maria) near the Moon's equator face the solar wind head-on and are rich in titanium, so they hold the most. At the poles the wind only grazes the ground, and the rock has little titanium. Some scientists think the extreme cold there could trap extra helium, but nobody has measured it. | Sunlight at noon vs at sunrise: the same Sun, but far less energy per square metre when it arrives at a low angle. |
| **Extraction heat** | To get the helium out, the dust is heated until the gas comes out of the grains, then the gas is cooled down and separated. | About 700 °C, hot enough to make steel glow dull red and nearly three times as hot as a kitchen oven at full blast (about 250 °C). Heating to 800 °C releases about 95% of the helium-3. |
| **Uncertainty** | We only have soil samples from 9 places, all on the side of the Moon facing Earth, so everything else is an educated estimate from orbital photos. | Expert estimates of the Moon's total helium-3 differ by about 4×, from about 650,000 to about 2.5 million tonnes. Read every map value as "probably within half to double". |
| **Total amount** | Spread over the whole Moon, helium-3 is very rare. It only looks large because the Moon is large. | The best 2 million km² (two big lava plains) may hold about 200,000 tonnes in the top 3 m, about 100 kg per square kilometre. |

---

## 6. Open items before publishing the atlas

1. Get Fa & Jin 2007 (Icarus) through a library to compare their coefficients and 25-sample table against LHA-1.
2. Replace the approximate site TiO2 values with Blewett et al. 1997 or Lucey 2000 sample-station values, then refit A and B.
3. Extract the Chang'e-5 bulk 4He concentration from Li et al. 2023 Supplementary Data 1, then add it as a 10th calibration point. It is the only non-Apollo/Luna mare sample.
4. Confirm the Lunar Prospector Ti label units, and the band count of the Kaguya MI 4 ppd GeoTIFF.
5. Verify the landing-site coordinates against the USGS zip and LROC coordinates. Get the Artemis III region centres from the NASA release (Oct 2024).
