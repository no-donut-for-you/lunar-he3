---
id: faq
title: "Questions people ask"
lang: en
status: draft
updated: 2026-12-22
# Source ids match story.md and methodology.md; extra sources for this page are listed below.
questions:
  - id: what-is-it
    q: "What is helium-3?"
    a: >
      A light, rare form of helium. Ordinary helium has two neutrons; helium-3
      has one. On Earth it is so rare that most of the supply is made as a
      by-product of tritium, a radioactive gas that slowly turns into helium-3.
    sources: [S9]

  - id: why-moon
    q: "Why is there helium-3 on the Moon and so little on Earth?"
    a: >
      The Sun's wind carries helium-3. Earth's air and magnetic field keep that
      wind off the ground, and any helium that reaches our air slowly escapes to
      space. The Moon has no air and no global magnetic field, so for billions of
      years the wind has pressed helium-3 into its dust.
    sources: [S1]

  - id: how-much
    q: "How much is there?"
    a: >
      Our central estimate is about {{t.central}} tonnes in the top 3 meters of
      the Moon, between {{maxLat}}° north and {{maxLat}}° south. Our low and
      high maps add up to about {{t.low}} and {{t.high}} tonnes. Other reasonable ways to fit the formula to the same soils give higher totals, up to {{t.rangeHi}} tonnes. About {{highland}}% of our total is in low-titanium soil, mostly highlands, where the estimate rests on soils from {{fitSites}} Apollo sites. Above {{maxLat}}°
      we give no estimate. Published estimates for the whole Moon range from
      about 650,000 to about 2.5 million tonnes, mainly because studies assume
      different soil depths. Helium-3 is spread very thin: a cubic meter of soil at
      the average measured in samples, about 4 ppb, holds about 0.007 grams
      (0.004 grams per tonne).
    sources: [M1, S1, S2, S5, S23]

  - id: how-sure
    q: "How sure are you about the map?"
    a: >
      Less sure than the test scores suggest, and we show that. We test the
      map on soil from {{fitN}} landing sites, all on the near side, against
      the average of the soils measured at each site. With each site left out of the fit in turn, the map is off there by about {{looB1}} ppb. A blind guess, the
      average of the other sites, would be off by about {{looGuess}} ppb. At
      Chang'e-6, a Chinese sample we kept out of the fit, the map is off by
      {{e.ce6}} ppb. At Chang'e-5 two published measurements disagree (3.7 and
      11.2 ppb), so we do not score it yet. The 11.2 and the Chang'e-6 value
      come from the same laboratory, so a problem with one could be a problem
      with both. The range held all {{cov.calN}} landing sites and Chang'e-6,
      but the titanium maps were trained on the same soils, and nine sites
      cannot show how often a range holds. Read it as a likely span, not a
      certainty. Above {{maxLat}}° latitude the map shows nothing.
    sources: [M1, S23, S32, S46, S49]

  - id: where-best
    q: "Where are the best places?"
    a: >
      The dark lava plains rich in titanium, especially Mare Tranquillitatis
      and Oceanus Procellarum on the near side. Our model puts their median at about {{med.proc0}} to {{med.tranq0}} ppb; an older published model
      gives more than 20 ppb. The one soil measured in western
      Procellarum, from Chang'e-5, gave 3.7 ppb in one study and 11.2 ppb in
      another. Our map follows titanium alone. The team that measured the one
      far-side soil so far (Chang'e-6) reports that its helium goes with its
      ilmenite. We read their numbers as showing no bonus from the extra solar
      wind the far side gets, and the far side has few titanium-rich plains. The poles
      are an open question.
    sources: [M1, S5, S7, S32, S49, S46]

  - id: worth-mining
    q: "Is it worth mining?"
    a: >
      No one knows yet. In 2023 the US Geological Survey classed lunar helium-3
      as an "inferred unrecoverable resource": it is probably there, but the
      technology to recover it does not exist and is not expected within 30
      years. Helium-3 sells for a very high price because it is scarce, and some
      buyers have signed early deals. Quantity is not the question: the world
      uses a few kilograms a year, and the Moon's top 3 meters hold hundreds of
      thousands of tonnes. What matters is the cost of each gram. Even in the
      richest plains you would dig about {{dig.tranq}} tonnes for one gram at
      our median grade. One machine digging 100 tonnes an hour in daylight would
      make only about 2 kilograms a year there. Whether that can pay has not
      been shown.
    sources: [S60, S61, S22, E1, M1, S40]

  - id: price
    q: "How much is it worth?"
    a: >
      There is no public market price. Industry reports, and the amount the press gives for the largest signed deal, point to about 2,000 to 3,000 US dollars per
      liter of gas at standard temperature and pressure. One kilogram is about
      7,400 to 7,500 liters, so that is about 15,000 to 22,000 dollars per gram,
      or 15 to 22 million dollars per kilogram. The US Department of Energy,
      which sells helium-3, publishes no price per liter. In May 2025 it agreed
      to buy 3 liters from Interlune at about the market price of the time,
      without saying what that price was. Interlune, a company that plans to
      mine and sell it, puts the price at about 20 million dollars per kilogram,
      which is about 2,700 dollars per liter; that figure is its own. These are
      estimates and company claims, not market data.
    sources: [S16, S17]

  - id: power-earth
    q: "Could it power the Earth?"
    a: >
      Not any time soon, and maybe never. It would need a type of fusion reactor
      that does not exist yet, with fuel about three to five times hotter than
      the one most fusion projects use (deuterium and tritium). Test machines
      have fused helium-3, but none has made more energy than it used. One
      review found that supplying just a tenth of the electricity the world is
      expected to use in 2040 would mean digging up about 500 square kilometers
      a year if the soil held 20 ppb. At the {{med.proc0}} to {{med.tranq0}} ppb
      of the richest plains on our map it would be about {{km2.tranq}} to
      {{km2.proc}} square kilometers a year.
    sources: [S1, S59, S62, M1, E1]

  - id: clean
    q: "Is helium-3 fusion clean?"
    a: >
      Cleaner than some options, but not perfectly clean. The main reaction
      makes no neutrons, which are what make reactor parts radioactive. But some
      side reactions between deuterium atoms cannot be avoided, and those do
      make neutrons.
    sources: [S1]

  - id: uses-today
    q: "What is it used for today?"
    a: >
      Mostly for cooling and detecting. Special refrigerators use it to reach a
      tiny fraction of a degree above absolute zero, which many quantum
      computers and physics experiments need. Each one holds about 5 to 40
      liters. It is also used in neutron detectors for security and research,
      and in some medical lung scans.
    sources: [S9, S14, S22b]

  - id: legal
    q: "Is it legal to mine the Moon?"
    a: >
      It is unsettled. The 1967 Outer Space Treaty says no country can claim the
      Moon, but it does not clearly say whether companies may take and sell
      resources. A 1979 treaty calls Moon resources the common heritage of
      mankind, but few countries joined it. The United States, Luxembourg and
      Japan have laws that let companies own what they collect, and the United
      Arab Emirates regulates it by permit. The Artemis Accords, signed by 79
      countries, say that taking resources is not by itself a claim to
      territory; China and Russia have not signed. A United Nations group is
      writing voluntary principles and aims to agree on them in 2027.
    sources: [S18, S19, S19b, S20, S23b, S23c]

  - id: who
    q: "Who is trying to get it?"
    a: >
      The startup Interlune has signed deals to sell helium-3, one of them for 3 liters to the US Department of Energy by April 2029. Its first deliveries may be
      helium-3 separated from helium on Earth. It plans to send a camera to the
      Moon on the Griffin-1 lander (no earlier than January 2027) and a small
      extraction test in 2028. The camera reads titanium and soil age, not
      helium itself, and it lands near the south pole, where our map is empty.
      Black Moon Energy says the US Department of Energy signed in March 2026 to
      buy from it too. Magna Petra plans to measure helium-3 with a NASA
      instrument on an ispace lander, now Mission 4 or later (about 2029).
      Chinese scientists study it in Chang'e-5 soil. Nobody has mined any on the Moon yet.
    sources: [S21, S21b, S24b, S25b, S26b, S48]

  - id: harm
    q: "Would mining damage the Moon?"
    a: >
      It would churn up large areas of surface soil, which also hold a record of
      the Sun's history. Dust thrown up by machines and landers could disturb other missions and damage historic places such as the Apollo landing sites.
      Apollo 11 landed inside the richest plain on our map. NASA has published
      advice on keeping away from those sites, but no binding international rule
      requires it. International radio rules do protect the far side, for radio
      astronomy.
    sources: [S27b, S27c]

  - id: other-gases
    q: "Would you get anything else out of the soil?"
    a: >
      Yes, and far more of it. For each kilogram of helium-3, heating the soil
      also releases about 6 tonnes of hydrogen, 3 tonnes of ordinary helium and
      3 tonnes of water, plus some carbon and nitrogen gases. On the Moon those
      could be more useful than the helium-3 itself, for example as rocket fuel.
    sources: [S22]

  - id: data
    q: "Where does your data come from, and can I use it?"
    a: >
      From published science: lab results on Apollo and Luna samples, and maps
      made from lunar orbiters by NASA, JAXA and others. Every layer links to
      its sources and to our method page. Our maps and data can be downloaded
      and reused under a Creative Commons Attribution license, as long as you
      credit us and the original missions.
    sources: [M1]
---

# Sources

Ids M1, E1, S1, S2, S3, S5, S9, S10, S22, S23, S25, S48 and S59 to S62 are listed in story.md; S4, S6, S8, S12 to S14, S24 and S26 to S53 in methodology.md. Additional sources for this page:

- **S7** Johnson, J. R., Swindle, T. D. and Lucey, P. G. (1999). *Geophysical Research Letters* 26(3), 385 to 388. https://doi.org/10.1029/1998GL900305 (highest values in far side maria and high-Ti near side maria).
- **S16** Interlune press release (2025-05-07). US Department of Energy buys helium-3 from Interlune. https://www.interlune.space/press-release/u-s-department-of-energy-buys-helium-3-from-u-s-space-resources-company-interlune-in-historic-agreement ; price of 20 million dollars per kilogram, an Interlune statement (CEO Rob Meyerson to SpaceNews, reported by heise, 2025-01-28): https://heise.de/en/news/Interlune-Helium-3-from-the-moon-for-quantum-computers-on-Earth-10259748.html . 20 million ÷ 7,430 liters per kg is about 2,700 dollars per liter.
- **S17** Bulk price, about 2,000 to 3,000 dollars per liter, rounded from these: 1,900 to 2,600 dollars per liter (PostQuantum, 2026-05-23), https://postquantum.com/building-quantum-computers/quantum-cryogenic-infrastructure-helium3/ ; 2,000 to 2,500 dollars per liter (Pulsar Helium, citing the US DOE Isotope Program as its source, undated, read 2026-12-19), https://pulsarhelium.com/he-hub/about-he/ ; about 2,500 dollars per liter (Edelgas Group, CIM Magazine, 2025-09-25), https://magazine.cim.org/en/news/2025/mining-the-moon-s-helium-en/ ; press values for the Bluefors deal (over 300 million dollars for at most 100,000 liters, same article) come to at least about 3,000 dollars per liter; the DOE Isotope Program publishes no price per liter (read 2026-12-20), https://www.isotopes.gov/Supply-and-Demand-of-Helium-3 ; DOE agreed in May 2025 to buy 3 liters from Interlune "at approximately today's commercial market price", price not disclosed (Inside Outer Space, 2026-03-19), https://www.leonarddavid.com/?p=48064 . Liters of gas at standard temperature and pressure, about 7,400 to 7,500 per kilogram. Labeled "estimate".
- **S18** Outer Space Treaty (1967), Article II. United Nations Office for Outer Space Affairs. https://www.unoosa.org/oosa/en/ourwork/spacelaw/treaties/outerspacetreaty.html
- **S19** US Commercial Space Launch Competitiveness Act, Public Law 114-90 (2015), Title IV, 51 U.S.C. 51303. https://www.congress.gov/bill/114th-congress/house-bill/2262
- **S19b** Luxembourg, law of 20 July 2017 on the exploration and use of space resources: https://space-agency.public.lu/en/agency/legal-framework/law_space_resources_english_translation.html . Japan, Act 83 of 2021 on space resources: the holder of a permit owns what it extracts under the approved plan. United Arab Emirates, Federal Decree-Law 46 of 2023, which replaced Federal Law 12 of 2019: space activities need a permit from the UAE Space Agency. https://uaelegislation.gov.ae/en/legislations/2129
- **S20** NASA, Artemis Accords. https://www.nasa.gov/artemis-accords/ (79 signatories per a NASA release dated 2026-12-13).
- **S21** Interlune deals: DOE Isotope Program, 3 liters by April 2029 (2025-05-07); Maybell Quantum, thousands of liters a year in 2029 to 2035 (2025-05-07); Bluefors, up to 10,000 liters a year in 2028 to 2037 (2025-09-16). https://www.interlune.space/press-release/interlune-announces-maybell-quantum-as-first-commercial-customer-to-buy-helium-3
- **S21b** Black Moon Energy (2026-03-18), its own announcement of a contract with the US Department of Energy: https://blackmoon.energy/press-releases/black-moon-energy-signs-contract-with-department-of-energy-for-purchase-of-lunar-helium-3/
- **S22b** Congressional Research Service (2011). The helium-3 shortage: supply, demand, and options for Congress, R41419 (medical lung imaging, neutron detectors). https://www.everycrsreport.com/files/20111006_R41419_7303f1d7c70786db47dd2aa18ba24f7a85e9c23d.html
- **S23b** Moon Agreement (1979). United Nations Office for Outer Space Affairs. https://www.unoosa.org/oosa/en/ourwork/spacelaw/treaties/moon-agreement.html (about 17 parties; the US, China and Russia are not among them).
- **S23c** Ünüvar, G. (2026-09-25). Space resources and the anatomy of consensus at COPUOS. Opinio Juris. https://opiniojuris.org/2026/09/25/space-resources-and-the-anatomy-of-consensus-at-copuos/ (draft principles of the United Nations working group, not binding, consensus aimed for 2027).
- **S24b** Interlune multispectral camera on the Astrolab FLIP rover, Astrobotic Griffin-1 (2025-08-05): https://www.astrolab.space/2025/08/05/interlune-to-fly-multispectral-camera-on-astrolab-flip-rover-to-measure-helium-3-on-the-moon/ ; NASA-funded Interlune payload on a 2028 commercial lander (2026-05-04): https://www.interlune.space/press-release/interlune-awarded-6-9-million-contract-from-nasa-for-lunar-resource-development. Griffin-1 is planned no earlier than January 2027 (NASA and Voyager, late 2026, via Wikipedia, read 2026-12-19): https://en.wikipedia.org/wiki/Griffin_Mission_One
- **S25b** Magna Petra and ispace: NASA's MSOLO mass spectrometer on an ispace micro-rover to measure helium-3 (2025-10-03), https://ispace-inc.com/wp-content/uploads/2025/10/20251003-MagnaPetra_ispace.pdf ; moved from Mission 3 to Mission 4 or later, planned for 2029 (ispace earnings call, 2026-08-12), https://stockanalysis.com/quote/tyo/9348/transcripts/669940-q1-26-27/
- **S26b** Chinese Academy of Sciences (2026-07-24), press coverage. Helium-3 trapped in bubbles in Chang'e-5 soil; the study is S13 in the methodology. https://english.cas.cn/newsroom/cas-in-media/202607/t20260729_1179339.shtml
- **S27b** NASA (2011). NASA's recommendations to space-faring entities: how to protect and preserve the historic and scientific value of U.S. government lunar artifacts. https://www.nasa.gov/pdf/617743main_NASA-USG_LUNAR_HISTORIC_SITES_RevA-508.pdf
- **S27c** International Telecommunication Union (2026-08). Cosmology from the Moon in a radio-quiet environment. https://www.itu.int/hub/2026/08/cosmology-from-the-moon-in-a-radio-quiet-environment/ (Radio Regulations 22.22 to 22.25: the shielded zone of the Moon).
