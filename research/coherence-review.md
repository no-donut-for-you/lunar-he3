# Coherence review: Helunar as a whole (2026-12-19)

Reviewer stance: planetary scientist plus product strategist, skeptical. Read: decisions/log.md, content/en/*.md, web/src/i18n/locales/en.json, web/src/data/market.json, data/grids/manifest.json (identical to web/public and release copy), data/release/lha-1.1/README.md and CHANGELOG.md, pipeline/release_docs/. Pages read live on localhost:4380: /en/ (story), /en/atlas/ (Places, panel and full report for Mare Tranquillitatis), /en/market/, /en/learn/about/, /en/learn/data/; pt-br and ja spot-checked (story, FAQ, method, market, about). WebSearch checks for the market claims are listed at the end.

## 1. Consistency check

Agrees everywhere I looked (en, pt-br, ja): model id LHA-1.1; total 423,327 t (manifest `layers.he3.inventory`), shown as "about 420,000 t" (story, FAQ) and "about 423,000 t" (method, M1); medians 11.33 / 10.27 / 1.6 ppb shown as 11.3 / 10.3 / 1.6; LOO RMSE 3.34 (manifest `he3Model.fit.A.looRmse`, method, glossary, README, CHANGELOG); 1,660 kg/m3 and 1.66 t/m3; recovery 0.69 (= 0.9 x 0.85 x 0.9, web/src/atlas/he3.ts:2, method section 10, story E1); price 2,000 to 2,700 USD/L (market.json `price.current`, FAQ, report); 7,430 L/kg; 9-site validation table in method section 5 matches manifest `layers.he3.validation` to one decimal. I recomputed the derived numbers and they hold: 130 t per g at 11 ppb, 72 t at 20 ppb, about 5 kg per km2 per ppb, 163 MWh per g, 24 t of coal, 34 kg/yr for Mark II, 2.7 kg/yr for one 100 t/h machine at 10 ppb, 1.35 kg for 10,000 L.

Mismatches found:

| # | Where | Says | Should agree with |
|---|---|---|---|
| C1 | pipeline/release_docs/README.md:55, data/release/lha-1.1/README.md:67, and the README inside helunar-lha-1.1.zip | "Apollo 11's measured 15.1 ppb lies above the range shown at that site" | manifest validation: high 15.16, so inside; method line 136, 177, FAQ "how-sure": inside, at the very top |
| C2 | Atlas place panel vs Places list vs full report, Mare Tranquillitatis | Places list "11 ppb"; panel "9.7 ppb, 5 to 13.4", TiO2 6.5 wt%, height -915 m; report TiO2 7.5 wt%, height -1,024 m, 3,900 t (= 11 ppb area mean) | One place, three numbers, none labelled "at this point" vs "average over 150 km". decisions/log.md:56 says places show the area mean; the panel does not |
| C3 | content/en/methodology.md:207 and 213 to 218 (Access factor, Access column in presets) | Access, weight 5 | Cut per decisions/log.md:53 and absent from web/src/atlas/score.ts; live report shows weights 47/27/13/13, i.e. Access gone |
| C4 | decisions/log.md:50 | "shielding 0.65 ... R2 0.57, RMSE 2.51, LOO 3.45 ... Global ~602,000 t" | Shipped LHA-1.1: s = 0.77 (0.65 is the near-side fluence, not s), R2 0.612, RMSE 2.368, LOO 3.34, 423,327 t |
| C5 | web/src/i18n/locales/en.json:427 vs :136 | Mark II "1980s" vs "Wisconsin miner assumptions from the 1990s" | Method cites Sviatoslavsky 1992 (S34); pick one ("1990s") |
| C6 | About page citation vs Data page citation | "Helunar (2026). Lunar helium-3 atlas, model LHA-1.1. https://helunar.com/en/" vs "Helunar contributors (2026). Helunar lunar helium-3 atlas, version LHA-1.1 [data set]. https://helunar.com/en/learn/data/" | One citation string (and CITATION.cff) everywhere |
| C7 | Atlas legend vs model | Legend "titanium from NASA LRO camera maps (Sato et al. 2017)" (en.json:73) | LHA-1.1 uses Lunar Prospector below 2.5 wt% and above 70 deg; credit both |
| C8 | About page "Data credits" (web/src/data/credits.json) | No Lunar Prospector GRS, no Mazarico illumination | README sources table credits Prettyman 2006 and Mazarico 2011; LP is a core He-3 input |
| C9 | Story ch. 9, FAQ "how-sure", method line 18 and 157 | "off by about 2.4 ppb on average" | That is in-sample RMSE (2.37); out-of-sample is 3.34. Not wrong, but the headline uses the flattering number |

No mismatch in pt-br or ja for the numbers above (pt-br "420 mil toneladas", "11,3", "3,34"; ja "42万トン", "42万3,000"). The C1, C3, C7, C8 issues are locale-independent and so exist in every language.

## 2. Science sense

Honest overall. Ranges everywhere, "not constrained" above 70 deg, extrapolation flag above 18 ppb, no dollar value per site, sample-loss caveat, grain-size caveat, glass-vs-ilmenite caveat. The method page is the strongest piece and would survive a LEAG audience. Points a lunar scientist would push on:

1. **"All 9 inside the range" is weak evidence and is said too proudly.** The range is widened by the LOO error of the same 9 points, so in-range coverage is close to guaranteed by construction, and Apollo 11 sits inside by 0.06 ppb (15.10 vs 15.16). Say "the range was built to cover the 9 sites" instead of presenting coverage as validation (method 18, 177; FAQ how-sure).
2. **The fluence term makes the fit worse and is still central.** Method line 51 admits LOO 2.68 ppb with no shielding vs 3.34 with s = 0.77, and B (Ti only) beats A. Keeping A on physics grounds is defensible, but then the far-side claim ("The far side gets more solar wind in our model", story ch. 4, FAQ where-best) rests on an input the data reject. Keep the hedge and add "the samples prefer less shielding".
3. **Aristarchus is a contradiction on screen.** Places lists Aristarchus plateau at 7.4 ppb (higher than Apollo 17 valley 5.9 and Mare Crisium 5.9), while its blurb (en.json:314) says "Fresh soil holds little helium-3", and it is filed under HIGHLANDS. The plateau is a pyroclastic dark mantle: high-Ti glass, which method limitation 3 says holds helium poorly. Either flag it as a known model failure case or change the blurb and category.
4. **Hero line overclaims.** "The Sun has been filling the Moon with a rare fuel for four billion years." Chapter 8 then says no reactor has run on it. Call it "a rare gas" in the hero.
5. **Fusion framing on the market page is incomplete.** Helion's D-He3 concept plans to breed its own He-3 from D-D reactions, so it is not demand for lunar He-3. Say so in demand "fusion" (market.json `demand.fusion`) and on the Helion card.
6. **500 km2 a year (story ch. 8, FAQ power-earth) is a floor.** It uses Crawford's 0.10 g/m2 (about 20 ppb) and no recovery. At our own 11 ppb median and 0.69 recovery it is about 1,300 km2 a year. The body says "hundreds", the figure says 500; show "500 to 1,300 km2" or footnote the assumption.
7. **"One of the richer spots on the Moon" (en.json:100) at 9.7 ppb with range 5 to 13.4.** The range overlaps half the maria. Fine as a category label, but pair it with the range rank ("richer, but unsampled").
8. **Report "Could come out under a paper design: 2,700 t" for a 150 km circle.** Arithmetically right (3,900 x 0.69) but reads like a regional reserve. Show per-km2 or per-machine-year beside it, and say it assumes digging the whole 70,000 km2.
9. **Prospect score is compressed and flattered.** Grade ramps 3 to 30 ppb (method 201) while the map tops out near 22 ppb, so the best mare on the Moon scores 30/100 on grade; "Flat" and "Direct view of Earth" score 100 almost everywhere on the near-side maria, so a 57 "Good" is mostly terrain and geometry. Ramp grade to 3 to 18 ppb (the extrapolation line) and explain that Depth and Rocks have no layer yet (always "Not included yet").
10. Nothing laughable. Recovery 0.69 is correctly marked as a chain calibrated to Mark II, prices are labelled estimates, and no fusion timeline is promised.

## 3. Product sense

- **One story, mostly.** Story to Atlas to Market is a clear path for the public, and the "For professionals" block in the report is the right single-depth design. Learn is five pages (method, glossary, FAQ, about, data); FAQ repeats story chapters 5, 6, 8, 9 almost word for word. Acceptable for search, but the FAQ should link to the chapter instead of re-stating numbers (one fewer place for drift).
- **The positioning is invisible.** "Join the He-3 race without a rocket" (decisions/log.md, Positioning) appears nowhere: not on the home hero, not on About ("Helium-3 is becoming a real market" is the only gesture), not on the Market page. A professional cannot tell that Helunar is the open reference that will be updated as Griffin-1 / Interlune / Chang'e-7 report. Missing pieces: a "ground-truth log" or "what would change this map" section, a GitHub/Zenodo link, and a contact (About: "Contact address coming at launch").
- **Market page does not connect back to the map.** It never says where Interlune would dig, or links Places to deals (e.g. Griffin-1 target near Nobile, outside our He-3 map). One sentence and a link would close the loop.
- **Supply list ordering misleads.** "US natural gas (potential) 26,000 L/yr", a 2011 hypothetical, is the first and biggest bar above actual supply (8,000 L/yr). Put actual supply first, potential last, visually distinct.
- **Duplicate Interlune funding items.** Timeline has "Jan 2026 Interlune SAFE round (Unconfirmed)" and "Aug 31, 2026 Interlune raises 5 million dollars": likely one round. Merge.
- "Every number has a source and a date" (market lead) is not true for 12 of 52 sources with `date: null` in market.json (e.g. pulsar-about-he3, postquantum-cryo, both price sources). Add access dates.

## 4. Market page, checked against December 2026 reporting

| Claim on page | Check | Verdict |
|---|---|---|
| DOE Isotope Program buys 3 L from Interlune, delivery by April 2029, near market price, signed 2025-05-07 | Matches Interlune/DOE coverage (manufacturing.net, GeekWire 2025) | Accurate |
| Maybell: thousands of liters a year 2029 to 2035, first commercial customer | Matches coverage | Accurate |
| Bluefors: up to 10,000 L/yr 2028 to 2037, 2025-09-16, over 300 M USD per press | Bluefors release 2025-09-16; 300 M is press only, correctly labelled | Accurate. But GeekWire 2026 reports Interlune's first shipments will likely come from Earth helium via Cold Capture, so "helium-3 from the Moon" deliveries in 2028 are not implied. Add this to the Bluefors and story ch. 7 wording |
| NASA 6.9 M USD SBIR Phase III, 18 months, 2028 CLPS flight, 2026-05-04 | Interlune release, Satnews, GeekWire 2026 | Accurate |
| Price 2,000 to 2,700 USD/L; Interlune 20 M USD/kg = about 2,690/L | 2026 sources cluster 2,000 to 2,500/L; Interlune's 20 M/kg confirmed; one source says purified dilution-fridge grade is far higher | Fair. The 2,700 top is an interested party's figure; say so on the price card, keep "Unconfirmed" |
| Griffin-1 "Jan 2027" | Latest I found: Astrolab (May 2026) "late 2026", Spaceflight Now Q4 2026, no fixed date | Plausible slip but undated on page; cite a dated source for Jan 2027 or say "not before 2027" |
| Artemis Accords 79 countries, Kazakhstan, 2026-12-13 | NASA release and press 2026-12-13 | Accurate |

## Must-fix (ranked)

1. **Place panel vs Places list vs report disagree** (C2). Atlas panel for a named place must show the area mean the list and report use, or label the panel value "at the center point". Files: the panel component in web/src/atlas/ui (panel uses point query), web/src/i18n/locales/*.json `panel`.
2. **Release README contradicts the site on Apollo 11** (C1). pipeline/release_docs/README.md:55: replace with "Apollo 11's measured 15.1 ppb sits at the very top of the range shown at that site (15.2)". Rebuild the release so data/release/lha-1.1/README.md and the zip (and SHA256SUMS) match.
3. **Method documents a cut factor** (C3). content/*/methodology.md section 9: delete the Access row and the Access column of the presets table, and state that Depth (no regolith layer) and Rocks (no rock layer) are not yet included, so Balanced currently uses Grade 35, Terrain 20, Confidence 10, Earth 10 (47/27/13/13).
4. **Lunar Prospector missing from credits and legend** (C7, C8). Add "Lunar Prospector GRS TiO2, Prettyman et al. 2006, NASA PDS" and "LOLA illumination, Mazarico et al. 2011" to web/src/data/credits.json; en.json:73 `he3Inputs` (and all locales): "titanium from NASA LRO camera maps (Sato et al. 2017) and Lunar Prospector (Prettyman et al. 2006)".
5. **Aristarchus contradiction** (science 3). en.json:311 to 315 (all locales) and web/src/data/sites.json: move Aristarchus out of HIGHLANDS (kind "volcanic"), and change the blurb to say the map likely overestimates it because its titanium is in glass, which holds helium poorly (method limitation 3).
6. **Hero "rare fuel"** (science 4). en.json `home.title` or equivalent hero string, all locales: "a rare gas".
7. **Decision log stale** (C4). decisions/log.md:50: correct to s 0.77, near-side fluence 0.65, R2 0.612, RMSE 2.368, LOO 3.34, 423,327 t, so the next agent does not reintroduce 602,000 t.
8. **Bluefors / Maybell "from the Moon" wording** (market 3). Story ch. 7 body ("signed deals for helium-3 from the Moon"), market.json `contracts`, `companies.bluefors`: add "Interlune says first deliveries may come from Earth helium (Cold Capture)" with the GeekWire 2026 source.

## Should-fix

- Lead with the out-of-sample error: "about 3.3 ppb at a site the model was not tuned on" in story ch. 9, FAQ how-sure, method short version (C9).
- Reframe "all 9 inside the range" as "the range is built to cover the 9 sites" (science 1).
- Prospect grade ramp 3 to 18 ppb (methodology section 9, web/src/atlas/score.ts); show "Not included yet" factors greyed, not hidden (science 9).
- Story ch. 8 figure: "500 to 1,300 km2 a year" with the 11 ppb, 0.69 recovery case in E1 (science 6).
- Report: put kg per km2 and "assumes digging the whole circle" next to "Could come out under a paper design" (science 8).
- Market: fusion demand note that Helion plans to breed its own He-3 (science 5); supply list actual-first, potential last; merge the two Interlune SAFE entries; add access dates to the 12 undated sources; dated source for Griffin-1 Jan 2027; mark the 2,700 USD/L top as Interlune's figure.
- One citation string across About, Data and CITATION.cff (C6); avoid citing helunar.com until the domain is owned (decisions/log.md says unregistered).
- en.json:427 "1980s" to "1990s" (C5).
- Make the positioning visible: one line on the home hero or About ("An open, versioned He-3 reference that anyone in the race can use, updated as missions report"), plus a "What would change this map" block on the method page (Griffin-1 camera, Interlune 2028 payload, Chang'e-5/6 He-3 values), a GitHub/Zenodo link, and a real contact before launch.
- FAQ answers that repeat story numbers should link to the chapter instead of restating them.
- Market page: one link from each mission or deal to the atlas place it concerns.

## Verdict

1. The numbers are unusually consistent across 8 locales, method, glossary, manifest and CHANGELOG; the real breaks are the release README on Apollo 11, the place panel showing a point value next to area means, and a method section that still documents a cut factor.
2. The science is honestly hedged and would pass a specialist read, with two soft spots: "all 9 inside the range" is near-circular, and Aristarchus exposes the glass limitation on screen.
3. The market page is current and correctly dated on DOE, Maybell, Bluefors, NASA and the Accords; it needs the Earth-first Cold Capture caveat and dates on its price sources.
4. Product structure is clear for the public, but the "join the race without a rocket" positioning and the professional on-ramp (repo, DOI, contact, ground-truth log) are not visible yet.
5. Fix the 8 must-fix items, rebuild the release, then it is ready for an outside expert read.

Sources used for section 4: [Bluefors release](https://bluefors.com/news/bluefors-to-source-helium-3-from-the-moon-with-interlune-to-power-next-phase-of-quantum-industry-growth/), [Quantum Insider on Bluefors](https://thequantuminsider.com/2025/09/17/bluefors-enters-deal-to-secure-lunar-helium-3-supply-from-interlune/), [GeekWire 2025 DOE/Maybell](https://www.geekwire.com/2025/interlune-moon-mining-vermeer-maybell-quantum-doe/), [manufacturing.net DOE](https://www.manufacturing.net/technology/news/22940633/doe-buys-helium3-harvested-from-the-moon), [GeekWire 2026 Cold Capture](https://www.geekwire.com/2026/interlune-helium-3-cold-capture-moon/), [Interlune NASA award](https://www.interlune.space/press-release/interlune-awarded-6-9-million-contract-from-nasa-for-lunar-resource-development), [Satnews](https://satnews.com/2026/05/04/interlune-secures-6-9-million-nasa-contract-for-lunar-resource-extraction/), [Astrolab May 2026](https://www.businesswire.com/news/home/20260515665819/en/), [Spaceflight Now Griffin-1](https://spaceflightnow.com/2025/10/28/astrobotic-delays-griffin-1-moon-mission-to-net-july-2026/), [NASA Kazakhstan Accords](https://nasa.gov/news-release/kazakhstan-joins-artemis-accords-as-nasa-reaches-record-signing-year), [CIM Magazine price](https://magazine.cim.org/en/news/2025/mining-the-moon-s-helium-en/), [Pulsar Helium about He-3](https://pulsarhelium.com/plsr-3he-discovery/about-3he/), [PostQuantum lunar He-3](https://postquantum.com/quantum-systems-integration/lunar-helium-3-moon-mining/).
