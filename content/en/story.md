---
id: story
title: "Helium-3 on the Moon: the story in nine steps"
lang: en
status: draft
updated: 2026-12-22
# view.layer: he3 | tio2 | basemap | illumination. view.zoom: 1 (whole globe) to 2.4 (closest).
# lat/lon are camera targets in degrees, east positive.
chapters:
  - id: sun-to-soil
    title: "From the Sun to the soil"
    claim: "For billions of years, the Sun has fed helium into the Moon's dust."
    lead: "The solar wind hits the bare Moon and gets stuck in its dust. About 1 in 2,400 of its helium atoms is the rare light form, helium-3."
    keyLabel: "Helium-3 for each helium-4 atom, solar wind"
    view: { layer: basemap, lat: 0, lon: 0, zoom: 1 }
    figure:
      value: "about 1 in 2,400"
      label: "Helium-3 atoms for each helium-4 atom in the solar wind (published values: 1 in 2,200 to 1 in 2,700)"
      sources: [S3, S50, S1]
    key:
      short: "1 in 2,400"
      kind: measured
      format: "1 in {n}"
      rangeCaption: "Published values, measured by spacecraft"
      range: { low: 2200, central: 2400, high: 2700, min: 2000, max: 2800 }
    body: >
      The Sun blows a thin stream of particles into space, called the solar wind.
      Earth's air and magnetic field keep it away from our ground. The Moon has
      neither, so the particles hit its surface directly and get stuck in the dust,
      a little at a time, for billions of years. Most are hydrogen. A few percent
      are helium, and a tiny share of that helium is the rare light form,
      helium-3.

  - id: why-titanium
    title: "Why titanium matters"
    claim: "One dark mineral holds the helium best."
    lead: "Ilmenite, a mineral rich in titanium, holds far more helium than other common Moon minerals. One study puts it at 10 to 100 times more. Satellites map titanium from orbit, so we can estimate helium-3 where no one has landed."
    keyLabel: "Helium in ilmenite compared with other minerals, one published estimate"
    view: { layer: tio2, lat: 8.5, lon: 31.4, zoom: 2 }
    figure:
      value: "10 to 100 times"
      label: "How much more helium the mineral ilmenite holds than other common Moon minerals. One published estimate: we found no laboratory test behind it"
      sources: [S25, S2, M1]
    key:
      short: "10 to 100×"
      kind: modelled
    map: { site: tranquillitatis, layer: tio2 }
    body: >
      Not all Moon dust holds helium equally well. A dark, titanium-rich mineral
      called ilmenite keeps it far better than other minerals do. So soils made from
      titanium-rich lava tend to hold the most helium-3. Satellites can map
      titanium from orbit, which lets us estimate helium-3 in places no one has
      visited. Even so, helium-3 is very rare: about 4 parts per billion in an
      average soil sample. The Moon's surface as a whole is nearer 2 to 3 on our
      map, because most of it is pale highland with little titanium.

  - id: old-soil
    title: "Old soil holds more"
    claim: "The longer soil sits in the solar wind, the more it holds."
    lead: "Old soil has collected helium for longer than fresh rock from young craters. Small impacts mix it down through the top few meters."
    keyLabel: "Depth with about the same gas, Apollo drill cores"
    view: { layer: basemap, lat: 9.6, lon: -20.1, zoom: 2.2 }
    figure:
      value: "2 to 3 m"
      label: "Depth over which Apollo drill cores show roughly the same amount of solar wind gas. That is as deep as Apollo drilled"
      sources: [S1, S2, M1]
    key:
      short: "2 to 3 m"
      kind: measured
    map: { at: "9.6,-20.1", layer: basemap, label: "Copernicus crater" }
    body: >
      The longer a patch of soil has sat in the solar wind, the more helium it
      has collected. Scientists call this maturity. Around young craters, like Copernicus here, lies fresh rock thrown out by the impact. It looks bright because it has not been exposed for long. Small meteorites keep stirring the top layer, which
      mixes the helium down through the first few meters. Our map does not use
      soil age: when we added it to an earlier version, the map missed by more
      in our tests.

  - id: best-spots
    title: "Where the best spots are"
    claim: "The richest plains hold about {{med.proc0}} to {{med.tranq0}} parts per billion."
    lead: "Two dark, titanium-rich plains on the near side stand out: the Sea of Tranquility and the Ocean of Storms. These are our estimates, and the range at each point is wider."
    keyLabel: "Median on the richest plains"
    view: { layer: he3, lat: 15, lon: -20, zoom: 1.4 }
    figure:
      value: "about {{med.proc0}} to {{med.tranq0}} ppb"
      label: "Median of our central estimate on the richest titanium plains (western Oceanus Procellarum, Mare Tranquillitatis); the range at each point is wider. The one soil measured in western Procellarum, Chang'e-5, gave 3.7 ppb in one study and 11.2 ppb in another"
      sources: [M1, S1, S5, S23, S32, S49, S46]
    key:
      short: "{{med.proc0}} to {{med.tranq0}} ppb"
      note: "The middle of our estimate on the richest plains. The range at each point is wider."
      kind: modelled
      ref: "site:Apollo 11"
      format: "{n} ppb"
      rangeCaption: "At the Apollo 11 site: our range, and the soil measured there"
      measured: "Apollo 11 soil"
    map: { site: procellarum }
    body: >
      Follow the titanium and two dark plains stand out on the near side: Mare
      Tranquillitatis, where Apollo 11 landed, and the huge Oceanus Procellarum.
      Our map estimates helium-3 from titanium alone, as seen by Japan's Kaguya spacecraft. Since {{model}} it has been tested against the
      average of the soils measured at each landing site, which for most Apollo
      sites is lower than the values used before. That, and newer titanium maps,
      make the plains come out lower than in earlier versions. The team that
      measured the one far-side soil so far, from Chang'e-6, reports that its
      helium goes with its ilmenite, and the measured value falls inside our
      range. The far side has few titanium-rich plains: its highlands come out
      at about {{med.far}} ppb. One limit remains: the landing sites the map is
      tested on lie within 27° of the equator. Chang'e-6, at about 42° south, is
      the only check we can score beyond that, and nothing tests the map closer to the poles.

  - id: how-much
    title: "How much is there"
    claim: "About {{t.central}} tonnes, spread very thin."
    lead: "This is our central estimate for the helium-3 in the top 3 meters of the Moon, between {{maxLat}}° north and {{maxLat}}° south. On the two richest plains, a square kilometer dug 3 meters deep holds only about {{kg.proc}} to {{kg.tranq}} kilograms."
    keyLabel: "Helium-3, Moon below {{maxLat}}°"
    view: { layer: he3, lat: 0, lon: 0, zoom: 1 }
    figure:
      value: "about {{kg.proc}} to {{kg.tranq}} kg per km²"
      label: "Helium-3 in the top 3 m of the two richest plains, at {{med.proc0}} to {{med.tranq0}} ppb (our medians). It would be 100 kg only if older estimates of 20 ppb were right"
      sources: [M1, S1, S5, S23, S25, S61, E1]
    key:
      kind: modelled
      ref: inventory
      format: "{n} t"
      unit: "t"
      marks: [{ value: 650000, kind: published, label: "Fa & Jin" }, { value: 2470000, kind: published, label: "Slyuta" }]
    map: { site: tranquillitatis }
    body: >
      Our central estimate is about {{t.central}} tonnes of helium-3 in the top
      3 meters of the Moon, between {{maxLat}}° north and {{maxLat}}° south. Our
      low and high maps add up to about {{t.low}} and {{t.high}} tonnes. Other reasonable ways to fit the formula to the same soils give higher totals, up to {{t.rangeHi}} tonnes. About {{highland}}% of our total sits in low-titanium soil, mostly highlands, where the estimate rests on a fit to
      soils from only {{fitSites}} Apollo sites. Published estimates for the
      whole Moon range from about 650,000 to about 2.5 million tonnes. They differ this much mainly because the studies assume different soil depths and densities, and different helium amounts in the highlands. Either way, helium-3 is spread very thin. On the two richest plains, a square kilometer of
      land, dug 3 meters deep, holds only about {{kg.proc}} to {{kg.tranq}}
      kilograms of helium-3. The world uses a few kilograms a year, so quantity
      is not the question. What matters is the cost of each gram.

  - id: getting-it-out
    title: "How you would get it out"
    claim: "About {{dig.tranq}} tonnes of soil for one gram."
    lead: "You would scoop up loose soil, heat it to about 700 °C and catch the gas that comes out. The hard part is the scale: huge amounts of soil for a tiny yield."
    keyLabel: "Soil to dig for 1 gram of helium-3"
    view: { layer: he3, lat: 8.5, lon: 31.4, zoom: 2.4 }
    figure:
      value: "about {{dig.tranq}} tonnes"
      label: "Soil to dig for 1 gram of helium-3 at {{med.tranq0}} ppb, our median on the best plains, with realistic recovery (about 72 tonnes at 20 ppb)"
      sources: [M1, S22, S34, E1]
    key:
      short: "{{dig.tranq}} t of soil"
      kind: modelled
    map: { site: tranquillitatis }
    body: >
      Helium-3 does not sit in pockets you can drill. You would scoop up loose
      soil, sieve out the finest dust, and heat it to about 700 °C. That frees
      80 to 90% of the trapped helium-3. Shaking the soil may free much of the
      gas without heat, but so far that has been shown only with artificial
      Moon soil. Then you separate the helium-3 from far larger amounts of
      hydrogen and ordinary helium. The hard part is scale: machines
      would have to dig and heat huge amounts of soil for a very small yield.

  - id: who-wants-it
    title: "Who wants it and why"
    claim: "Buyers have signed for helium-3 before anyone has mined any on the Moon."
    lead: "Today the demand comes from super-cold refrigerators for quantum computers and labs, not from power plants. The United States makes available only thousands of liters a year, and the whole world perhaps 22,000 to 30,000."
    keyLabel: "Agreed purchase, Bluefors from Interlune"
    view: { layer: basemap, lat: 15, lon: -20, zoom: 1.2 }
    figure:
      value: "up to 10,000 liters a year"
      label: "Helium-3 that cooling maker Bluefors agreed to buy from Interlune, 2028 to 2037 (about 1.35 kg a year)"
      sources: [S10, S9, S48, S61]
    key:
      short: "up to 10,000 L a year"
      kind: claimed
    map: { site: procellarum }
    body: >
      Today the demand is not for power plants. It comes from super-cold
      refrigerators used in quantum computers and physics labs, and from
      radiation detectors. On Earth, helium-3 comes mostly from the slow decay of tritium. The United States makes available only thousands of liters a year,
      and the whole world perhaps 22,000 to 30,000. So a few buyers have signed
      deals for helium-3 from the Moon, before anyone has mined any there. Interlune, the seller in most of these deals, says its first deliveries
      may be helium-3 separated from helium on Earth.

  - id: fusion-power
    title: "Could it power the Earth?"
    claim: "A possible fuel for a reactor nobody has built."
    lead: "Helium-3 fusion would make little radioactive waste, but no machine has made more energy from it than it used. A tenth of the world's electricity in 2040 would mean digging more than a thousand square kilometers a year."
    keyLabel: "Area of our richest soil to dig each year for 10% of world electricity in 2040"
    view: { layer: he3, lat: 15, lon: -20, zoom: 1.4 }
    figure:
      value: "about {{km2.tranq}} to {{km2.proc}} km² a year"
      label: "Soil to dig, 3 m deep, to make 10% of the world's expected electricity in 2040, at the {{med.proc0}} to {{med.tranq0}} ppb of the richest plains on our map. A 2015 review gives 500 km² a year for soil with 20 ppb"
      sources: [M1, S1, S59, S62, E1]
    key:
      short: "over 1,000 km² a year"
      kind: modelled
    map: { site: procellarum }
    body: >
      In theory, helium-3 could fuel a kind of fusion that makes little
      radioactive waste. One gram could release as much heat as burning about 24
      tonnes of coal. Test machines have fused it, but none has made more energy
      than it used, and the fuel must be about three to five times hotter than
      the one most fusion projects use (deuterium and tritium). Supplying a
      tenth of the electricity the world is expected to use in 2040 would mean
      digging up more than a thousand square kilometers every year at the grades
      on our map.

  - id: unknowns
    title: "What we still don't know"
    claim: "The map is tested on soil from only {{fitN}} places."
    lead: "When each site was left out of the fit in turn, the range held all {{cov.calN}}, but nine sites cannot prove how often it holds. The poles and the richest spots have never been sampled."
    keyLabel: "Landing sites the map is tested on"
    view: { layer: illumination, lat: -89.9, lon: 0, zoom: 2 }
    figure:
      value: "9 sites"
      label: "Apollo and Luna landing sites with measured helium-3 that our map is tested on, all on the near side. The formula itself is fitted on soils from {{fitSites}} Apollo sites"
      sources: [M1, S23, S32, S46, S49, S60]
    key:
      short: "9 sites"
      kind: measured
      ref: "site:Chang'e-5"
      format: "{n} ppb"
      rangeCaption: "At Chang'e-5, a site the map was not fitted on: our range, and two measured soils"
      measured: "Li 2023"
      marks: [{ value: 11.2, kind: measured, label: "Zhang 2024" }]
    map: { site: shackleton, layer: illumination }
    body: >
      Our map is an estimate tested on soil from just {{fitN}} places. With each one left out of the fit in turn, the map is off there by about {{looB1}} ppb, and the range held all {{cov.calN}}. That sounds better than it is:
      the titanium maps were trained on the same soils, and nine places
      cannot show how often the range holds. At Chang'e-6, a soil we kept
      out, the map is off by {{e.ce6}} ppb. At Chang'e-5 two studies
      disagree (3.7 and 11.2 ppb), so we do not score it yet. The richest
      spots on the map have never been sampled. Some helium may have leaked
      from samples on the way to Earth, so real values could be higher. The
      titanium maps we use end at {{maxLat}}° latitude, and nobody knows how
      much helium the very cold poles keep, so the map shows nothing beyond
      that. And no one has yet shown that mining helium-3 can pay. In 2023 the US
      Geological Survey classed lunar helium-3 as an "inferred unrecoverable
      resource": it is probably there, but the technology to recover it does
      not exist and is not expected within 30 years.
---

# Sources

Each chapter's `sources` list covers its figure and every number in its body.

- **M1** Helunar model {{model}}. See "How the map is made" for the formula, inputs, calibration on {{fitSoils}} soils from {{fitSites}} Apollo sites, the tests at {{fitN}} landing sites and the range. Medians: Mare Tranquillitatis {{med.tranq}} ppb, western Oceanus Procellarum {{med.proc}} ppb, far-side highlands {{med.far}} ppb; total in the top 3 m of the Moon below {{maxLat}}° latitude, at 1,660 kg/m³, about {{t.central}} t central ({{t.rangeLo}} to {{t.rangeHi}} t across the defensible relations), {{t.low}} t low and {{t.high}} t high; about {{highland}}% of the central total in low-titanium (mostly highland) cells. The low total leans on a {{floor}} ppb floor, the lowest station mean measured ({{floorShare}}% of the low total; {{t.lowNoFloor}} t without it). Leave-one-site-out tests on bulk-soil means: {{cov.cal}} of {{cov.calN}} landing sites inside the range, and Chang'e-6 inside; error {{looB}} ppb; Chang'e-5 not scored while its two published values disagree.
- **S1** Crawford, I. A. (2015). Lunar resources: a review. *Progress in Physical Geography* 39(2), 137 to 167. https://doi.org/10.1177/0309133314567585. Used for: a gas profile in drill cores that stays constant down to 2 to 3 m, the depth Apollo reached; about 0.10 g/m² for the richest maria (2 × 10⁸ kg over 2 million km² at 3 m); 500 km² a year for 10% of projected 2040 world electricity (40,000 TWh) at 50% efficiency, from soil with 20 ppb; solar wind He/H about 0.04; possible loss of helium from the samples of up to 40%.
- **S2** Fegley, B. and Swindle, T. D. (1993). Lunar volatiles: implications for lunar resource utilization. In *Resources of Near-Earth Space*, University of Arizona Press. Cited through S1. Average 4.2 ± 3.4 ppb in Apollo and Luna soils (Ding et al. 2023 give an Apollo average of 3.59 ppb).
- **S3** Coplan, Ogilvie, Bochsler and Geiss. The relative abundance of ³He⁺⁺ in the solar wind. ISEE-3 spacecraft data, 1978 to 1981: solar wind ³He/⁴He about 4.3 × 10⁻⁴, in agreement with the Apollo foil measurements. NASA technical report: https://ntrs.nasa.gov/citations/19840005043. Ulysses data give about 3.75 × 10⁻⁴; Chang'e-5 soil gives 4.02 × 10⁻⁴ (S32 in the methodology).
- **S5** Fa, W. and Jin, Y.-Q. (2007). Quantitative estimation of helium-3 spatial distribution in the lunar regolith layer. *Icarus* 190, 15 to 23. https://doi.org/10.1016/j.icarus.2007.03.014. More than 20 ppb in Mare Tranquillitatis and Oceanus Procellarum; global total about 6.5 × 10⁸ kg.
- **S9** US Department of Energy Isotope Program. Supply and demand of helium-3. https://www.isotopes.gov/Supply-and-Demand-of-Helium-3 ("thousands of liters" made available a year, from tritium decay).
- **S10** Bluefors press release (2025-09-16). Bluefors to source helium-3 from the Moon with Interlune. https://bluefors.com/news/bluefors-to-source-helium-3-from-the-moon-with-interlune-to-power-next-phase-of-quantum-industry-growth/. 10,000 liters is about 1.35 kg at 7,430 liters per kg.
- **S22** Olson, A. D. S. (2021). Lunar helium-3: mining concepts, extraction research, and potential ISRU synergies. NASA KSC, AIAA ASCEND 2021. https://ntrs.nasa.gov/citations/20210022801. 1 g of ³He from 75 t mined at 20 ppb (Wisconsin Mark III); release with temperature; 70 to 96% of implanted ⁴He released from artificial Moon soil at room temperature by keeping it moving.
- **S34** Sviatoslavsky, I. N. (1992). Lunar He-3 mining: improvements on the design of the UW Mark II lunar miner. WCSAR-TR-AR3-9201-2, University of Wisconsin. https://fti.neep.wisc.edu/fti.neep.wisc.edu/pdf/wcsar9201-2.pdf. 80 to 90% of ³He released at 700 °C (Gibson 1971).
- **S50** Heber, V. S. et al. (2009). Noble gas composition of the solar wind as collected by the Genesis mission. *Geochimica et Cosmochimica Acta* 73, 7414 to 7432. https://doi.org/10.1016/j.gca.2009.09.013. Solar wind ³He/⁴He (4.64 ± 0.09) × 10⁻⁴, about 1 in 2,200.
- **S23** Slyuta, E. N., Abdrakhimov, A. M. and Galimov, E. M. (2007). LPSC XXXVIII, abstract 2175. https://www.lpi.usra.edu/meetings/lpsc2007/pdf/2175.pdf. Site helium-3 values for Apollo 11, 12, 14, 15, 16, 17 and Luna 16, 20, 24; global total about 2.47 million t.
- **S32** Li, J., Li, Z., Huang, Z. et al. (2023). *Communications Earth & Environment* 4, 278. https://doi.org/10.1038/s43247-023-00937-9. Chang'e-5 soil: 3.74 ppb of ³He, our arithmetic from the published ⁴He and isotope ratio, where the map reads {{s.ce5.c}} ppb.
- **S49** Zhang, X., Su, F., Avice, G., Stuart, F. M. et al. (2024). *Earth and Planetary Science Letters* 637, 118725. https://doi.org/10.1016/j.epsl.2024.118725. A second Chang'e-5 soil, measured the same way on a different scoop: 11.2 ppb of ³He, our arithmetic. It comes from the same laboratory as the Chang'e-6 value (S46).
- **S46** Zhang, X.-H., Su, F., Li, Y.-J. et al. (2026). *Nature Geoscience* 19, 887 to 892. https://doi.org/10.1038/s41561-026-02042-w. Chang'e-6 soil: 4.42 ppb of ³He from the published ⁴He and ³He/⁴He ({{s.ce6.m}} ppb as scored), where the map reads {{s.ce6.c}} ppb ({{s.ce6.lo}} to {{s.ce6.hi}}); its authors report a crucial role for ilmenite in how much helium the soil holds. That the far side shows no bonus from extra solar wind is our reading, and the ppb value is our arithmetic.
- **S48** GeekWire (2026). Interlune's Cold Capture: first helium-3 shipments likely to come from helium on Earth. https://www.geekwire.com/2026/interlune-helium-3-cold-capture-moon/
- **S25** Ding, C. et al. (2023). *IEEE JSTARS* 16, 2764 to 2776. https://doi.org/10.1109/JSTARS.2023.3253499. States that ilmenite retains 10 to 100 times more helium than pyroxene, olivine or plagioclase; it did not measure this, and we found no laboratory source for the number. Also 0.083 to 0.114 g/m² at the Chang'e-3 site.
- **S59** Jacquinot, J. and Sadler, G. J. (1992). D-³He fusion in the Joint European Torus tokamak: recent experimental results. *Fusion Technology* 21(4), 2254 to 2264. https://www.ans.org/pubs/journals/fst/article-29719/. 140 kW of fusion power from deuterium and helium-3, about 1% of the power used to heat the fuel.
- **S60** Keszthelyi, L. P. et al. (2023). US Geological Survey Circular 1507, on classifying resources in space. https://pubs.usgs.gov/circ/1507/cir1507.pdf. Page 9 calls lunar ³He an "inferred unrecoverable resource"; page 5 defines unrecoverable: the technology does not exist and is not likely to within 30 years.
- **S61** World supply of helium-3, about 22,000 to 30,000 liters a year, about 3 to 4 kg. Industry reports; neither names a primary source. Lowy Institute (2025-09-24), https://www.lowyinstitute.org/the-interpreter/real-battle-moon-s-resources-here-earth ; PostQuantum (2026-05-23), https://postquantum.com/building-quantum-computers/quantum-cryogenic-infrastructure-helium3/
- **S62** Wurzel, S. E. and Hsu, S. C. (2022). Progress toward fusion energy breakeven and gain as measured against the Lawson criterion. https://arxiv.org/abs/2105.10954. Table III: the triple product a reactor needs is lowest at 14 keV for D-T and at 63 to 68 keV for D-³He.
- **E1** Our arithmetic, from our own engineering notes: soil to dig = 1 g ÷ (C × 10⁻⁹ × 0.69), with 0.69 the overall recovery (90% of the helium kept with the fine dust, 85% released at 700 °C, 90% captured). That gives about {{dig.tranq}} t at {{med.tranq0}} ppb and 72 t at 20 ppb, consistent with S22. Helium-3 per km² to 3 m = C × 10⁻⁹ × 1,660 kg/m³ × 3 m × 10⁶ m², about 5 kg per ppb: about {{kg.proc}} kg at {{med.proc}} ppb, {{kg.tranq}} kg at {{med.tranq}} ppb, 100 kg at 20 ppb. Area to dig for a tenth of world electricity in 2040: the 500 km² a year of S1 at 20 ppb, scaled to our medians, is about {{km2.tranq}} km² at {{med.tranq}} ppb and {{km2.proc}} km² at {{med.proc}} ppb. One gram of ³He releases about 163 MWh of heat in D-³He fusion (18.35 MeV per reaction); coal at about 24 MJ/kg gives the same heat from about 24 t. "About three to five times hotter": D-T fusion works best near 20 keV and D-³He near 60 keV in a NASA report (https://ntrs.nasa.gov/api/citations/19930004797/downloads/19930004797.pdf), and near 14 and 63 to 68 keV in S62.
