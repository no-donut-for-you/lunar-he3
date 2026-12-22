---
id: glossary
title: "Glossary"
lang: en
status: draft
updated: 2026-12-22
# Each term: `plain` is shown by default; `science` is the optional "for scientists" line.
# Source ids refer to the source lists in story.md, methodology.md and faq.md.
terms:
  - term: "Helium-3 (He-3, ³He)"
    plain: "A light, rare form of helium with one neutron instead of two."
    science: "Stable isotope with 2 protons and 1 neutron, molar mass 3.016 g/mol; about 7,430 liters of gas at standard conditions per kilogram."

  - term: "Helium-4 (⁴He)"
    plain: "The ordinary helium found in party balloons, and by far the most common kind."
    science: "In the solar wind, ³He/⁴He is about 3.75 to 4.64 × 10⁻⁴ by number, depending on the measurement; Genesis gives 4.64 × 10⁻⁴ (S3, S50)."

  - term: "Isotope"
    plain: "One of several versions of the same element that differ only in weight."
    science: "Nuclides with the same proton number Z and different neutron number N."

  - term: "Solar wind"
    plain: "A steady stream of charged particles that the Sun blows out into space."
    science: "Mostly protons, with He/H about 0.04 by number; ³He is about 0.002% of solar wind nuclei (S1, S22)."

  - term: "Implantation"
    plain: "How solar wind particles get buried in the outer skin of tiny dust grains."
    science: "Solar wind ions stop in the outer 14 to 32 nm of grains, so fine grains, with more surface per gram, carry most of the gas (S22)."

  - term: "Regolith"
    plain: "The loose layer of dust and broken rock that covers the Moon."
    science: "About 4 to 8 m thick on the maria (4.4 to 8.1 m) and about 10 m in the highlands (S23); a 2026 crater-based map gives about 4 m and 6 m (S39). Mean grain size about 60 µm (S1)."

  - term: "Mare (plural: maria)"
    plain: "A dark, flat plain on the Moon made of old, cooled lava."
    science: "Basaltic lava plains covering about 16% of the lunar surface, mostly on the near side (S12)."

  - term: "Highlands"
    plain: "The bright, older, heavily cratered parts of the Moon."
    science: "Feldspar-rich (anorthositic) crust, low in TiO₂; Apollo 16 highland soils average about {{s.a16.m}} ppb ³He."

  - term: "Ilmenite"
    plain: "A dark mineral made of iron, titanium and oxygen that holds on to helium well."
    science: "FeTiO₃. One published study says it retains 10 to 100 times more implanted He than pyroxene, olivine or plagioclase (S25); we found no laboratory test behind that number. The order of retention is confirmed in Chang'e-5 soil (S32), and the team that measured Chang'e-6 soil reports that ilmenite plays a crucial role in how much helium the soil holds (S46)."

  - term: "Titanium dioxide (TiO₂)"
    plain: "The amount of titanium in the soil, used on our map as a clue to where ilmenite is."
    science: "Weight percent. The helium-3 model uses the mean of two Kaguya Multiband Imager maps (Yang et al. 2023; Zhang et al. 2023), both trained on returned soils; the titanium layer on the map is LROC WAC (Sato et al. 2017). A proxy for ilmenite, not a direct measurement of it."

  - term: "Maturity"
    plain: "How long a patch of soil has been exposed at the surface to the Sun."
    science: "Measured from orbit as the optical maturity index (OMAT; lower means more mature). Shown as context; {{model}} does not use it."

  - term: "Gardening"
    plain: "The slow stirring of the Moon's top layer by small meteorite hits."
    science: "Impact overturn that keeps implanted gases at roughly constant levels through the upper 2 to 3 m (S1, S2)."

  - term: "Magnetotail"
    plain: "The long tail of Earth's magnetic field, which shades the Moon from the solar wind for a few days each month."
    science: "The Moon is inside it for about 4.5 days of each 29.5-day orbit, around full Moon, and still meets the plasma sheet for part of that time (Hapgood 2007, S44). The first LHA-1 version gave the near-side center 0.65 of the far-side fluence; the samples could not confirm this, and the Chang'e-6 soil argues against the extra far-side fluence (S46), so {{model}} has no fluence term."

  - term: "Fluence"
    plain: "The total number of particles that have hit a surface over time."
    science: "Time-integrated flux. The first LHA-1 version used a normalized fluence that falls with cos(latitude) and is lower on the near side; since LHA-1.2 the model has no fluence term."

  - term: "ppb (parts per billion)"
    plain: "A way to count something very rare: 1 ppb means 1 gram in every 1,000 tonnes."
    science: "In this atlas always by mass (ng/g), never by volume or by number of atoms."

  - term: "Inventory"
    plain: "Our estimate of the total helium-3 held in the soil of a given area."
    science: "Concentration × bulk density × depth × area. The atlas uses 1,660 kg/m³ and 3 m, so 1 ppb is about 5 mg per m² (S1, S33). {{model}}, top 3 m, Moon below {{maxLat}}°: about {{t.low}} t low, {{t.central}} t central, {{t.high}} t high; {{t.rangeLo}} to {{t.rangeHi}} t for the central across the defensible relations; about {{highland}}% of the central total in low-titanium (mostly highland) cells; no estimate above {{maxLat}}°."

  - term: "Bulk density"
    plain: "How much a given volume of loose soil weighs, including the air gaps."
    science: "1,660 kg/m³ is the 0 to 60 cm average for lunar regolith (Carrier et al. 1991); density rises with depth (S33)."

  - term: "LHA-1"
    plain: "The name of our helium-3 model, so you always know which version made a map."
    science: "Version {{model}}: C = {{fx.c0}} + {{fx.c1}}·TiO₂, fitted between sites on {{fitSoils}} bulk soils from {{fitSites}} Apollo sites, with Kaguya titanium; leave-one-site-out error {{looB}} ppb at {{fitN}} landing sites, scored on bulk-soil means. The within-site fit ({{fx.r0}} + {{fx.r1}}·TiO₂) is the declared alternative (methodology)."

  - term: "Range"
    plain: "The low and high values we think the true number probably falls between."
    science: "Per cell: the central value plus and minus 1.645 times s, where s combines the spread of site means, the uncertainty of the fitted line, the titanium uncertainty and the gap to the alternative relation; the low end is at least {{floor}} ppb, the lowest station mean measured. Built as a 90% range; nine test sites cannot confirm that it holds 90% of the time."

  - term: "Permanently shadowed region (PSR)"
    plain: "A spot near the poles, usually a crater floor, that sunlight never reaches."
    science: "About 31,000 km² in total (McGovern et al. 2013, via S1), with measured temperatures below 40 K."

  - term: "Cold trap"
    plain: "A place so cold that gases landing there may freeze and stay."
    science: "Whether very volatile helium is retained better in cold polar regolith is not known (S1); the atlas gives no helium-3 estimate above {{maxLat}}° latitude."

  - term: "Remote sensing"
    plain: "Measuring the Moon from orbit with cameras and other instruments instead of touching it."
    science: "Here mainly multispectral reflectance (TiO₂, FeO, maturity) and laser altimetry (elevation, slope, sunlight)."

  - term: "Sample return"
    plain: "A mission that brings real Moon soil back to Earth so labs can measure it."
    science: "Apollo 11 to 17, Luna 16, 20 and 24, Chang'e-5 (2020) and Chang'e-6 (2024, far side). LHA-1 is fitted on soils from the 6 Apollo sites and tested at the 9 Apollo and Luna sites; Chang'e-5 and Chang'e-6 are kept out as checks."

  - term: "Volatiles"
    plain: "Substances that turn into gas easily when heated, such as hydrogen, helium and water."
    science: "Solar wind volatiles in regolith include H, He, C and N; most degas between 300 and 900 °C (S1)."

  - term: "Extraction"
    plain: "Getting the trapped gas out of the soil, usually by heating it."
    science: "About 50% of ³He is released by 500 °C, 80 to 90% at 700 °C and about 95% by 800 °C (S22, S34). Release by crushing or stirring is being studied but is unproven on real lunar soil."

  - term: "Beneficiation"
    plain: "Sieving the soil so you only heat the fine dust, where most of the helium is."
    science: "Keeping grains finer than 50 µm keeps about 45% of the mass and about 90% of the He (S22, S34)."

  - term: "Prospect score"
    plain: "A 0 to 100 rating of how good a place looks for mining, using rules you can change."
    science: "Weighted mean of ramped factors (grade, depth, terrain, ground truth nearby, Earth contact, sunlight) after workable-ground, rock and depth gates; no score where ³He is not estimated, such as above {{maxLat}}° (methodology, section 9). Not validated, and not a resource estimate."

  - term: "Dilution refrigerator"
    plain: "A machine that cools things to a tiny fraction of a degree above absolute zero, using helium-3."
    science: "Uses a ³He/⁴He mixture to reach millikelvin temperatures. Each holds about 5 to 40 liters of ³He, which is recirculated, not used up (S14)."

  - term: "D-He3 fusion"
    plain: "A kind of fusion that joins deuterium (heavy hydrogen) with helium-3 and makes less radioactive waste."
    science: "D + ³He → ⁴He + p + 18.35 MeV, about 163 MWh of heat per gram of ³He. Works best near 60 keV, about 3 to 5 times hotter than D-T, and D-D side reactions still make some neutrons (S1, S62, E1)."

  - term: "Tritium"
    plain: "A radioactive form of hydrogen that slowly turns into helium-3; it is Earth's main source of helium-3."
    science: "Half-life 12.3 years. US ³He is recovered from stored tritium at the Savannah River Site and sold by the DOE Isotope Program (S9)."
---
