# Prospecting and extraction engineering: research notes

As of 2026-12-19. Author: prospecting-engineering lead. Audience: the Helunar team, and later the professional pages (site report, scenario calculator, methodology).

Scope: how He-3 is extracted, what sites professionals choose and why, how to build a transparent prospect score and a mining scenario calculator, and how a small open project earns a place in the field. He-3 abundance models live in `research/science-datasets.md` (science agent). Prices, contracts, companies and the mission timeline live in `research/market-industry.md` (market agent). This file cites those instead of repeating them.

Labels:
- **[VERIFIED]**: read in the primary document (paper, report, data page) during this session.
- **[SECONDARY]**: press or a review quoting the primary; not checked against the primary.
- **[DERIVED]**: our own arithmetic from sourced inputs; formula shown.
- **[UNCERTAIN]**: weak, conflicting or from memory; caveat before public use.

Source keys like [E1] point to the list in section 6.

---

## 0. Key numbers at a glance

| Quantity | Value | Label | Source |
|---|---|---|---|
| He-3 release vs temperature (Apollo 10084 soil) | ~50% by 500 C, ~95% by 800 C | VERIFIED (as quoted in a NASA review) | [E1] citing Pepin et al. 1970 |
| He-3 released at 700 C | 80 to 90% | VERIFIED (as quoted) | [E2] citing Gibson 1971 |
| Share of He in fine grains | ~90% of He in grains <50 um (Mark II paper); ~88 to 90% in grains <100 um (Apollo 10084) | VERIFIED (as quoted) | [E2]; [E1] citing Cameron 1987 |
| Mass share of those fines | ~45% of regolith mass is <50 um (Mark II); Mark III heats 556 of 1,258 t/h (44%) | VERIFIED | [E2], [E3] |
| Thermal energy to heat fines 30 to 700 C | 82 MW for 157 kg/s with no heat recovery; 12.3 MW with 85% recuperation | VERIFIED | [E1], [E3] |
| Net heat per tonne excavated | ~9.8 kWh_th (gross ~65 kWh_th) | DERIVED | from [E1] (section 1.3) |
| Wisconsin Mark II / III miner | 1,258 t/h excavated, 556 t/h processed, 3 m deep, 23 m/h, 3,942 h/yr, 1 km2/yr, 33 kg He-3/yr at 10 ppb (~66 kg at 20 ppb) | VERIFIED | [E1], [E2], [E3] |
| Mark II mass and power | 18 t, ~190 to 200 kW electric | VERIFIED | [E2], [E3] |
| Mark III mass and power | 9.9 t, 350 kW peak electric | VERIFIED | [E3] |
| Whole Mark III operation (miners + support) | ~50 t | VERIFIED (as quoted) | [E1] |
| Interlune excavator | Design target 100 t/h of regolith; full-scale prototype with Vermeer, 2025; extraction "by crushing", 3 m depth (company statements) | SECONDARY | [E8], [E9], market file |
| By-products per kg He-3 (heat to 700 C) | H2 6.1 t, He-4 3.1 t, H2O 3.3 t, CO 1.9 t, CO2 1.7 t, CH4 1.6 t, N2 0.5 t | VERIFIED (as quoted) | [E1] Table 1 (Apollo 10086.16) |
| Area mined, 3 m deep, for 1 kg/yr | 0.029 km2 at 10 ppb; 0.015 km2 at 20 ppb | DERIVED | section 1.7 |
| Area mined, 3 m deep, for 1 t/yr | 29 km2 at 10 ppb; 15 km2 at 20 ppb | DERIVED | section 1.7 |

---

## 1. Extraction physics and engineering numbers

### 1.1 Where the He-3 sits

- Solar wind ions implant in the outer 14 to 32 nm of grains; He is retained better in TiO2-rich minerals such as ilmenite, hence the mare preference [E1, VERIFIED]. The abundance model is the science agent's job; this file only uses ppb as an input.
- Because implanted gas sits on grain surfaces, the gas content per gram rises as grain size falls (more surface per mass). That is the physical basis for beneficiation (keeping only fines) [E1, E2, VERIFIED].
- Helium concentration does not appear to correlate with depth in the mixed upper regolith (impact gardening) [E1 citing Kuhlman, VERIFIED as quoted]. All published miners assume a uniform grade to 3 m. The methodology page already uses `h_eff = min(h, h_mix)`.
- Apollo 11 bulk sample 10084 averaged 11.8 ppb He-3 (range 9.22 to 17.9 ppb) [E1, VERIFIED as quoted]. Interlune's CTO has been quoted with "one part in 3,000 to one part in 10,000" [E10, SECONDARY]. That is likely a He-3/He-4 or similar ratio, not ppb by mass. UNCERTAIN; do not reuse.

### 1.2 Release fraction vs temperature

Measured and modeled points. Use them as the default curve in the calculator, with linear interpolation between points.

| Heating temperature | Cumulative He-3 released | Basis | Label | Source |
|---|---|---|---|---|
| room temperature, agitation only | 70 to 96% of implanted **He-4** removed from implanted simulant passing a heat-pipe exchanger at 1.5 and 9 g/s | lab, JSC-1A simulant implanted with He-4; only part of the solar wind energy spectrum reproduced | VERIFIED, but simulant | [E1] (Olson) |
| 427 C (700 K) | 57 to 62% | molecular dynamics, ilmenite | VERIFIED (model only) | [E5] Song et al. 2021 |
| 500 C | ~50% | Apollo 10084 furnace release | VERIFIED (as quoted) | [E1] citing Pepin et al. 1970 |
| 600 C | ~70% | read between the 500 and 700 C points | UNCERTAIN (interpolated) | [DERIVED] |
| 627 C (900 K) | 70 to 73% | molecular dynamics, ilmenite | VERIFIED (model only) | [E5] |
| 700 C | 80 to 90% | Apollo soils | VERIFIED (as quoted) | [E2] citing Gibson 1971 |
| 727 C (1000 K) | ~74%; authors call 1000 K the "optimal" heating temperature | molecular dynamics | VERIFIED (model only) | [E5] |
| 800 C | ~95% | Apollo 10084 | VERIFIED (as quoted) | [E1] citing Pepin et al. 1970 |

Notes:
- 700 C is the design point of every Wisconsin miner and of later NASA studies [E1, E2, E3]. Above ~800 C there is little left to gain, and sintering and glass softening of agglutinates become a risk (UNCERTAIN; general ISRU knowledge, not sourced here).
- Residence time is short: the Mark II heater moves regolith top to bottom in ~15 s [E3]; Song et al. estimate ~1 s at 1000 K and ~11 s at 700 K for release under lunar conditions [E5, model].
- The agitation result [E1] matters commercially: if mechanical agitation releases most He-3, heating energy (the dominant cost) could fall a lot. Interlune describes extraction "by crushing" [E9, SECONDARY], which is consistent with this line of work. Treat as unproven until shown on real regolith.
- Default for the calculator: 0.85 release at 700 C (middle of the 80 to 90% range), with the table above as the curve.

### 1.3 Energy per tonne

Physics: `Q = m_fines * cp * (T_set - T_in) * (1 - eps)`, with `eps` the heat recuperation fraction.

- Wisconsin numbers: 157 kg/s of fines heated 30 to 700 C need 82 MW with no heat recovery, 12.3 MW with 85% recuperation [E1, VERIFIED]. The regolith leaves at ~130 C after the recuperator [E3].
- Implied mean heat capacity: 82e6 W / (157 kg/s * 670 K) = **0.78 kJ/(kg K)** [DERIVED]. This sits inside the measured range for lunar soils, which rises from ~0.6 to 0.75 kJ/(kg K) near 300 K to near 1 kJ/(kg K) at ~1000 K (Hemingway et al. 1973, via the Lunar Sourcebook) [UNCERTAIN, from memory; check before publishing].

Per tonne [DERIVED, cp = 0.78, dT = 670 K]:

| Basis | Gross heat (no recovery) | Net heat at 85% recovery |
|---|---|---|
| per tonne of fines heated | 145 kWh_th | 21.8 kWh_th |
| per tonne excavated (45% fines) | 65 kWh_th | 9.8 kWh_th |
| per kg He-3 at 10 ppb (overall recovery 0.69, see 1.7) | 9.5 GWh_th | 1.42 GWh_th |
| per kg He-3 at 20 ppb | 4.7 GWh_th | 0.71 GWh_th |

Check: 33 kg/yr * 1.42 GWh_th/kg = 47 GWh_th, against 12.3 MW * 3,942 h = 48.5 GWh_th for the Mark II [DERIVED]. Consistent.

Electricity (excavation, conveyors, fluidized bed, compressors): Mark II ~190 to 200 kW, Mark III 350 kW peak [E2, E3]. That is 350 kW / 1,258 t/h = **0.28 kWh_e per tonne excavated** [DERIVED], or ~40 MWh_e per kg He-3 at 10 ppb. Inside the Mark III, the bucket wheel takes ~108 kW, conveyors ~10 kW, screw conveyors 7.3 kW, fluidized bed 5.4 kW [E3, VERIFIED].

Power source in the Wisconsin designs: a 110 m stationary dish (heliostat) beams sunlight to a 10 m dish on the miner [E1, E2]. Check: 12.3 MW / 1,361 W/m2 = 9,040 m2, close to the 9,500 m2 of a 110 m dish [DERIVED]. Electric power was PV plus RF beaming [E3]. Solar heating limits work to the lunar day, hence 3,942 h/yr (90% of daylight) [E1, E3].

Energy return, for context: D-He3 fusion releases ~163 GWh (thermal) per kg He-3 [DERIVED from 18.35 MeV per reaction; [E1] gives ~19 MW-yr/kg]. Mining heat at 10 ppb is ~1.4 GWh_th per kg, so the mining step alone is ~1% of the fusion energy. A full life-cycle energy analysis of the Mark II and III, including launch, found a net gain of ~3.5 million GJ over the system life [E6, Matar 2020 thesis, VERIFIED abstract]. Do not use fusion energy as a value metric in v1: the market today is cryogenics and detectors (market file section 2).

### 1.4 Grain size beneficiation

- Mark I and II: sieve to <200 to 250 um, then an electrostatic separator (Mark I, II) or an H2-fluidized bed (Mark II revision, Mark III) keeps <50 um, later <100 um [E2, E3, VERIFIED].
- Mass split: ~45% of regolith is <50 um and holds ~90% of the He-3 [E2, VERIFIED as quoted from Cameron and Gibson]. Mark III: 556 of 1,258 t/h go to the heater (44%) [E1, E3]. [E1] Table 1 footnote uses 450 kg heated per tonne mined.
- Context: lunar soil median grain size is 40 to 130 um (Carrier 1973, NASA record) [E7, VERIFIED abstract]; roughly 10 to 20% of soil mass is finer than 20 um [SECONDARY, NASA paper citing Carrier].
- Throughput detail: the Mark II electrostatic separator must take ~800 t/h to deliver ~550 t/h of sub-50 um fines, at 0.15 m3/s [E2, VERIFIED].
- Rule of thumb for the calculator: beneficiation keeps fraction `f_m` of the mass (default 0.45) and fraction `f_He` of the He-3 (default 0.90). This cuts heat per tonne excavated by more than half and loses ~10% of the gas.

### 1.5 By-products

Gases released by heating Apollo 11 mare soil 10086.16 to 700 C, as tabulated by Olson [E1, VERIFIED]:

| Gas | g per tonne mined (450 kg heated) | kg per kg He-3 | t/yr for one Mark III at 20 ppb |
|---|---|---|---|
| H2 | 43 | 6,100 | 201 |
| He-4 | 22 | 3,100 | 102 |
| H2O | 23 | 3,300 | 109 |
| CO | 13.5 | 1,900 | 63 |
| CO2 | 12 | 1,700 | 56 |
| CH4 | 11 | 1,600 | 53 |
| N2 | 4.0 | 500 | 16.5 |
| He-3 | 0.007 | 1 | 0.066 |

Implications [DERIVED]:
- He-4/He-3 is ~3,100 by mass; times the molar mass ratio 3.016/4.003 that is ~1 He-3 atom per 2,340 He-4 atoms. Isotope separation is mandatory and cryogenic. The Wisconsin concept used a superfluid He-II "superleak" step (UNCERTAIN, from memory). Interlune's terrestrial "Cold Capture" work is a cryogenic He-3/He-4 separation already demonstrated on Earth helium (market file section 1.1); the lunar version is not demonstrated.
- 1 t/yr of He-3 would bring ~6,100 t/yr of H2 and ~3,300 t/yr of water-equivalent. That is a propellant-scale stream. It is the strongest argument that He-3 mining and lunar ISRU are one business, and it belongs in the calculator outputs.
- Some H2O/CO/CO2 may come from reduction reactions during heating and some from terrestrial contamination of Apollo samples (UNCERTAIN). Show by-products as "indicative, from one Apollo sample".

### 1.6 Published concepts compared

| Concept | Rate | Depth / area | Output | Mass / power | Label | Source |
|---|---|---|---|---|---|---|
| UW Mark II mobile miner (Sviatoslavsky 1988, 1992) | 1,258 t/h excavated, 556 t/h processed, 3,942 h/yr | 3 m deep, 11 m wide trench, 23 m/h, 1 km2/yr | 33 kg/yr at 10 ppb | 18 t, ~200 kW_e, 12.3 MW_th solar | VERIFIED | [E2], [E3] |
| UW Mark III (Gajda 2006, M.S. thesis UWFDM-1304) | same as Mark II | same | 33 kg/yr at 10 ppb; ~66 kg/yr at 20 ppb; 69 kg/h of all volatiles | 9.9 t, 350 kW_e peak, 1 t heater; full operation ~50 t | VERIFIED | [E1], [E3] |
| In-situ dome heating (Wittenberg; Li and Wittenberg) | no excavation; heat pipes 3 m deep at 800 C, coldest regolith ~627 C after 320 h | three 100 m enclosures, moved 13 times a year | ~30 kg/yr at 10 ppb, ~80% of He-3 released | 174 t total; disturbs ~5 t of regolith | VERIFIED (as quoted) | [E1] |
| Schmitt spiral mining with central plant | not quantified in [E1] | central processing station | n/a | n/a | SECONDARY | [E1] |
| Interlune Harvester (excavate, sort, extract, separate) | 100 t/h design target (prototype with Vermeer, 2025, simulant) | 3 m (2026 article; a 2024 article said 2 m trench) | not published | not published; "solar-powered", 7 m long (2024) | SECONDARY | [E8], [E9], [E10] |
| Interlune Prospect payload (NASA, 2028 CLPS) | scoop-sort-extract demo | n/a | measures and extracts, no return | n/a | SECONDARY | market file section 3, [E9] |
| Magna Petra | "oscillating plow" stirs gas, vacuum and cryogenic separation | n/a | n/a | n/a | SECONDARY | [E9] |
| Black Moon Energy | plow top 3 m, heat and cryogenic separation | 3 m | n/a | n/a | SECONDARY | [E9] |
| Lunar Helium-3 Mining (LH3M) | rover with a skirt, extracts without taking soil inside | surface | n/a | n/a | SECONDARY | [E9] |
| Terrestrial scale reference | TAKRAF SR 8000 bucket wheel: >16,000 t/h of overburden | | | | VERIFIED (as quoted) | [E1] |

What one Interlune-class unit gives [DERIVED, overall recovery 0.69]:

| Unit | Hours/yr | 10 ppb | 20 ppb |
|---|---|---|---|
| 100 t/h, daytime only (3,942 h) | 394,200 t | 2.7 kg/yr | 5.4 kg/yr |
| 100 t/h, day and night (7,900 h, needs night power) | 790,000 t | 5.4 kg/yr | 10.9 kg/yr |
| 1,258 t/h Mark II/III, daytime | 4.96 Mt | 34 kg/yr | 68 kg/yr |

For scale (market file): Bluefors' order of up to 10,000 L/yr is ~1.35 kg/yr. One 100 t/h unit at 10 ppb in daytime covers about twice that.

### 1.7 Worked chain: what it takes to get 1 kg/yr and 1 t/yr

Inputs (defaults, each sourced above):
- depth `d` = 3 m [E1, E2]; bulk density `rho` = 1.66 t/m3 (Mark II trench check: 1,258 t/h / (11 m x 3 m x 23 m/h) = 1.66 t/m3 [DERIVED from E2]; matches the 1,660 kg/m3 already in content/methodology.md).
- He fraction kept by beneficiation `f_He` = 0.90; release `eta_r` = 0.85 (700 C); capture and separation `eta_c` = 0.90 (UNCERTAIN; chosen so the chain reproduces Mark II's 33 kg at 10 ppb).
- Overall recovery `eta = f_He * eta_r * eta_c = 0.69`. (Gajda states the Mark II assumed 80% of the He-3 collected [E3], but 33 kg from 4.96 Mt at 10 ppb implies 0.67. Use 0.69 and show the range 0.6 to 0.8.)

Formulas:
- Regolith to excavate: `M = P / (C * 1e-9 * eta)` in kg, with P the He-3 target in kg/yr and C in ppb.
- Area: `A = M / (rho * d)`.

| Target | Grade | Regolith excavated | Area at 3 m | Square side | Hours at 100 t/h | Net heat (85% recup.) | Electricity (0.28 kWh/t) | H2 by-product |
|---|---|---|---|---|---|---|---|---|
| 1 kg/yr | 10 ppb | 145,000 t | 0.029 km2 | 171 m | 1,450 h | 1.42 GWh_th | 41 MWh_e | 6.1 t |
| 1 kg/yr | 20 ppb | 73,000 t | 0.015 km2 | 121 m | 730 h | 0.71 GWh_th | 20 MWh_e | 6.1 t |
| 1 t/yr | 10 ppb | 145 Mt | 29 km2 | 5.4 km | 1.45 M h (368 units daytime) | 1.42 TWh_th (162 MW average; 361 MW in daytime only) | 40 GWh_e | 6,100 t |
| 1 t/yr | 20 ppb | 73 Mt | 15 km2 | 3.8 km | 0.73 M h (184 units daytime) | 0.71 TWh_th | 20 GWh_e | 6,100 t |

All DERIVED. 1 t/yr needs ~29 Mark II-class miners at 10 ppb, or ~15 at 20 ppb.

---

## 2. Site selection criteria

What professionals look at, with working thresholds and the public datasets that map each. Thresholds are for **mining** unless marked as landing. Many differ by mission class; the calculator and score should let the user change them.

### 2.1 Criteria table

| Criterion | Why it matters | Working thresholds | Dataset (exact URL) | Notes |
|---|---|---|---|---|
| Slope (landing) | Lander tip-over | Artemis HLS studies use **<5 deg** at ~100 m landing precision [S1, VERIFIED]. Robotic CLPS landers tolerate roughly 8 to 15 deg depending on design (UNCERTAIN; vendor specific). IM-1 and IM-2 both landed tipped on rough terrain (market file section 4). | SLDEM2015 slope, 59 m/px, 60S to 60N: https://pgda.gsfc.nasa.gov/products/67 (tiles: https://imbrium.mit.edu/BROWSE/SLDEM2015_SLOPE/TILES ). Poles, 5 to 60 m/px: https://pgda.gsfc.nasa.gov/products/78 and https://pgda.gsfc.nasa.gov/products/90 | Slope depends on baseline: 64 ppd and 512 ppd slopes differ, so always state baseline [D1, VERIFIED]. |
| Slope (mining traction) | Excavator traction and trench stability | Default good at <=3 deg, unusable at >=10 deg (UNCERTAIN; engineering judgment, mare plains are mostly <3 deg at 59 m baseline) | same as above | Mare plains are flat; this mostly masks crater walls and rilles. |
| Rock abundance | Rocks jam excavators and sieves; hazards for landing | Diviner rock abundance (fraction of surface covered by rocks >~1 m): good <0.5%, poor >2%, exclude >5% (UNCERTAIN thresholds; global regolith is mostly <1% per Bandfield et al. 2011) | Diviner GDR L3 rock abundance and fines temperature, 128 ppd: https://pds-geosciences.wustl.edu/lro/urn-nasa-pds-lro_diviner_derived1/data_derived_gdr_l3/ ; method: Bandfield et al. 2011 [D2] | Rock-rich ejecta also flags thin regolith (fresh craters that hit bedrock). |
| Boulders | Same, at 4.5 m+ size | Boulder density per km2 by size bin; exclude local maxima | Global boulder map, ~94 million boulders >4.5 m, 60S to 60N, from LROC NAC: Zenodo record https://zenodo.org/records/15520275 (Aussel et al. 2025, JGR Planets) [D3, SECONDARY: record not opened, 403] | Mare has more boulders <10 m than highlands [D3]. |
| Roughness | Trafficability, landing | LOLA 100 m roughness at the poles; Mini-RF CPR (radar, decimeter scale) elsewhere | Polar roughness: `*_ADJ_ROUGH_100M` files in https://pgda.gsfc.nasa.gov/products/90 [VERIFIED filename pattern]; Mini-RF: https://pds-geosciences.wustl.edu/missions/lro/mrf.htm | Global LOLA roughness maps exist (Kreslavsky et al. 2013, Icarus) (UNCERTAIN location). |
| Regolith thickness | Mineable tonnage per km2; trench depth | Mining designs assume >=3 m [E1, E3]. Mare averages ~4 to 5 m, highlands ~10 to 15 m (McKay et al. 1991) [SECONDARY]; new crater-based map: ~4 m mare, ~6 m highlands [D4] | Crater-based map (346 fresh craters), open code and data: https://github.com/mattjsquared/lunar-surface-regolith (DOI 10.5281/zenodo.18829373; paper DOI 10.3847/PSJ/ae7a6f) [D4, VERIFIED]. Chang'e-1/2 microwave inversion: Fa and Jin 2010 (Icarus 207:605) [SECONDARY]; data via CNSA GRAS data portal (UNCERTAIN URL) | Science agent owns the choice; this file only sets the mining threshold. |
| Illumination (solar power) | Solar thermal or PV; night survival | Equator: ~50% (14.75 d day, 14.75 d night). Polar ridges: much higher averages; Artemis regions need continuous sunlight for 6.5 days [S2, VERIFIED] | LOLA polar illumination, averaged over 18.6 years, 240 m/px (65 to 90 deg) and 60 m/px (85 to 90 deg): https://pgda.gsfc.nasa.gov/products/69 and https://imbrium.mit.edu/BROWSE/EXTRAS/ILLUMINATION/ (Mazarico et al. 2011) [D5, VERIFIED] | For mare sites the factor is near constant; it matters for the night-power assumption (3,942 vs ~7,900 h/yr). |
| Earth visibility (direct comms) | Direct-to-Earth links avoid relay cost | Near side: Earth always up. Limb (~80 to 100 deg from sub-Earth point): Earth comes and goes with libration (~+/-7.9 deg longitude, ~+/-6.7 deg latitude; UNCERTAIN, textbook values). Far side: relay required | Computable from geometry; polar Earth-visibility maps on https://pgda.gsfc.nasa.gov/products/69 [D5]. Artemis prefers more Earth visibility when DTE is used [S2] | Score near side 1, limb partial, far side 0 (or "needs relay"). |
| Temperature extremes | Thermal design, night survival, cryogenic separation | Equatorial surface ~387 to 397 K at noon to ~95 K before dawn (Williams et al. 2017, via a 2015 AGU abstract) [D6, SECONDARY]; PSRs <~40 K (UNCERTAIN) | Diviner global temperatures: https://www.diviner.ucla.edu/data and https://pds-geosciences.wustl.edu/missions/lro/diviner.htm | Cold nights help He separation radiators; hurt mechanisms. |
| Proximity to water ice | Shared ISRU infrastructure; propellant | Only relevant poleward of ~80 deg; PSR fraction within a 2 km radius is the metric used in Artemis site studies [S1] | PSR maps (LPSR files): https://pgda.gsfc.nasa.gov/products/90 ; illumination/PSR: https://pgda.gsfc.nasa.gov/products/69 | He-3 grade at the poles is poorly known (low Ti, but cold regolith may retain more He; science agent). Default weight 0. |
| Access (delta-v, landing opportunity) | Delivery cost of plant and return of product | Low lunar orbit to surface ~1.8 km/s+ (Whitley and Martinez 2016 give LLO total 1,800+ m/s) [S3, SECONDARY]. Equatorial sites are reachable from many orbits; polar sites favor NRHO staging [S2]. | Computed from latitude | Product mass is tiny (kg); delta-v matters for delivering tens of tonnes of plant. Low default weight. |
| Ground truth nearby | Lower risk on grade | Distance to a returned sample site or an in-situ measurement | Sample sites: science agent table; future Interlune camera, MSOLO, Chang'e results (section 4.3) | Shown as a confidence modifier, not a score factor. |

Further tools professionals use for the same layers: LROC QuickMap https://quickmap.lroc.asu.edu/ , NASA Moon Trek https://trek.nasa.gov/moon/ , PDS Orbital Data Explorer https://ode.rsl.wustl.edu/moon/ . All loaded with HTTP 200 on 2026-12-19.

### 2.2 How professional site studies combine criteria

- Artemis III site work narrowed 13 candidate regions to 9 by prioritizing regions with enough low-slope area, continuous sunlight over a 6.5-day window, Earth visibility for DTE, and launch-window availability [S2, VERIFIED].
- Peña-Asensio et al. 2024 (Acta Astronautica) rank Artemis sites with multi-criteria decision making: slope <5 deg (HLS), visibility from 40 m observer height, average solar illumination times PSR share within 2 km, and Earth-reflected light as a DTE proxy [S1, VERIFIED]. This is the closest published template for our prospect score.
- No public He-3 site-ranking method combining grade and engineering factors was found. Interlune says only that it prefers equatorial sites (market file section 3). This is a gap Helunar can fill openly.

---

## 3. Prospect score and mining scenario calculator

### 3.1 Prospect score (0 to 100)

Design goals: every factor maps to one public dataset, every normalization is a short formula, defaults have a one-line rationale, the user can change all weights, and the score never hides that the grade is a model.

**Step 1: hard gates (exclusion masks, shown hatched, score = no value).** Default gates, all user-editable:
- slope at 59 m baseline >15 deg;
- Diviner rock abundance >10%;
- inside a permanently shadowed region (cannot run solar mining; ice is a different business);
- modeled regolith thickness <1 m.

**Step 2: factor scores, each normalized to 0..1 with a clamped linear ramp** `s = clamp((x - x0) / (x1 - x0), 0, 1)`:

| # | Factor | Input | x0 (score 0) | x1 (score 1) | Default weight | Rationale |
|---|---|---|---|---|---|---|
| 1 | He-3 grade | modeled ppb (central value; option: low end of range) | 3 ppb | 30 ppb | 35 | Revenue scales linearly with grade. Ramp spans the published lunar range (science agent sets final ends). |
| 2 | Mineable depth | `min(h, 3 m)` | 1 m | 3 m | 15 | Tonnage per km2 scales with depth up to the 3 m all designs assume [E1, E3]. |
| 3 | Terrain | `min(s_slope, s_rocks)`: slope 10 to 2 deg; rock abundance 5% to 0.5% (inverted ramps) | see left | see left | 20 | Feasibility gate: a high grade on rough ground is not a prospect. `min` stops a flat but rocky site scoring well. |
| 4 | Ground-truth confidence | model spread or distance to a sample site: spread 100% to 20% of the central value (inverted) | | | 10 | Professionals discount unmeasured grades. Ties the score to the uncertainty map. |
| 5 | Communications | near side 1, limb 0.5, far side 0 | | | 10 | DTE avoids a relay [S2]. |
| 6 | Power | mean solar illumination: 0.4 to 0.9 | 0.4 | 0.9 | 5 | Near constant at mare latitudes; matters for polar candidates and night power. |
| 7 | Access | `cos(latitude)` proxy, or user delta-v table | | | 5 | Small: product mass is tiny; plant delivery dominates. |
| 8 | Ice proximity | PSR share within 10 km | 0 | 10% | 0 | Off by default; turn on for the "polar ISRU" preset. |

**Step 3: combine.** `Score = 100 * sum(w_i * s_i) / sum(w_i)`, over sites that pass the gates. A weighted arithmetic mean is the easiest to explain ("35% of the score is grade"). The gates and the `min` inside Terrain stop the worst compensation effects. Option for experts: weighted geometric mean `100 * prod(s_i ^ (w_i / sum w))`, which punishes any weak factor (state it in the methodology).

**Step 4: show it.**
- Weight sliders in a side panel, live recomputation in the Web Worker over the 0.25 deg grids (the product file already plans static Int16 grids and a worker). Sliders snap to 0, 5, 10... and always show the normalized percentages.
- Presets: "Grade only" (w1 = 100), "Balanced" (defaults), "Lander-safe" (terrain 40), "Equatorial harvester" (grade 40, depth 20, terrain 25, comms 15), "Polar ISRU" (ice 25, power 25).
- In each site report: a stacked bar showing each factor's contribution, the raw inputs with units and dataset links, and which gates were checked.
- Encode weights and gates in the URL (`?w=35,15,20,10,10,5,5,0&g=15,10,1,1`) so a shared link reproduces the map; stamp score version and data version on screen and in exports.
- Say plainly that the score ranks places under stated assumptions; it is not a resource estimate in the mining-code sense (no JORC/NI 43-101 style classification is possible without sampling).

### 3.2 Mining scenario calculator: spec

Inputs (defaults and sources):

| Input | Symbol | Default | Range | Source |
|---|---|---|---|---|
| He-3 grade | C | site model value (ppb) | 1 to 50 | science model |
| Mining depth | d | min(regolith thickness, 3 m) | 0.5 to 10 m | [E1, E3]; [D4] |
| Bulk density | rho | 1.66 t/m3 | 1.5 to 1.9 | content/methodology.md; Mark II check [E2] |
| Mode A: area per year | A | 1 km2 | 0.001 to 100 | Mark II [E2] |
| Mode B: plant rate and hours | R, H | 100 t/h, 3,942 h/yr | 10 to 2,000 t/h; 1,000 to 8,000 h | Interlune target [E8]; Mark hours [E1] |
| Number of units | n | 1 | 1 to 500 | |
| Beneficiation mass kept | f_m | 0.45 | 0.2 to 1 (1 = none) | [E2], [E3] |
| He-3 kept with fines | f_He | 0.90 | 0.7 to 1 | [E1], [E2] |
| Extraction mode | | thermal | thermal or mechanical | [E1] |
| Heating temperature | T_set | 700 C | 300 to 900 C | [E1], [E2] |
| Release fraction | eta_r | from curve in 1.2 (0.85 at 700 C) | 0 to 1 | [E1], [E2], [E5] |
| Mechanical release | eta_r | 0.5 (UNCERTAIN, placeholder) | 0 to 0.96 | [E1] simulant result |
| Capture and isotope separation | eta_c | 0.90 | 0.5 to 1 | UNCERTAIN; calibrated to Mark II |
| Inlet temperature | T_in | 30 C | -150 to 100 C | [E1] |
| Heat capacity | cp | 0.78 kJ/(kg K) | 0.6 to 1.0 | [DERIVED from E1] |
| Heat recuperation | eps | 0.85 | 0 to 0.95 | [E1], [E2] |
| Electricity per tonne excavated | e_el | 0.28 kWh/t | 0.1 to 2 | [DERIVED from E3] |
| Energy source | | solar thermal (day only) | solar thermal, PV, fission | [E1]; fission gives night hours |
| Price | p | from market file (estimate band, per liter) | user | market file section 1.4 |
| Liters per kg | | 7,430 L/kg | fixed | market file unit note |
| Delivered mass per unit (optional) | m_u | 10 t per 1,258 t/h, scaled linearly (UNCERTAIN) | user | [E3] |
| Delivery cost (optional) | c_d | user input, no default shown as fact | | press quotes of USD 0.5 to 1M/kg delivered [E9, SECONDARY] |

Formulas (all DERIVED; show them under an "How this is calculated" toggle):
```
M_ex   = A * 1e6 * d * rho                       [t/yr]   (mode A)
M_ex   = n * R * H                               [t/yr]   (mode B)
A      = M_ex / (rho * d * 1e6)                  [km2/yr] (mode B)
M_proc = f_m * M_ex                              [t/yr heated]
eta    = f_He * eta_r(T_set) * eta_c
He3    = M_ex * 1000 * C * 1e-9 * eta            [kg/yr]
He3_L  = He3 * 7430                              [L/yr]
Q_th   = M_proc * 1000 * cp * (T_set - T_in) * (1 - eps) / 3.6e6   [MWh_th/yr]  (0 if mechanical)
P_th   = Q_th / H                                [MW_th while running]
E_el   = M_ex * e_el / 1000                      [MWh_e/yr]
Gas_i  = He3 * k_i, k = {H2 6100, He4 3100, H2O 3300, CO 1900, CO2 1700, CH4 1600, N2 500}  [kg/yr]
Value  = He3_L * p_low .. He3_L * p_high         [USD/yr]
Solar collector area (thermal) = P_th * 1e6 / (1361 * eta_opt), eta_opt default 0.9 (UNCERTAIN)
```
Checks to ship as unit tests: Mark II inputs (1,258 t/h, 3,942 h, 10 ppb, defaults) must give ~34 kg/yr, ~48 GWh_th/yr, ~1 km2/yr, and the by-product tonnages of section 1.5 at 20 ppb.

Outputs on screen: kg/yr and L/yr of He-3; tonnes moved and km2 per year (with a to-scale square drawn on the globe); thermal MWh/yr and MW; electric MWh/yr; by-product table; value range with the price date and source; "units needed for 1 kg/yr and 1 t/yr"; a sensitivity strip showing which input moves the result most (grade and eta dominate).

Copy rule: the calculator states "scenario under assumptions", never "reserve" or "will produce".

---

## 4. How a small open project can credibly join the field

### 4.1 Open data release practice

- **License:** CC BY 4.0 for data and maps, a permissive code license (MIT or Apache-2.0) for the pipeline. NASA PDS inputs are public domain with credit requested (already in pipeline/sources.py). JAXA-derived inputs (Kaguya MI) follow JAXA's data policy; keep their credit lines.
- **Versioned DOI:** connect the GitHub repo to Zenodo so every tagged release (for example `model-v1.0.0`) gets a version DOI under one concept DOI. The Brown regolith map does exactly this (GitHub repo plus Zenodo DOI 10.5281/zenodo.18829373) [D4]; copy that pattern.
- **What a release contains:** GeoTIFF/COG grids (He-3 central, low, high; inputs resampled), a CSV of sample calibration points with citations, the model code at that tag, a `CITATION.cff`, a data card (inputs, versions, resolution, known limits), and a changelog of how numbers moved between versions.
- **Reproducibility:** one command rebuilds every grid from the public inputs (`python -m pipeline`), checksums of inputs, pinned versions. Professionals trust what they can rerun.
- **Formats professionals expect:** COG GeoTIFF in the IAU 2015 Moon frame (IAU:30100; the product file already plans this), plus a PDS4-style label later if we submit to a PDS annex (UNCERTAIN path; PDS accepts higher-level user products via some nodes).

### 4.2 Getting cited

| Venue | Date | Deadline | What to submit | Label |
|---|---|---|---|---|
| LPSC 2027 (58th), The Woodlands TX, hybrid | 2027-03-15 to 19 | **2027-01-05**, 11:59 pm CT (17 days from today) | Two-page abstract: "An open, versioned He-3 resource atlas of the Moon with transparent prospect scoring". Feasible only if model v1 is frozen early January. | SECONDARY (official page returned 403; dates from search of it and aggregators) |
| LEAG annual meeting | 2026 edition was 2026-09-15 to 17 at Purdue; abstracts were due 2026-08-09 (oral) and 08-14 (poster) | expect a similar ~August 2027 deadline (UNCERTAIN) | Poster on site scoring for ISRU and He-3 | VERIFIED for 2026 (Purdue page via search) |
| Space Resources Roundtable (Colorado School of Mines) | usually early June (UNCERTAIN) | usually spring (UNCERTAIN) | Calculator and site-score talk; this is the ISRU industry crowd | UNCERTAIN |
| ASCE Earth & Space | biennial; 2027 is folded into ASCE2027 per an ASCE infographic; ASCE2027 abstracts were due 2026-03-04 | missed for 2027; target the next edition (~2028) | Engineering paper on the scenario calculator | SECONDARY / UNCERTAIN |
| arXiv astro-ph.EP | any time | n/a | Methods paper with the DOI of the data release. First-time submitters need an endorsement from an established arXiv author in the category. | VERIFIED (arXiv policy, well known) |
| Journals | any time | n/a | Data paper in Planetary Science Journal or Earth and Space Science (AGU, accepts data/software papers), or Acta Astronautica for the engineering side (UNCERTAIN fit) | UNCERTAIN |

Cheap credibility moves: cite and credit every input dataset by name on each map; invite one or two named scientists to review the methodology before the paper; keep a public "errata and changes" page.

### 4.3 Ground truth: update the model as missions report

Mission dates are in the market file (section 4); here is what each would let us update.

| Source | What it measures | How Helunar uses it |
|---|---|---|
| Interlune multispectral camera on Astrolab FLIP, Griffin-1 (~2027-01, Nobile region) | Ti and maturity proxies at rover scale | Check our TiO2/maturity inputs against surface truth at the south pole; record as a validation point |
| Magna Petra MSOLO mass spectrometer, ispace Mission 3 (~2027, UNCERTAIN) | He-3 directly | First in-situ He-3 value since Apollo: add to the calibration table, refit k |
| Interlune Prospect payload, CLPS 2028 | He-3 measurement and extraction demo | Directly updates release fraction and eta defaults in the calculator |
| Chang'e-5 and Chang'e-6 sample papers (published and ongoing) | He-3 in returned soils, including far side | Calibration points (science agent) |
| Chang'e-7 (2027) | Polar volatiles, regolith | Polar He retention question; regolith properties |
| PRIME-1 (IM-2, 2025) | Drill and mass spectrometer at the south pole; lander tipped, limited data | Little He-3 value; cite if papers appear |
| Chandrayaan-3 (2023) ChaSTE thermal probe, and later Chandrayaan/LUPEX | Near-surface temperature and thermal properties; LUPEX water | Thermal and regolith priors at high latitude |
| New instrument ideas | e.g. RF atomic magnetometer claiming 5 ppb detection on 200 g in 5 min (Kominis and Kosmas, arXiv 2506.12386) [G1, VERIFIED abstract] | Track; candidate low-cost prospecting payload |

Practice: each ground-truth event triggers a model release (new DOI) with a short note "what changed and why", and the site report shows "nearest measurement" and its date.

### 4.4 Groups and people to contact

| Who | Why | Label |
|---|---|---|
| Aaron D. S. Olson, NASA Kennedy Space Center (Swamp Works) | Author of the 2021 He-3 mining review and the agitation-release experiments | VERIFIED [E1] |
| UW-Madison Fusion Technology Institute (G. L. Kulcinski, J. F. Santarius; Mark series heritage) | Original He-3 resource and miner work; archive at fti.neep.wisc.edu | VERIFIED [E1, E3] |
| Lunar Surface Innovation Consortium (LSIC), JHU APL: https://lsic.jhuapl.edu/ | NASA-funded ISRU and excavation community with working groups; best venue to show the calculator | VERIFIED (site up) |
| Colorado School of Mines Space Resources program | Space Resources Roundtable host; ISRU engineering | UNCERTAIN (names not checked) |
| Wenzhe Fa (Peking University) | Chang'e microwave regolith thickness and He-3 inventory | SECONDARY |
| Andrea Rajšić (Brown University) | New open regolith thickness map with an open contribution model | VERIFIED [D4] |
| Erwan Mazarico, Michael K. Barker (NASA GSFC PGDA) | Illumination, Earth visibility, polar DEM products | VERIFIED [D5] |
| Aussel, Bickel and co-authors | Global boulder map | SECONDARY [D3] |
| Peña-Asensio, Sánchez-Lozano | Multi-criteria site selection template | VERIFIED [S1] |
| Companies: Interlune, Magna Petra, Black Moon Energy, Lunar Helium-3 Mining | Potential users of an independent atlas; possible data partners | market file section 3 |

Approach: share the open release and ask for methodology review, not for money or endorsement.

### 4.5 Data products professionals could pay for later (not now)

1. Site dossiers: high-resolution prospect reports for a named area (59 m or 5 m terrain, boulder counts, thermal, comms, uncertainty), as PDF plus GIS bundle.
2. Custom scoring runs with a client's own engine parameters and thresholds (private weights, private gates).
3. A data API and bulk tiles with an SLA and version pinning for mission-planning tools.
4. Ground-truth update alerts: "your site's grade moved" when a mission publishes.
5. Independent assessment for investors and insurers: grade uncertainty, site risk, scenario economics with sources. Independence is the value; keep the open atlas free so the paid work is trusted.
6. Integration of company prospecting data under NDA, with an opt-in public summary.

None of these should appear in v1 (decision log: no monetization yet).

---

## 5. Open questions and risks

1. Release fraction at 600 C is interpolated; find the Pepin 1970 or Gibson 1971 curve in full text before showing a curve.
2. The overall recovery in the Mark II (stated 80% vs implied 67%) is inconsistent; we use 0.69 and show 0.6 to 0.8.
3. Mechanical (agitation/crushing) release on real regolith is unmeasured; keep its default flagged.
4. Interlune harvester mass, power and kg/yr are unpublished; show only the 100 t/h design target.
5. LPSC 2027 deadline 2027-01-05 is close; decide now whether to submit.
6. Heat capacity source (Hemingway 1973) is from memory; verify.
7. Zenodo boulder record and the LPSC page returned 403 to automated fetch; verify by hand.

---

## 6. Sources

Engineering and extraction
- [E1] Olson, A. D. S. (2021). Lunar Helium-3: Mining Concepts, Extraction Research, and Potential ISRU Synergies. AIAA ASCEND 2021. NASA KSC. https://ntrs.nasa.gov/citations/20210022801 (PDF: https://ntrs.nasa.gov/api/citations/20210022801/downloads/AIAA%20ASCEND%202021%20Paper_211018.pdf). Read in full.
- [E2] Sviatoslavsky, I. N. (1992). Lunar He-3 Mining: Improvements on the Design of the UW Mark II Lunar Miner. WCSAR-TR-AR3-9201-2, University of Wisconsin. https://fti.neep.wisc.edu/fti.neep.wisc.edu/pdf/wcsar9201-2.pdf. Read in full.
- [E3] Gajda, M. E. (2006). A Lunar Volatiles Miner. M.S. thesis, UWFDM-1304, University of Wisconsin. https://fti.neep.wisc.edu/fti.neep.wisc.edu/pdf/fdm1304.pdf. Read relevant chapters.
- [E5] Song, H. et al. (2021). Theoretical Study on Thermal Release of Helium-3 in Lunar Ilmenite. Minerals 11(3), 319. https://www.mdpi.com/2075-163X/11/3/319
- [E6] Matar, S. (2020). Energy Analysis of Extracting Helium-3 from the Moon. M.S. thesis, Politecnico di Torino. https://webthesis.biblio.polito.it/17228/1/tesi.pdf
- [E7] Carrier, W. D. (1973). Lunar soil grain size distribution. The Moon 6. NASA record: https://ntrs.nasa.gov/citations/19740027286
- [E8] Space.com (2025-05). Moon mining machine: Interlune unveils helium-3 harvester prototype. https://www.space.com/astronomy/moon/moon-mining-machine-interlune-unveils-helium-3-harvester-prototype-photo ; Equipment World: https://www.equipmentworld.com/technology/article/15746296/vermeer-helps-build-interlune-lunar-excavator-to-harvest-helium3
- [E9] Button, K. (2026-07-29). Drawn by helium-3, lunar mining companies prepare for initial missions. Aerospace America. https://aerospaceamerica.aiaa.org/drawn-by-helium-3-lunar-mining-companies-prepare-for-initial-missions/
- [E10] Potter, N. (2024-03-25). Interlune Aims to Mine the Moon for Helium-3. IEEE Spectrum. https://spectrum.ieee.org/moon-mining ; SpaceNews quote via search (UNCERTAIN).

Site selection and datasets
- [S1] Peña-Asensio, E., Neira-Acosta, A.-S., Sánchez-Lozano, J. M. (2024). Evaluating potential landing sites for the Artemis III mission using a multi-criteria decision making approach. Acta Astronautica. https://arxiv.org/abs/2406.19863
- [S2] NASA (2024-10). NASA provides update on Artemis III Moon landing regions. https://www.nasa.gov/news-release/nasa-provides-update-on-artemis-iii-moon-landing-regions/ ; LPSC 2026 update: https://ntrs.nasa.gov/citations/20250011660
- [S3] Whitley, R., Martinez, R. (2016). Options for Staging Orbits in Cislunar Space. IEEE Aerospace Conference. https://ntrs.nasa.gov/citations/20160003079
- [D1] SLDEM2015 (Barker et al. 2016): https://pgda.gsfc.nasa.gov/products/54 ; slope and azimuth: https://pgda.gsfc.nasa.gov/products/67
- [D2] Bandfield, J. L. et al. (2011). Lunar surface rock abundance and regolith fines temperatures derived from LRO Diviner Radiometer data. JGR 116, E00H02. Data: https://pds-geosciences.wustl.edu/lro/urn-nasa-pds-lro_diviner_derived1/data_derived_gdr_l3/
- [D3] Aussel, B. et al. (2025). Global Lunar Boulder Map From LRO NAC Optical Images Using Deep Learning. JGR Planets. Data: https://zenodo.org/records/15520275
- [D4] Rajšić, A. et al. (2026). Planetary Science Journal, doi:10.3847/PSJ/ae7a6f. Brown news 2026-07-14: https://www.brown.edu/news/2026-07-14/moon-regolith ; code and data: https://github.com/mattjsquared/lunar-surface-regolith
- [D5] Mazarico, E. et al. (2011). Illumination conditions of the lunar polar regions using LOLA topography. Icarus 211, 1066-1081, doi:10.1016/j.icarus.2010.10.030. Data: https://pgda.gsfc.nasa.gov/products/69 ; Barker et al. polar DEMs: https://pgda.gsfc.nasa.gov/products/78 , https://pgda.gsfc.nasa.gov/products/90
- [D6] Williams, J.-P., Paige, D. A., Greenhagen, B. T., Sefton-Nash, E. (2017). The global surface temperatures of the Moon as measured by Diviner. Icarus 283, 300-325, doi:10.1016/j.icarus.2016.08.012. Data: https://www.diviner.ucla.edu/data

Field and venues
- [G1] Kominis, I. K., Kosmas, C. (2025). Prospecting for lunar 3He with a radio-frequency atomic magnetometer. https://arxiv.org/abs/2506.12386
- LPSC 2027: https://www.hou.usra.edu/meetings/lpsc2027/ (abstract deadline 2027-01-05 per search of the page)
- LEAG 2026: https://www.purdue.edu/science/events/science/2026/leag-annual-meeting-2026.html
- LSIC: https://lsic.jhuapl.edu/
