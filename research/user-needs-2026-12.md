# Helunar: what the niche needs (research, 2026-12-20)

Question: what would make Helunar used weekly, cited and linked by lunar resource companies, agencies, investors and analysts, researchers, educators and helium-3 buyers?

Method: read research/expert-panel-2026-12-19.md, plus the 2027 dates already in research/market-industry.md and research/prospecting-engineering.md. Web searches and primary pages on 2026-12-20. Tags: **[P]** primary source read, **[S]** secondary or press, **[thin]** little or indirect evidence. I could not open several pages (LPSC 2027 site and GeekWire returned 403, a Springer paper sits behind a login). Those are marked.

## 0. Short answer

1. Nobody in the niche has an open, versioned He-3 reference that can be cited. Policy and press still cite Johnson 1999 and Fa and Jin 2007 directly (Belfer Center explainer, Oct 2026 [P]). A 2026 Chinese review says "no fine-resolution, high-precision map of lunar He-3 distribution exists" (Lu et al. 2026 [P]). A 2026 robotics paper says orbital He-3 estimates have "limited precision, low reliability, and insufficient spatial resolution" (Li et al., arXiv 2606.28746 [P]). So the gap is real. What fills it is citability (DOI, versions, sample table, code), not more resolution.
2. The real weekly hook is the market and mission tracker. It is the only place where He-3 contracts, mission dates and slips sit together with sources. The only rival I found is a newsletter launched Oct 2026 (Mars Mining Weekly Briefing [P]). It carries no He-3 prices or deal data.
3. Companies will not pick sites with Helunar. Interlune, Magna Petra and Black Moon Energy all plan to measure on the ground because orbital proxies are not enough. Helunar can be the public scoreboard that checks their measurements against the models. That is citable and recurs with every mission.
4. Evidence is thin for agencies (no He-3 focus group at LSIC, the LSSW volatiles work is polar) and for He-3 buyers (they buy contracts, not maps). Do not build for them first.

## 1. Does any other public He-3 map or tool exist? (searched carefully)

What I found, as of 2026-12-20:

| Item | What it is | He-3 data | Status |
|---|---|---|---|
| Moon Resource Atlas (jmayes14), https://github.com/jmayes14/moon-resource-atlas, live at https://jmayes14.github.io/moon-resource-atlas/ | Static interactive site: He-3, water ice, rare earths, landers, companies. Research "Done on 19 November 2026" | He-3 layer "built in the browser from published maps", showing "where a resource is most likely, not exact amounts". No source map named on the main page, no download, no license stated | 9 commits, 0 stars [P] |
| Lunar Constraint Map (JeremyK322), https://jeremyk322.github.io/LunarConstraintMap/ | 3D legal/constraint map (Outer Space Treaty, heritage sites). Dataset 2.2.2, 2026-09-06 | A "Helium-3 Regions" layer of circular caps, with no source and no values | 47 commits, 0 stars [P] |
| Lunar-Atlas (banderson777), https://github.com/banderson777/Lunar-Atlas | 3D atlas with TiO2/FeO and polar hydrogen | No He-3 layer. Runs only on localhost | 2 commits [P] |
| He3-Seeker (Li et al., iSpaRo 2026), https://arxiv.org/abs/2606.28746, code at https://github.com/OpenSpace-Lab/He3-Seeker | Robot path planning on a simulated He-3 field made from orbital FeO/TiO2 | Reference field for simulation. Release described as future ("will be publicly accessible"). The search summary mentions a 500 m benchmark map, which I could not confirm on the abstract page | Research code [P] |
| LROC QuickMap, NASA Moon Trek, JMARS, Lunar ODE | General lunar GIS | No He-3 layer found. The QuickMap July 2026 release adds CSV import, GeoTIFF handling and "richer support for instrument data", with nothing on resources (https://www.actgate.com/post/quickmap-client-release---july-2026 [P]). QuickMap imports user GeoTIFFs, so Helunar's he3.tif could be loaded there | [P] |
| Papers with global maps as figures | Johnson et al. 1999, Fa and Jin 2007, Chang'e-1 inventory (Fa and Jin 2010, Sci. Bull., https://link.springer.com/article/10.1007/s11434-010-4198-9) | Figures only. I found no gridded download for any of them | [P] |
| Chinese sources | "Treasure map" of the Moon, Aug 2026 (https://www.news.cn/20260806/4b9a11092e484a22ab85902c897f4e80/c.html): a 1:5M geologic map featuring KREEP, no He-3. CAE review 2026 (https://www.engineering.org.cn/sscae/CN/10.15302/J-SSCAE-2026.02.016): a review, no data | None | [P] |

Conclusion: I found no other public, downloadable, versioned He-3 grid with uncertainty. There are at least two hobby web maps (Nov 2026 and Sep 2026) with He-3 layers that have no sources, no values and no download. That supports the panel's wording ("open, versioned, with error ranges"), not "first map". Also watch: the hobby sites show that people search for this. Helunar should outrank them on "helium-3 moon map", which needs the static per-place pages (panel item 9).

## 2. Per audience

### 2.1 Lunar resource companies (Interlune, Magna Petra, Black Moon Energy, ispace, Astrobotic, Intuitive Machines, Firefly)

- **Job:** pick a landing or prospecting area, justify it to investors and NASA, and later show that the ground measurement matches the claim.
- **What exists:** their own maps built from public data. Interlune "states that ilmenite concentrations can be mapped as a function of titanium dioxide concentrations" and that "since titanium dioxide can be seen from space, we already know where high concentrations of ilmenite are" (Universe Today, 2025, https://www.universetoday.com/articles/a-new-company-plans-to-prospect-the-moon [S]). Its FLIP camera will measure "titanium and regolith maturity" to estimate He-3 without returning samples (Astrolab, 2025-08-05, https://www.astrolab.space/2025/08/05/interlune-to-fly-multispectral-camera-on-astrolab-flip-rover-to-measure-helium-3-on-the-moon/ [P]). That is the same proxy model Helunar uses. The NASA SBIR Phase III award ($6.9M, 2026-05-04) is for a payload that will "collect lunar regolith samples, sort particles by size, extract solar wind volatile gases" and measure them. The payload is "ready for launch in 2028" (https://www.nasa.gov/technology/nasa-fosters-development-of-lunar-resource-seeking-technologies/ and https://www.interlune.space/press-release/interlune-awarded-6-9-million-contract-from-nasa-for-lunar-resource-development [P]). Black Moon Energy plans a "delineation" mission within 5 years, reported as a survey in Mare Tranquillitatis (https://www.leonarddavid.com/?p=48064 [S]; https://www.innovationnewsnetwork.com/lunar-helium-3-mining-starts-measuring-ground/75806/ [S]). Magna Petra flies NASA's MSOLO mass spectrometer with ispace. Per ispace's 2026-08-12 earnings call (cited in research/market-audit.md), it moved to Mission 4 or later, 2029 or after.
- **What they lack, in their own words:** direct measurements. None of them has said it lacks an orbital map. The 2026 Chinese review lists the gaps as no high-precision map, inventory estimates that rest on assumptions, and mass spectrometers that cannot separate 3He+ from HD+/H3+ (Lu et al. 2026 [P]).
- **Gap Helunar can fill:** a neutral, public "expected value and range" for each announced landing site, recorded with a date before the landing. Companies gain a third-party baseline for investor decks ("Helunar LHA-1.x predicts 6 to 14 ppb here"). Their competitors and the press gain a way to check claims later.
- **Smallest feature:** a "Mission sites" page. For each announced or reported landing area (Griffin-1/Nobile, IM-3/Reiner Gamma, Chang'e-7/Shackleton rim, Interlune's "equatorial mare" once named, Black Moon's Tranquillitatis), show the cell value, range and quality flag, a polar "not estimated" note where it applies, a permalink and a "Cite this value" button. This is the seed of the prediction scoreboard.
- **Honest limit:** at about 7.6 km cells with factor-2 error, this is not a site-selection tool, and a company engineer will say so. Evidence that companies would use a third-party map is **[thin]**. Nobody has asked for one.

### 2.2 Agencies and programs (NASA LSIC, ROSES/LDAP, ESA ESRIC, CNSA)

- **Job:** keep track of what the community knows, fund data-analysis work, choose sites for science and ISRU.
- **What exists:** QuickMap is the de facto planning tool. NASA lists ACT-REACT QuickMap and JMARS as free tools for CLPS planning (https://ntrs.nasa.gov/api/citations/20190001685/downloads/20190001685.pdf [P]). The Artemis III candidate regions were sourced from QuickMap (https://www.usgs.gov/data/down-selected-artemis-iii-candidate-landing-site-navigational-grids [P]). LSIC works on ISRU, excavation and construction. I found **no LSIC He-3 focus group or report**. The searches surfaced only polar water knowledge-gap work (Kleinhenz et al.; LSSW Volatiles report, 2020, https://sservi.nasa.gov/lssw/downloads/LSSW_Volatiles_Report.pdf [P]). That report asks for "sampling ... in irradiated vs. shielded regions", which is the solar-wind question, but at the poles. He-3 is a commercial topic, not an agency priority. **[thin]**
- **Gap:** agency people work in GIS tools, not on websites. A layer that loads cleanly in QuickMap, JMARS or QGIS reaches them where they already are.
- **Smallest feature:** a "Use in QuickMap / QGIS" page. It gives exact steps to load he3.tif, he3_low and he3_high (QuickMap accepts user GeoTIFF and now CSV), plus a sites.csv with the calibration samples. No API, no new resolution. Then offer the dataset by e-mail to the QuickMap and Moon Trek teams as a user-contributed layer.
- **ROSES:** I could not find the ROSES-2026 LDAP due date (ROSES-2026 was released in July 2026, https://science.nasa.gov/roses-2026-to-be-released-july-2026/ [P]). LDAP requires the data used in a proposal to be in PDS or an "equivalent publicly accessible archive". A Zenodo DOI is what makes Helunar usable in a proposal. **[S]**

### 2.3 Investors and analysts (space VC, Payload, SpaceNews, Quilty, Aviation Week)

- **Job:** size the story fast. How much He-3 is there, who has signed what, when is the next proof point, and what slipped.
- **What exists:** press coverage of each deal. Payload has covered DOE's 3 L purchase and Interlune's raises (https://payloadspace.com/he-3s-all-that-for-interlune [S]). Interlune reports "nearly $500 million" in binding orders (secondary coverage [S]). The Belfer Center explainer (Oct 2026) gives "$20 million a kilogram", "2.4 to 26 parts per billion" and a list of candidate maria, citing 1999/2007 papers (https://www.belfercenter.org/sites/default/files/2026-10/HKS_Explainer_Helium3_MayaNasr_26Oct2026_Final_HKScomms.pdf [P]). Mars Mining Weekly Briefing (#1, 2026-10-21) covers schedules ("The payload is ready in September 2027 and still has no lander"), with no data tables (https://buttondown.com/marsmining/archive/issue-1-lunar-law-gets-a-77th-vote-helium-3-still/ [P]). I found **no Quilty He-3 or lunar report** in search.
- **Gap:** no dated, sourced, downloadable ledger of He-3 deals, volumes, prices and mission slips. Every analyst rebuilds it from press releases.
- **Smallest feature:** a CSV/JSON download and an Atom feed of the market tracker. Columns: date, party, counterparty, volume (L and kg), delivery window, price if public, status tag, source URL. Add a "what changed this month" line at the top of the market page. Then the panel's alerts (item 6) turn it into a weekly habit.

### 2.4 Researchers (LPSC, PSJ, Icarus, JGR authors)

- **Job:** compare a new model or new samples with the existing ones, and cite a fixed version.
- **What exists:** old global maps as paper figures only. The Chinese review asks for "multi-source data fusion for inversion models" and puts model validation in 2026 to 2030 (Lu et al. 2026 [P]). Robotics work needs a reference He-3 field to plan against (He3-Seeker [P]). Instrument work needs realistic target values ("detection of 5 ppb 3He within 5 minutes", Kominis and Kosmas 2025, J. Appl. Phys., https://arxiv.org/abs/2506.12386 [P]).
- **Gap:** no gridded, citable, versioned baseline with per-cell range and a public sample table. A robotics group had to make its own simulated field.
- **Smallest feature:** the panel's item 3: a Zenodo DOI for each LHA version, the code, and a sites.csv with every sample, its DOI, value and fit flag. Add one line to the data page, "Using Helunar as a reference field for simulation", with a ready crop or tile at native resolution. That lands directly in robotics and instrument papers.
- **Evidence for citations:** OWID reports about 12 academic citations a day in 2025 (self-reported, https://ourworldindata.org/data-analyst-econ [S]). What makes it citable is a stable URL per chart, a download and a "cite this" text. Helunar can copy that pattern at near-zero cost.

### 2.5 Educators

- **Job:** a ready lesson with real data that fits one class.
- **What exists:** NASA's "Moon Mining" guide simulates ilmenite mining for oxygen. NASA's "Exploring the Moon" guide has 17 activities. I found **no He-3 lesson** from NASA (https://www.nasa.gov/stem-content/moon-mining-activity, https://science.nasa.gov/wp-content/uploads/2024/01/exploring-the-moon-teachers-guide.pdf [P]).
- **Gap:** a lesson that uses real data, with a known wrong answer (Chang'e-6) as the teaching moment.
- **Smallest feature:** the panel's item 8 (teaching kit), but start with one page: one 45-minute worksheet with an answer key, available in all 8 languages, using sites.csv. Ship the 90-minute university lab after it.

### 2.6 Helium-3 buyers (Bluefors, Maybell, DOE Isotope Program)

- **Job:** secure supply. Track whether lunar supply is credible, and what terrestrial supply looks like.
- **What exists:** the DOE He-3 supply and demand fact sheet (https://www.isotopes.gov/Supply-and-Demand-of-Helium-3 [P]). GAO-26-108053 (2026-06-23) has little on He-3: 583 shipments in FY2020 to 2025, second after Ac-225, and no new He-3 demand forecast (https://files.gao.gov/reports/GAO-26-108053/index.html [P]). DOE has agreed to buy 3 L of lunar He-3 by April 2029 (Interlune) and has a separate contract with Black Moon Energy (2026-03).
- **Gap:** buyers do not need a regolith map. They might use a neutral supply timeline: terrestrial He-3 (DOE tritium decay, Interlune's terrestrial capture) next to lunar milestones. **[thin]** I found no buyer statement asking for this.
- **Smallest feature:** a "supply" strip on the market page, showing terrestrial versus lunar contracted volumes by year in liters, with sources. Do not build more until a buyer asks.

## 3. Ten features, ranked by usefulness to the niche against effort

Usefulness counts audiences served and whether a feature creates a recurring reason to return or to cite. Effort is S (days), M (1 to 2 weeks) or L. Features 1 to 4 also fix credibility. The panel's rule still holds: no promotion before panel items 1 to 4.

| Rank | Feature | Serves | Why it matters | Effort |
|---|---|---|---|---|
| 1 | Zenodo DOI per version, public code, sites.csv with sample DOIs (panel 3) | Researchers, agencies (ROSES), press, educators | Turns "a website" into "a citable dataset". Required for LDAP-style use. Every other citation flows from it | S to M |
| 2 | Market tracker as CSV/JSON plus Atom feed and .ics for each date (extends panel 6) | Investors, analysts, press, companies, buyers | The only dated, sourced He-3 deal and mission ledger. Gives a weekly reason to return. The only rival is a newsletter with no data | S |
| 3 | Mission-sites page: value, range and flag at every announced landing area, a permalink each, "Cite this value" | Companies, press, investors | The cheapest form of the prediction scoreboard. Every CLPS or Chang'e news item gives a reason to link | S to M |
| 4 | Prediction scoreboard with dated predictions before Griffin-1, Chang'e-7, IM-3, the Interlune 2028 payload and MSOLO (panel 7) | Researchers, press, companies, skeptics | New: nobody publishes predictions before measurements. Each landing becomes a news event that cites Helunar | M (each prediction needs science review) |
| 5 | Static per-place pages in 8 languages plus share cards with the number and version (panel 9) | Press, educators, search | Outranks the hobby maps on "helium-3 moon map". Makes the atlas readable by Google and by AI answer engines | M |
| 6 | "Use in QuickMap / JMARS / QGIS" page, and offering the layers to the QuickMap and Moon Trek teams | Agencies, researchers | Meets planners in the tools they already use (NASA cites QuickMap for CLPS and Artemis). A listing in QuickMap would be the strongest link the site could get | S (page), the listing is uncertain |
| 7 | 45-minute worksheet with answer key in 8 languages, then the 90-minute lab (panel 8) | Educators | No NASA He-3 lesson exists. Brings stable seasonal traffic | S then M |
| 8 | Monthly "He-3 in one page" e-mail digest built from the tracker and the scoreboard | Investors, press, companies | The list is the best signal for monetization (panel section 6). Reuses features 2 to 4 | S once 2 exists |
| 9 | Reference-field tiles for simulation (native-resolution crops of central, low and high, with a README for robotics and instrument teams) | Researchers (robotics, instruments) | He3-Seeker had to make its own field. A ready one gets cited in methods sections | S |
| 10 | Supply strip: contracted lunar He-3 by year next to terrestrial supply, in liters | Buyers, investors | Puts the ~10,000 L/yr Bluefors deal next to what exists today. Weak evidence of demand, so build last | S |

Not on the list, on purpose: high-resolution paid grids, an API, polar estimates, a bigger prospect index. The panel's reasons still hold, and no niche source asked for them.

## 4. 2027 visibility calendar

Dates are targets and may slip. "Unverified" means I could not open the primary page.

| When | Event | What Helunar does | Source |
|---|---|---|---|
| 2027-01-05 | LPSC 2027 abstract deadline (conference 2027-03-15 to 19, The Woodlands TX) | Submit "An open, versioned He-3 atlas with published errors and pre-registered predictions". Needs DOI (feature 1) first | research/prospecting-engineering.md, https://www.hou.usra.edu/meetings/lpsc2027/ (403 for me, unverified) |
| 2027-01-12 | EGU 2027 abstract deadline (assembly 2027-04-04 to 09, Vienna). Session type PS1.4 "Lunar Science, Exploration & Utilisation" ran in 2026 | Poster in the lunar utilisation session | https://meetingorganizer.copernicus.org/EGU27/programme/PS ; deadline from a third-party listing, unverified |
| NET 2027-01 | Griffin-1 (Astrobotic/Voyager) with Astrolab FLIP and the Interlune multispectral camera, Nobile region | Publish the dated prediction before launch. Polar site: say "not estimated above 70°" and explain why. That is still a story | research/market-audit.md; https://www.nasa.gov/event/clps-flight-astrobotics-griffin-mission-one/ |
| early 2027 | IM-3 (Reiner Gamma), Blue Moon MK1 Pathfinder | Mission-sites entry, a value at Reiner Gamma (near side, below 70°) | research/market-industry.md |
| Feb to Apr 2027 (typical) | COPUOS Legal Subcommittee. The Working Group on Legal Aspects of Space Resource Activities has a mandate to about 2027 | Short neutral brief: where He-3 is, how uncertain it is. Useful for policy readers (Belfer explainer audience) | https://www.unoosa.org/oosa/en/ourwork/copuos/lsc/space-resources/index.html |
| ~March 2027 (inferred) | European Lunar Symposium 2027 abstracts (2026 deadline was 2026-03-17; dates not announced) | Abstract on the scoreboard | https://crpg.univ-lorraine.fr/en/european-lunar-symposium-2026-2/ (pattern only) |
| Apr/May 2027 (not posted) | LSIC Spring Meeting (2026: Apr 28 to 30, APL) | Attend online. Show the QuickMap-ready layers | https://www.jhuapl.edu/events-calendar/2026-lsic-spring-meeting |
| 2027-05-10 to 13 | Luxembourg Space Resources Week (ESA/ESRIC, LIST) | Poster or B2B meetings with Interlune, Magna Petra and ispace-EUROPE. This is the "talk to a real company person" step from the panel | https://newspaceeconomy.ca/space-event/luxembourg-space-resources-week-2027-9th-edition/ (secondary listing) |
| ~June 2027 (pattern) | Space Resources Roundtable XXVII, Colorado School of Mines (2026: June 2 to 5, 268 attendees, no He-3 session) | Talk or poster. A He-3 data talk would be uncommon there | https://space.mines.edu/mines-to-host-xxvi-space-resources-roundtable/ |
| 2027 (date open) | Chang'e-7 (Shackleton rim). Missed its Aug 2026 window | Mission-sites entry. Polar, so not estimated; explain the polar retention question | https://scientificamerican.com/article/china-delays-ambitious-change-7-moon-mission-until-2027 |
| ~Aug 2027 (inferred) | LEAG 2027 abstracts (2026: due Aug 9/14, meeting Sep 15 to 17) | Poster on scoreboard results after Griffin-1 and IM-3 | research/prospecting-engineering.md |
| Sep 2027 | Interlune payload reported ready (newsletter claim), flight in 2028 | Pre-register the prediction once the site is named | Mars Mining Weekly #1 (above) |
| 2027-09-27 to 10-01 | IAC 2027, Poznań. Abstract deadline not found; usually late winter | Paper in the space resources symposium | https://www.iafastro.org/events/iac/ |
| mid/late 2027 | Artemis III, rescoped to a crewed LEO test. No landing, no He-3 data | Explainer only, no prediction | research/market-industry.md |
| unknown | ROSES-2026 LDAP due date (could not find) | Check NSPIRES. With a DOI, Helunar can be cited as a public archive in proposals | https://science.nasa.gov/roses-2026-to-be-released-july-2026/ |

## 5. Where evidence is thin

- No company, agency or buyer statement says "we need an open He-3 map". The demand evidence is indirect: policy and press cite 25-year-old papers, a review says no good map exists, and hobby sites are appearing.
- No published user surveys of QuickMap, JMARS or Moon Trek. The closest are the PDS 2019 user questionnaire and USGS OFR 2019-1012, about geologic maps. I found no forum complaints either. The "meet them in QuickMap" idea rests on NASA naming QuickMap in planning, not on users asking for He-3 there.
- I could not read the full Interlune LPSC 2025 abstract or the GeekWire 2025 camera article. The quotes I used come from Universe Today and Astrolab.
- Mission dates in section 4 come from the repo audit and press. Check each one before publishing a prediction.
