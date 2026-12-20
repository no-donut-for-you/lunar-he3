# Blind back-translation, es to en

Written from the Spanish files only, before opening the English. Literal on purpose.

## UI: web/src/i18n/locales/es.json

meta.siteName = Helunar
meta.tagline = The helium-3 atlas of the Moon
meta.description = Explore where helium-3 is likely to be on the Moon, how much there could be and who wants it. Open data, clear words and honesty about what we don't know.
nav.home = Story
nav.atlas = Atlas
nav.market = Market
nav.learn = Learn
nav.language = Language
nav.skip = Go to the content
home.kicker = The helium-3 atlas of the Moon
home.title = For four billion years, the Sun has been filling the Moon with a scarce fuel.
home.lead = On Earth there is almost no helium-3. On the Moon it is in the dust, in tiny amounts, spread over millions of square kilometers. Here you will see where it probably is, how much there could be and why some people want it.
home.start = Start the story
home.explore = Open the atlas
home.scroll = Swipe / Scroll
home.end = Now you explore it
home.endLead = Tap any point of the Moon to see what is there.
home.legend.he3 = Helium-3, ppb
home.legend.tio2 = Titanium dioxide, % by weight
home.legend.sun = Average sunlight, % of time
home.legend.estimated = Estimated, not measured
home.legend.orbit = Measured from orbit
home.legend.poles = Measured from orbit, poles only
home.progress = Chapters of the story
home.ogTitle = Where the Moon keeps its helium-3
home.sources = Sources
home.sourcesTitle = Sources of the story
atlas.title = Atlas
atlas.layers = Map
atlas.legend = Legend
atlas.loading = Loading the Moon
atlas.tapHint = Tap any point of the Moon
atlas.sites = Places
atlas.search = Search a place
atlas.missions = Missions
atlas.showMissions = Show missions
atlas.reset = Initial view
atlas.noWebgl = This map needs WebGL, which your browser has disabled. The places and the reports below still work.
atlas.close = Close
atlas.layer.he3 = Helium-3
atlas.layer.tio2 = Titanium
atlas.layer.elevation = Height
atlas.layer.temperature = Temperature
atlas.layer.illumination = Sunlight
atlas.layer.basemap = Photo
atlas.layer.slope = Slope
atlas.layerHint.he3 = Estimated helium-3 in the top layer of soil, in parts per billion by mass
atlas.layerHint.tio2 = Titanium dioxide in the soil. More titanium usually means more helium-3
atlas.layerHint.elevation = Height above the Moon's mean radius
atlas.layerHint.temperature = Midpoint between the daytime maximum and the nighttime minimum at the surface
atlas.layerHint.illumination = Share of time with sunlight near the poles
atlas.layerHint.basemap = Photo mosaic from NASA's Lunar Reconnaissance Orbiter
atlas.layerHint.slope = Tilt of the ground. Landers and excavators need flat ground, below about 15°
atlas.back = Go back
atlas.legendMore = See legend
atlas.source = Source
atlas.sourceModel = Our estimate (model {model})
atlas.he3Inputs = titanium from the maps of NASA's LRO camera (Sato et al. 2017), calibrated with soil samples from the Apollo and Luna missions (Slyuta 2007)
atlas.sourceMore = How we know
atlas.overflow = Above {max} ppb our highest soil sample is exceeded: it is an extrapolation.
inspect.here = Selected point
inspect.he3 = Helium-3
inspect.he3Range = {low} to {high} ppb
inspect.perKm2 = About {value} per km² in the top 3 m
inspect.tio2 = Titanium dioxide
inspect.elevation = Height
inspect.temperature = Temperature
inspect.sunlight = Sunlight
inspect.terrain = Terrain
inspect.mare = Dark plain (mare)
inspect.highlands = Light highlands
inspect.nearest = Nearest mission
inspect.distance = {km} km away
inspect.report = Full report
inspect.compare = Add to compare
inspect.inCompare = In comparison
inspect.noData = There is no data here
inspect.plain.high = One of the richest places on the Moon.
inspect.plain.mid = More or less at the Moon's average.
inspect.plain.low = Poorer than most of the Moon.
inspect.range = {low} to {high}
inspect.polarNote = Near the poles our model has no sample to compare itself with. Some scientists believe the cold retains more helium-3 here; nobody has measured it.
inspect.placeholder = Preliminary data: the helium-3 layer is not final yet.
inspect.landingSite = Landing site
inspect.percentile = Richer than {p} % of the Moon
inspect.scaleLow = Poorer
inspect.scaleHigh = Richer
inspect.dayNight = Day / night
inspect.dayNightValue = {day} / {night}
inspect.slope = Slope
inspect.provenance = Helium-3 is an estimate from our open model {model}, not a measurement. The other rows are data from NASA's LRO.
inspect.lowTiNote = Here titanium is below what the orbiting camera can measure, so we use the coarser Lunar Prospector map and widen the range.
report.title = Place report
report.radius = Area: circle of {km} km radius
report.inPlace = Helium-3 in place
report.recoverable = Could be extracted according to a theoretical design
report.efficiency = Share a machine could extract
report.depth = Digging depth
report.regolith = Soil to move per 1 kg of helium-3
report.trucks = about {n} large mining trucks
report.valueNote = It is not a value for this place: no lunar helium-3 has been harvested yet, and large volumes would change the price.
report.conditions = Conditions
report.missions = Nearby missions
report.share = Share
report.copied = Link copied
report.download = Download CSV
report.method = How we estimate it
report.uncertainty = Published global estimates differ about fourfold. We show our range.
report.area = Area: circle radius
report.recoverableNote = Assumptions of the 1990s Wisconsin excavator, never tested on the Moon. It is not a reserve.
report.price = Current price on Earth
report.priceValue = {low} to {high} USD per liter ({lowKg} to {highKg} million USD per kg)
compare.title = Compare places
compare.empty = Add up to 3 places from the atlas to compare them here.
compare.remove = Remove
compare.clear = Clear
compare.open = Compare ({n})
compare.emptyOne = Add up to 3 places from their panel to compare them.
market.title = Helium-3 market
market.lead = Who produces it, who buys it and how much it costs. Every figure has a source and a date.
market.updated = Updated on {date}
market.price = Price
market.priceNow = Current price
market.priceHistory = Price history
market.supply = Where it comes from today
market.demand = What it is used for
market.contracts = Agreements
market.companies = Companies
market.missions = Missions to follow
market.timeline = Timeline
market.sources = Sources
market.confidence.verified = Verified
market.confidence.secondary = Reported
market.confidence.uncertain = Unconfirmed
market.estimate = estimate
market.perLiter = per liter of gas
market.priceScale = Our estimate {estimate} on a scale from 0 to 4000 dollars per liter; industry reports {reported}
market.reportedRange = Reported by industry
market.ourEstimate = Our estimate
market.historyLead = Each bar spans the lowest and highest published price for that period. The scale is logarithmic because prices multiplied by more than fifty.
market.supplyLead = Liters of gaseous helium-3 per year, when there is a published figure.
market.supplyUnknown = No published annual figure
market.litersYear = L/year
market.demandLead = What the gas is used for and where demand is heading.
market.trend.up = Rising
market.trend.down = Falling
market.trend.flat = Stable
market.deal.buyer = Buyer
market.deal.seller = Seller
market.deal.what = What
market.deal.signed = Signed
market.external = opens another site
market.more = More
market.today = Today
market.confidenceHint.secondary = Reported by the press or secondary sources, without confirmation from the parties
market.confidenceHint.uncertain = Unconfirmed: estimates, plans or a single unverified source
market.chart.official = Official sales (US DOE)
market.chart.reported = Reported market prices
market.chart.estimate = Our current estimate
market.chart.today = Today
market.chart.axis = US dollars per liter of gas, logarithmic scale. Hover or focus a bar to see the details.
market.chart.table = See as table
market.chart.period = Period
market.chart.price = Price per liter
market.chart.note = Note
learn.title = Learn
learn.method = How the map works
learn.glossary = Glossary
learn.faq = Questions
learn.about = About and credits
learn.forScientists = For scientists
learn.sources = Sources
learn.methodLead = What goes into the map, the formula and how sure we are.
learn.glossaryLead = Every word on this site in a simple sentence.
learn.faqLead = Honest answers to the most frequent questions.
learn.aboutLead = Who makes Helunar, data credits, license and how to cite.
learn.onThisPage = On this page
learn.modelMeta = Model {model} · Updated on {date}
learn.cite.title = Cite this page
learn.cite.copy = Copy citation
learn.cite.copied = Copied
learn.cite.method = Helunar ({year}). {title}. Model {model}, updated on {date}. {url}
learn.data.title = The data behind every figure
learn.data.lead = Every atlas layer comes from one of these public datasets. Model {model}, grids generated on {date}.
learn.data.provider = Provider
learn.data.resolution = Resolution and coverage
learn.data.license = License
learn.data.reference = Reference
learn.az = Go to letter
learn.linkTo = Link to {term}
learn.heading = How we know and how sure we are
learn.intro = Nobody has measured helium-3 across the whole Moon. These pages explain how the map is estimated, what each word means and where each figure comes from, so you can judge it yourself.
learn.mostAsked = Most asked
learn.allQuestions = All questions
footer.data = Data: NASA, USGS, JAXA, ISRO and published research. Estimates, not measurements.
footer.open = Open data, open method.
footer.cite = Cite this
footer.mission = An open atlas of helium-3 on the Moon: where it could be, how much there is and what it would take to get it.
footer.explore = Explore
footer.sources = Data and credits
footer.license = Data CC BY 4.0 · Model LHA-1.0
footer.credits = NASA's LRO, USGS, JAXA's Kaguya, ISRO and published research.
units.* = ppb, % by weight, m, km, kg, t, °C, %
sites.tranquillitatis = Sea of Tranquility / Mare Tranquillitatis / A dark titanium-rich lava plain, and one of the best candidates for helium-3. Apollo 11 landed on its edge.
sites.procellarum = Ocean of Storms / Oceanus Procellarum / The largest dark plain on the Moon. Some areas are titanium-rich and old, two good things for helium-3.
sites.imbrium = Sea of Rains / Mare Imbrium / A huge impact basin filled with lava. Some flows are titanium-rich and others are not.
sites.serenitatis = Sea of Serenity / Mare Serenitatis / A round lava plain next to the Sea of Tranquility, with less titanium in its center.
sites.crisium = Sea of Crises / Mare Crisium / An isolated lava plain on the eastern edge. Luna 24 and Blue Ghost 1 landed there.
sites.fecunditatis = Sea of Fertility / Mare Fecunditatis / A lava plain where Luna 16 collected soil in 1970.
sites.apollo11 = Apollo 11 landing site / Statio Tranquillitatis / Where the first people walked on the Moon. Its soil is among the richest in helium-3 ever measured.
sites.apollo17 = Apollo 17 valley / Taurus-Littrow / The last landing of the Apollo program. Geologist Harrison Schmitt, who later promoted lunar helium-3, took soil samples here.
sites.rumker = Chang'e 5 landing site / Mons Rümker region / Young lava where China collected soil in 2020. Later its samples were found to contain helium-3.
sites.aristarchus = Aristarchus Plateau / Aristarchus / One of the brightest spots on the Moon, a recent crater on volcanic terrain. Recent soil contains little helium-3.
sites.tycho = Tycho Crater / Tycho / A young bright crater in the highlands. Little titanium and recent soil, so little helium-3. A good contrast.
sites.vonkarman = Von Kármán Crater / Von Kármán / On the far side, where Chang'e 4 made the first landing on that side in 2019.
sites.spa = South Pole-Aitken Basin / South Pole-Aitken / The oldest and largest basin of the Moon, on the far side. Little titanium, but a lot of cold.
sites.shackleton = Shackleton Crater / Shackleton / At the south pole. Its rim receives sunlight most of the time and its floor almost never. A target of Artemis and Chang'e 7.
sites.peary = Peary Crater / Peary / Near the north pole, with rims that remain lit by the Sun for long periods.
places.kind = Dark plain / Highlands / Pole / Landing site
places.all = All places
places.filter = Filter places
places.none = No place matches.
about.title = About Helunar
about.what = Helunar is an open atlas of helium-3 on the Moon. It turns published science and public mission data into maps and clear answers, for curious people and for professionals.
about.why = Helium-3 is becoming a real market, but what is known about where it is lies scattered in scientific papers. We gather it in one place, showing every source and giving every estimate as a range.
about.credits = Data credits
about.creditsLead = Helunar relies on the work of the teams listed below. Their data is public; any error in how we use it is ours.
about.license = License
about.licenseBody = Our maps and derived data are free to use under the CC BY 4.0 license. Cite "Helunar" and the original data sources.
about.cite = How to cite
about.contact = Contact
about.contactBody = We welcome corrections, data and research collaborations.
pro.title = For professionals
pro.lead = A ranking under explicit assumptions and a mining scenario. It is not a resource estimate: nobody has sampled these places yet.
pro.score = Prospecting score
pro.scoreOf = {n} of 100
pro.blocked = Fails a hard limit
pro.preset = Weights
pro.presets = Balanced / Grade only / Safe landing / Equatorial harvester
pro.factor = Helium-3 grade / Diggable depth / Flat, few rocks / How sure we are / Direct view of Earth / Sunlight for power / Easy to reach
pro.gate = Slope over 15° / Rocks over 10 % / Soil under 1 m
pro.missing = Not yet included: {list}.
pro.scenario = Mining scenario
pro.scenarioNote = A scenario under assumptions, not a forecast.
pro.in = Grade / Plant rate / Machines / Hours per year / Depth / Heating / Sieve the fine grains first
pro.out = Helium-3 per year / {n} L of gas / Soil dug per year / Area per year / Heat needed per year / Heater power while running / Electricity per year / Value per year at current price / Also released per year / Machines for 1 kg per year / Total recovery
pro.how = How it is calculated
pro.howBody = Soil dug = machines × rate × hours. Helium-3 = soil × grade × recovery, where recovery = fines retained × release at the heating temperature × capture (0.9). Heat = soil heated × 0.78 kJ/kg·K × temperature rise × (1 − heat recovery 0.85). Default plant: 100 t/h (Interlune's stated target). Check: the 1980s Wisconsin Mark II excavator (1258 t/h, 10 ppb) gives about 34 kg per year.
pro.gas = Hydrogen, Helium-4, Water, Carbon monoxide, Carbon dioxide, Methane, Nitrogen
pro.weight = weight {n} %
pro.level = Low / Fair / Good / Strong
pro.machine = Machine
pro.process = Process

## Content: content/es/story.md

Title: Helium-3 on the Moon: the story in nine steps

### From the Sun to the soil
Figure: "around 1 in every 2400". Label: Helium-3 atoms per helium-4 atom in the solar wind (published values: from 1 in 2200 to 1 in 2700).
Body: The Sun throws into space a faint stream of particles, called solar wind. Earth's atmosphere and magnetic field keep it away from our ground. The Moon has neither, so the particles hit its surface directly and get trapped in the dust, little by little, over billions of years. Most are hydrogen. A small percentage is helium, and a tiny part of that helium is its light and scarce form, helium-3.

### Why titanium matters
Figure: "10 to 100 times". Label: How much better the mineral ilmenite retains helium than other common lunar minerals.
Body: Not all lunar dust retains helium equally well. A dark, titanium-rich mineral, ilmenite, keeps it much better than the rest. So soils formed from titanium-rich lava usually contain more helium-3. Satellites can map titanium from orbit, and that lets us estimate helium-3 in places nobody has visited. Even so, helium-3 is very scarce: about 4 parts per billion in an average soil sample.

### Old soil keeps more
Figure: "2 to 3 m". Label: Depth over which Apollo drill cores show more or less the same amount of solar wind gas.
Body: The longer a piece of soil has been exposed to the solar wind, the more helium it has accumulated. Scientists call this maturity. Young craters, like Copernicus, here, throw out fresh rock that looks bright because it has been exposed a short time. Small meteorites constantly stir the top layer, and that mixes the helium down in the first meters.

### Where the best places are
Figure: "about 10 to 11 ppb". Label: Median of our central estimate in the most titanium-rich plains (Mare Tranquillitatis, western Oceanus Procellarum); a few points exceed 18 ppb, above any sample, and the range at each point is wider.
Body: If titanium and sunlight are combined, two dark plains on the near side stand out: Mare Tranquillitatis, where Apollo 11 landed, and the huge Oceanus Procellarum. In our model the far side receives more solar wind, because Earth's magnetic tail shades the near side for a few days each month, but how much more has not yet been measured. Also, the far side has few titanium-rich plains: its highlands give about 3 ppb.

### How much there is
Figure: "about 50 to 100 kg per km²". Label: Helium-3 in the top 3 m of the richest soil, at 10 to 20 ppb (from our median in the best plains to the highest published estimates).
Body: Our map gives about 600,000 tonnes of helium-3 in the top 3 meters. Published estimates for the whole Moon range from about 650,000 to about 2.5 million tonnes. The difference is large mainly because studies assume different soil depths and densities, and different amounts of helium in the highlands. In any case, it is very dispersed. Even in the best places, a square kilometer of ground, dug to 3 meters deep, contains only about 50 to 100 kilograms of helium-3.

### How it would be extracted
Figure: "about 130 tonnes". Label: Soil to dig per 1 gram of helium-3 at 11 ppb, our median in the best plains, with realistic recovery (about 75 tonnes at 20 ppb).
Body: Helium-3 is not in pockets that can be drilled. One would have to collect the loose soil, sieve out the finest dust and heat it to about 700 °C. That releases 80 to 90 % of the trapped helium-3. Then it must be separated from much larger amounts of hydrogen and ordinary helium. The hard part is scale: machines would have to dig and heat enormous amounts of soil to get a very small yield.

### Who wants it and why
Figure: "up to 10,000 liters per year". Label: Helium-3 that the refrigeration equipment maker Bluefors agreed to buy from Interlune, from 2028 to 2037 (about 1.35 kg).
Body: Today demand does not come from power plants. It comes from ultracold refrigerators used in quantum computers and physics labs, and from radiation detectors. On Earth, helium-3 comes mainly from the slow decay of tritium, and each year only a few thousand liters become available. That is why some buyers have signed agreements for helium-3 from the Moon before anyone has harvested anything.

### Could it power Earth?
Figure: "about 500 km² per year". Label: Rich soil that would have to be dug, 3 m deep, to produce 10 % of the world electricity forecast for 2040.
Body: In theory, helium-3 could fuel a type of fusion that produces little radioactive waste. One gram could release as much heat as burning about 24 tonnes of coal. But no reactor has produced energy with it yet, and it needs a fuel about three times hotter than the main current fusion experiments. Supplying a tenth of world electricity would mean digging hundreds of square kilometers every year.

### What we still don't know
Figure: "9 places". Label: Landing sites with measured helium-3 that our map is fitted to, all on the near side.
Body: Our map is an estimate fitted to soil from only 9 places, and even there it is off by about 2.5 ppb on average. Its richest points have never been sampled. Some helium may have escaped from the samples on the trip to Earth, so real values could be higher. Nobody knows how much helium the very cold poles retain, so the map marks them as "unconstrained". And nobody has yet shown that extracting it can be profitable.

### Sources (story)
Each chapter's source list covers its headline figure and all numbers in its text. M1: Helunar model LHA-1.1; see "How the map is made" for formula, inputs, 9-site calibration and range. Medians: Mare Tranquillitatis 10.8 ppb, western Oceanus Procellarum 10.0 ppb, far-side highlands 3.1 ppb; global total about 602,000 t in the top 3 m at 1660 kg/m³. Only a few small points exceed 18 ppb, the highest value measured in bulk soil. S1 used for: constant 2 to 3 m depth profile in cores; about 0.10 g/m² in richest maria (2 × 10⁸ kg in 2 million km² at 3 m); 500 km² per year for 10 % of world electricity projected for 2040 (40,000 TWh) at 50 % efficiency; solar wind He/H about 0.04; possible sample loss up to 40 %. S2: average 4.2 ± 3.4 ppb in Apollo and Luna soils (Ding et al. 2023 give Apollo average 3.59 ppb). S3: solar wind ³He/⁴He about 4.2 × 10⁻⁴ from Apollo SWC on five flights; Ulysses about 3.75 × 10⁻⁴; Chang'e-5 soil 4.02 × 10⁻⁴. S5: over 20 ppb in Mare Tranquillitatis and Oceanus Procellarum; global total about 6.5 × 10⁸ kg. S9: "thousands of liters" per year from tritium decay. S10: Bluefors press release 2025-09-16; 10,000 liters are about 1.35 kg at 7430 liters per kg. S22: solar wind ³He/⁴He about 4.6 × 10⁻⁴; 1 g ³He from 75 t mined at 20 ppb (Wisconsin Mark III); temperature release; 80 to 90 % released at 700 °C (Gibson 1971, via Sviatoslavsky 1992). S23: site values for Apollo 11, 12, 14, 15, 16, 17 and Luna 16, 20, 24; global total about 2.47 million t. S25: ilmenite retains 10 to 100 times more helium than pyroxene, olivine or plagioclase; 0.083 to 0.114 g/m² at Chang'e-3 site. E1: soil to dig = 1 g ÷ (C × 10⁻⁹ × 0.69), 0.69 total recovery (90 % retained with fines, 85 % released at 700 °C, 90 % captured); about 130 t at 11 ppb and 72 t at 20 ppb, in line with S22. Helium-3 per km² to 3 m about 5 kg per ppb: 50 kg at 10 ppb, 100 kg at 20 ppb. One gram ³He releases about 163 MWh heat (18.35 MeV per reaction); coal at about 24 MJ/kg gives the same heat with about 24 t. "About three times hotter": D-T best near 20 keV, D-³He near 60 keV.

## Content: content/es/faq.md

Title: Frequently asked questions
- What is helium-3? A light and scarce form of helium. Ordinary helium has two neutrons; helium-3 has one. On Earth it is so scarce that most of the supply is obtained as a byproduct of tritium, a radioactive gas that slowly turns into helium-3.
- Why is there helium-3 on the Moon and so little on Earth? The Sun's wind carries helium-3. Earth's atmosphere and magnetic field prevent that wind from reaching the ground, and the helium that reaches our atmosphere slowly escapes to space. The Moon has no atmosphere nor a global magnetic field, so over billions of years the wind has embedded helium-3 in its dust.
- How much is there? Our map gives about 600,000 tonnes in the top 3 meters. Published estimates for the whole Moon range from about 650,000 to about 2.5 million tonnes, mainly because studies assume different soil depths. It is very dispersed: a cubic meter of average soil contains about 0.007 grams.
- How sure are you about the map? Not very, and we show it. We fit the map to soil from 9 landing sites, all on the near side. At those sites it is off by about 2.5 ppb on average: it gives double what was measured at Luna 24 and less than the value measured at Apollo 11, which lies above the range we show. We show a range everywhere; read it, not only the central value. Above 70° latitude we claim nothing.
- Where are the best places? In the dark titanium-rich lava plains, especially Mare Tranquillitatis and Oceanus Procellarum, on the near side. Our model puts their central value at about 10 to 11 ppb, with a few points above 18; an earlier model gives over 20 ppb. In our model the far side receives more solar wind, but how much more has not been measured yet, and it has few plains of that type. The poles are an open question.
- Is it worth mining? Nobody knows yet. Helium-3 sells at a very high price because it is scarce, and some buyers have signed early agreements. But even in the richest plains one would have to dig about 130 tonnes for every gram at our median grade. A machine that dug 100 tonnes per hour during the day would only produce about 3 kilograms per year there. It has not been shown this can be profitable.
- How much is it worth? There is no public market price. Recent estimates are around 2000 to 2700 US dollars per liter of gas. Interlune, a company planning to mine it, sets the price at about 20 million dollars per kilogram, which equals about 2700 dollars per liter. These are estimates and company claims, not market data.
- Could it power Earth? Not soon, and maybe never. It would need a type of fusion reactor that does not exist yet and must run at a temperature about three times higher than the main current fusion experiments. A review concluded that supplying just a tenth of world electricity would mean digging about 500 square kilometers of the richest soil every year.
- Is helium-3 fusion clean? Cleaner than other options, but not fully. The main reaction produces no neutrons, which are what make a reactor's parts radioactive. But some side reactions between deuterium atoms cannot be avoided, and those do produce neutrons.
- What is it used for today? Mainly for cooling and for detecting. Special refrigerators use it to reach a tiny fraction of a degree above absolute zero, something many quantum computers and physics experiments need. Each one contains a few dozen liters. It is also used in neutron detectors for security and research, and in some medical lung studies.
- Is it legal to mine the Moon? It is not settled. The 1967 Outer Space Treaty says no country can claim the Moon, but does not clarify whether companies can extract and sell resources. A 1979 treaty calls lunar resources the common heritage of mankind, but few countries joined. A 2015 US law says its citizens can own what they harvest, and 79 countries have signed the Artemis Accords, which take a similar stance. Others disagree.
- Who is trying to get it? The startup Interlune has signed purchase agreements, among them 3 liters for the US Department of Energy before April 2029. It plans to send a camera to the Moon in 2027 and a small extraction test in 2028. Magna Petra plans to measure helium-3 from a rover. Chinese scientists study it in Chang'e-5 soil. Nobody has harvested anything on the Moon yet.
- Would mining harm the Moon? It would churn large areas of surface soil, which also keep a record of the Sun's history. Dust raised by machines and landers could damage other missions and historic places like the Apollo landing sites. NASA has published recommendations to keep away from those places, but they are not binding on anyone.
- Would anything else be obtained from the soil? Yes, and in much larger amounts. For every kilogram of helium-3, heating the soil also releases about 6 tonnes of hydrogen, 3 tonnes of ordinary helium and 3 tonnes of water, plus some carbon and nitrogen gases. On the Moon these could be more useful than helium-3 itself, for example as rocket fuel.
- Where does your data come from and can I use it? From published science: lab results from Apollo and Luna samples, and maps made with NASA, JAXA and other agencies' lunar orbiters. Each layer links to its sources and to our method page. Our maps and data can be downloaded and reused under a Creative Commons Attribution license, as long as you cite us and the original missions.
- Sources section: ids M1, E1, S1... in story.md; S4, S6, S8, S12 to S14, S24 and S26 to S43 in methodology.md. S7 (higher values in far-side maria and Ti-rich near-side maria). S16 Interlune release 2025-05-07; price 20 million dollars per kg is Interlune's claim (CEO Rob Meyerson, quoted by SpaceNews and GeekWire, 2025); 20 million ÷ 7430 L/kg about 2700 dollars per liter. S17 bulk price estimates about 2000 to 2600 dollars per liter (industry, 2024 to 2025) and about 2500 (Edelgas Group, CIM 2025), labelled "estimate". S18 Outer Space Treaty art. II. S19 US CSLCA PL 114-90 (2015) title IV. S20 Artemis Accords (79 signatories per NASA release of 2026-12-13). S21 Interlune deals: DOE 3 liters before April 2029; Maybell thousands of liters per year 2029 to 2035; Bluefors up to 10,000 liters per year 2028 to 2037. S22b CRS 2011 (lung imaging, neutron detectors). S23b Moon Agreement (about 17 states parties; US, China, Russia not among them). S24b Interlune multispectral camera on Astrolab FLIP rover aboard Astrobotic Griffin-1 (2025-08-05); NASA-funded Interlune payload on a 2028 commercial lander (2026-05-04); Griffin-1 launch now expected around January 2027. S25b Magna Petra and ispace: NASA MSOLO mass spectrometer on ispace Mission 3 microrover (2025-10-03). S26b CAS (2026-07) helium-3 trapped in bubbles in Chang'e-5 soil. S27b NASA 2011 recommendations.

## Content: content/es/glossary.md

- Helium-3: A light and scarce form of helium, with one neutron instead of two. / Stable isotope with 2 protons and 1 neutron, molar mass 3.016 g/mol; about 7430 liters of gas at normal conditions per kilogram.
- Helium-4: The common helium of party balloons, and by far the most abundant kind. / In the solar wind, ³He/⁴He is about 3.75 to 4.6 × 10⁻⁴ by atom number, depending on the measurement (S3, S22).
- Isotope: One of the several versions of the same element, differing only in weight. / Nuclides with the same proton number Z and different neutron number N.
- Solar wind: A constant stream of electrically charged particles the Sun throws into space. / Mostly protons, He/H about 0.04 by number; ³He is around 0.002 % of solar wind nuclei (S1, S22).
- Implantation: How solar wind particles get embedded in the outermost layer of tiny dust grains. / Solar wind ions stop in the outer 14 to 32 nm of grains, so fine grains, with more surface per gram, carry most of the gas (S22).
- Regolith: The loose layer of dust and broken rock covering the Moon. / About 4 to 5 m thick in maria and about 10 m in highlands (S23); a 2026 crater-based map gives about 4 m and 6 m (S39). Mean grain size about 60 µm (S1).
- Mare: A dark flat plain of the Moon formed by old cooled lava. / Basaltic lava plains covering about 16 % of the lunar surface, mostly on the near side (S12).
- Highlands: The light, older and crater-filled areas of the Moon. / Feldspar-rich (anorthositic) crust, poor in TiO₂; Apollo 16 highland soil has about 1.4 ppb ³He (S23).
- Ilmenite: A dark mineral of iron, titanium and oxygen that retains helium well. / FeTiO₃. Retains implanted He 10 to 100 times better than pyroxene, olivine or plagioclase (S25, S32).
- Titanium dioxide: The amount of titanium in the soil, which our map uses as a clue to where ilmenite is. / Weight percent, from the LROC WAC map (Sato et al. 2017) where it reaches or exceeds its 2 wt% detection limit, and from Lunar Prospector (Prettyman et al. 2006) below that and above 70° (S26, S28). An indirect indicator of ilmenite, not a direct measurement.
- Maturity: How long a piece of soil has been exposed to the Sun at the surface. / Measured from orbit with the optical maturity index (OMAT; lower means more mature). Shown as context; LHA-1.1 does not use it.
- Gardening: The slow mixing of the Moon's top layer by small meteorite hits. / Impact overturn that keeps implanted gases at roughly constant levels in the top 2 to 3 m (S1, S2).
- Magnetotail: The long tail of Earth's magnetic field, which shields the Moon from the solar wind for a few days each month. / The Moon is inside it about 4.5 days of each 29.5-day orbit, around full moon, and even so crosses the plasma sheet for part of that time (Hapgood 2007, S44). In LHA-1.1 the near-side center receives 0.65 of the far-side fluence; samples cannot confirm it.
- Fluence: The total number of particles that have hit a surface over time. / Time-integrated flux. LHA-1 uses a normalized fluence that falls with cos(latitude) and is lower on the near side (methodology, step 2).
- ppb: A way to count something very scarce: 1 ppb means 1 gram per 1000 tonnes. / In this atlas always by mass (ng/g), never by volume or atom number.
- Inventory: Our estimate of the total helium-3 in the soil of an area. / Concentration × bulk density × depth × area. The atlas uses 1660 kg/m³ and 3 m, so 1 ppb equals about 5 mg per m² (S1, S33).
- Bulk density: How much a given volume of loose soil weighs, including air gaps. / 1660 kg/m³ is the usual average for lunar regolith (Carrier et al. 1991); density increases with depth (S33).
- LHA-1: The name of our helium-3 model, so you always know which version made a map. / Version 1.1: C = (1.671 + 1.098·TiO₂) · Fn / 0.649, fitted to 9 Apollo and Luna sites using the map's own titanium; R² 0.57, RMSE 2.51 ppb, leave-one-out error 3.45 ppb.
- Range: The low and high values between which we think the real number probably lies. / Per cell: min and max of three model versions (LHA-1, TiO₂ only, Ding et al. 2023), widened by 3.45 ppb (the model's leave-one-out error at sample sites), plus 1 ppb where titanium comes from Lunar Prospector. A spread between models, not a formal confidence interval.
- PSR: A place near the poles, usually a crater floor, that sunlight never reaches. / About 31,000 km² in total (McGovern et al. 2013, via S1), with measured temperatures below 40 K.
- Cold trap: A place so cold that gases arriving there could freeze and stay. / It is not known whether highly volatile helium is retained better in cold polar regolith (S1); the atlas shows the model as unconstrained above 70° latitude.
- Remote sensing: Measuring the Moon from orbit with cameras and other instruments, instead of touching it. / Here mostly multispectral reflectance (TiO₂, FeO, maturity), laser altimetry (height, slope, sunlight) and gamma-ray spectroscopy (titanium in highlands and poles).
- Sample return: A mission that brings real lunar soil to Earth so labs can measure it. / Apollo 11 to 17, Luna 16, 20 and 24, Chang'e-5 (2020) and Chang'e-6 (2024, far side). LHA-1 is calibrated with the 9 Apollo and Luna sites.
- Volatiles: Substances that easily turn into gas when heated, like hydrogen, helium and water. / Solar wind volatiles in regolith include H, He, C and N; most degas between 300 and 900 °C (S1).
- Extraction: Getting the trapped gas out of the soil, usually by heating it. / About 50 % of ³He released around 500 °C, 80 to 90 % at 700 °C and about 95 % around 800 °C (S22, S34). Release by crushing or shaking is being studied but not proven on real lunar soil.
- Beneficiation: Sieving the soil to heat only the fine dust, where most of the helium is. / Keeping grains under 50 to 100 µm keeps about 45 % of the mass and about 90 % of the He (S22, S34).
- Prospect score: A 0 to 100 rating of how good a place looks for mining, with rules you can change. / Weighted mean of ramped factors (grade, depth, terrain, confidence, Earth contact, sunlight, access) after slope, rock and depth filters (methodology, section 9). Not a resource estimate.
- Dilution refrigerator: A machine that cools objects to a tiny fraction of a degree above absolute zero, using helium-3. / Uses a ³He/⁴He mixture to reach millikelvin temperatures. Each holds a few dozen liters of ³He, which is recirculated, not consumed (S14).
- D-He3 fusion: A type of fusion that joins deuterium (heavy hydrogen) with helium-3 and makes less radioactive waste. / D + ³He → ⁴He + p + 18.35 MeV, about 163 MWh of heat per gram of ³He. Works best near 60 keV, about 3 times hotter than D-T, and D-D side reactions still produce some neutrons (S1, E1).
- Tritium: A radioactive form of hydrogen that slowly turns into helium-3; the main source of helium-3 on Earth. / Half-life 12.3 years. US ³He is recovered from tritium stored at Savannah River Site and sold by the DOE Isotope Program (S9).

## Content: content/es/methodology.md

### The short version
Nobody has measured helium-3 across the whole Moon. To fit the map, lab values from 9 Apollo and Luna landing sites are used, all on the side facing Earth. Chang'e-5 and Chang'e-6 soils have also been measured, but their values are not in our fit yet. Elsewhere on the Moon, we estimate.
Our model, LHA-1.1, uses two clues. The first is titanium, mapped from orbit: soils rich in ilmenite, the titanium mineral, retain helium best. The second is how much solar wind a place receives. In our model, the near-side center receives about 65 % of what the far side receives, because Earth's magnetic tail shades it a few days each month. Samples cannot confirm this.
At the 9 sites the map is off by about 2.5 ppb on average, and Apollo 11 lies above its range. Above 70° latitude we claim nothing.

### 1. What is mapped
Table: ³He concentration in mixed upper regolith, C, ppb by mass (ng/g); low and high end of range, C_low, C_high; quality code (which titanium source, constrained or not), Q, 0/1/2; ³He per unit area to 3 m depth, I, g/m² (1 g/m² = 1 t/km²); inventory in a region, M = Σ I · A_cell, tonnes.

### 2. LHA-1.1 model
LHA-1 follows the structure of Fa and Jin (2007) and Johnson et al. (1999): ³He rises linearly with TiO₂ and scales with the solar wind fluence a place receives. Fa and Jin's original coefficients are not openly available, so LHA-1 fits its own coefficients to published open site values [S23]. Version 1.1 fits them with the TiO₂ the map itself reads at each sample site, so the statistics below describe the map as published.
Step 1. Titanium, T (wt%). LROC WAC TiO₂ where it reaches or exceeds 2 wt%, averaged to 16 pixels per degree. Below 2 wt% the WAC product gives only a fill value (its authors say variations below this detection limit do not correspond to real abundance), so there the model uses Lunar Prospector gamma-ray TiO₂, as in all areas above 70° latitude. Floor of 0.3 wt%. Each cell keeps a quality code: 0 = WAC, 1 = Lunar Prospector (WAC below detection limit), 2 = above 70° latitude.
Step 2. Normalized solar wind fluence, Fn (0 to 1). λ latitude, p angular distance in longitude from the sub-Earth meridian (0 to π, radians). Following Fa and Jin (2007) as developed by Shukla et al. (2020, eq. 4), the fraction of one lunation's Sun-angle-weighted flux not lost inside the magnetotail is g(p)/2. [code]
- f = 4.5 / 29.53 = 0.152: the Moon spends about 4.5 days of each lunation inside Earth's magnetotail, around full moon (Hapgood 2007).
- s = 0.77: the fraction of flux the tail blocks while the Moon is inside. Inside the tail the Moon still crosses the plasma sheet for about 25 of the roughly 108 hours (Hapgood 2007 gives 10 to 40 hours per month).
- The removed days are those when the Sun is high over the near-side center, so they weigh heavily in a Sun-angle-weighted total. Result Fn = 0.65 at near-side center and 1.00 at the far-side equator.
Samples do not constrain this shielding. Refitting with s from 0 (no shielding) to 1 (full shielding), leave-one-out errors range 2.87 to 3.74 ppb, and the best result is with no shielding. We keep s = 0.77 because magnetotail physics demands some shielding, and because the no-fluence version (B) is part of the range.
Step 3. Concentration (central value, calibration A). [code] 0.649 is the mean Fn of the six Apollo sites, so the parenthesis is the concentration at an exposure equal to the Apollo average.
Step 4. Two alternative versions, used for the range. A, LHA-1.1 (central), fitted to 9 site values and map TiO₂; B, TiO₂ only, 1.950 + 1.209·T, same 9 sites, no fluence term; C, Ding et al. 2023, 1.379 + 1.072·T, published fit with Apollo 12, 14, 15, 16 and 17 soils, R² = 0.81.
Step 5. Range. [code] 3.45 ppb is the leave-one-out root mean square error of calibration A at the 9 sites (section 5). The extra 1 ppb reflects the low resolution (about 60 km) of Lunar Prospector titanium.
Step 6. Maturity. Fa and Jin (2007) and Johnson et al. (1999) include soil maturity. We had no published coefficient, so LHA-1.1 leaves maturity out. The OMAT map is shown as a separate layer, only as context.
Step 7. Flags. Values above 18 ppb are flagged as extrapolation. The highest bulk soil value we found is 17.9 ppb (one analysis of Apollo 11 soil 10084). Values are not clipped. Only a few small points exceed 18 ppb (about 0.003 % of mapped area). The highest, about 31 ppb near 62° N, 132° E, is probably an artifact: the titanium map authors warn not to trust high-latitude anomalies. Above 70° latitude (quality 2), the atlas shows the model as unconstrained. No samples there, the WAC titanium map ends at 70° and nobody knows if very cold polar soil retains extra helium (section 8).

### 3. Input data
The analysis grid is 0.25° (1440 × 720 cells), simple cylindrical projection, on the IAU lunar sphere of 1737.4 km radius, longitude positive east from -180° to 180°. A cell is about 7.6 km at the equator. Displayed maps use the same model at 16 pixels per degree (about 1.9 km). Table: TiO₂ (≥2 wt%) LROC WAC, 400 m, 70° S to 70° N, authors flag values above 15 wt% unreliable; TiO₂ (<2 wt% and above 70°) Lunar Prospector GRS, 2° (about 60 km) global; FeO and maturity Kaguya MI, 0.25°, 50° S to 50° N; basemap LROC WAC 64 ppd, about 474 m; height, slope LOLA LDEM_64, about 474 m; sunlight, permanent shadow LOLA (Mazarico 2011), 240 m source averaged to about 950 m, from 65° poleward; temperature Diviner bolometric max and min (Williams 2017), 0.5° global; calibration values, point.

### 4. From concentration to inventory
Apollo cores show implanted gases at roughly constant levels in the top 2 to 3 m because small impacts constantly stir the soil. All published mining designs also work to 3 m. For inventory the atlas uses [code]. This gives about 5 mg/m² per ppb (5 kg per km² per ppb). With the Mare Tranquillitatis median (10.8 ppb) about 54 kg per km²; with 20 ppb, the highest published model estimates, about 100 kg per km².
Results: Mare Tranquillitatis 10.8; western Oceanus Procellarum 10.0; far-side highlands 3.1. Global total to 3 m about 602,000 t. For comparison, Fa and Jin (2007) give about 650,000 t.
Choices that change the total: depth-varying density (Carrier profile) gives 5440 kg per m² of column to 3 m instead of 4980, about 9 % more. Full regolith is more than 3 m thick: about 4 to 5 m in maria and about 10 m in highlands, or about 4 m and 6 m in a 2026 crater-based map. Counting full depth would raise totals, especially in the highlands.
That is why published global totals differ about fourfold (section 7). The atlas gives totals only to 3 m, and says so.

### 5. Calibration and validation
Data. For each Apollo and Luna site we use the "most representative" bulk-soil ³He value compiled by Slyuta et al. (2007). Slyuta et al. present them as strongly bound (implanted) ³He values; they are their selection from earlier lab studies, not new measurements. Titanium is the value the map reads in the cell containing each landing site.
Table, map vs 9 sites: Apollo 11 15.1 measured, 10.5 central, 6.2 to 14.7, TiO₂ 7.7, No, measured lies above; Apollo 12 7.1, 4.9, 0.5 to 9.2, 2.8, yes; Apollo 14 5.7, 3.1, 0 to 7.9, 1.2, yes; Apollo 15 4.4, 3.3, 0 to 8.6, 1.8, yes; Apollo 16 1.4, 2.0, 0 to 6.8, 0.3, yes; Apollo 17 8.0, 9.4, 5.4 to 13.9, 7.0, yes; Luna 16 7.9, 10.6, 4.7 to 14.1, 6.3, yes; Luna 20 3.1, 3.8, 0 to 8.3, 1.3, yes; Luna 24 3.4, 6.9, 1.7 to 10.4, 3.5, yes.
Apollo 11: Slyuta's 15.1 ppb is above the mean of 11 bulk analyses of sample 10084 (11.8 ppb, 9.2 to 17.9). Against 11.8 the map would be closer.
Fit statistics: A R² 0.57, RMSE 2.51, LOO 3.45; B 0.69, 2.12, 3.00; C (not fitted here) 0.60, 2.40.
What this means in plain words: map off by about 2.5 ppb on average at 9 sites; short at Apollo 11 (by 4.6 ppb; measured above range) and over at Luna 24 (about double). Error at a site not used in the fit is larger, about 3.5 ppb, so range widened by 3.45 ppb. Fit uses 9 points; nine points are not enough to pin down a model with so many choices. At these sites the fluence model (A) does not fit better than titanium alone (B); we keep A central because physics demands a fluence term, and B in the range because samples don't confirm it. The 9 sites are on the near side, low to mid latitudes, nearly all maria; nothing calibrates far side or poles. The map compares an average over a 7.6 km cell with a few grams from one spot. Bulk values hide strong grain-size effects; most helium in grains under 100 µm; in an Apollo 17 soil ³He drops from 8.8 ppb in the finest fraction to 1.0 ppb in coarse grains. Samples may have lost helium during collection and storage, perhaps up to 40 %, which would make all values and the calibration too low.
Still outside the fit: Chang'e-5 soil (Oceanus Procellarum, 2020) has a published ³He/⁴He of (4.02 ± 0.11) × 10⁻⁴ and shows ilmenite retains helium best, but its bulk ³He concentration is not yet extracted for our table. We had no access to Chang'e-6 helium results (far side, 2024). Both will be added when possible, each addition a new model version.

### 6. Resolution
Analysis grid 0.25° (about 7.6 km at equator). Displayed maps 16 ppd (about 1.9 km), same formula. Real detail is coarser than pixels: where titanium comes from Lunar Prospector (quality 1 and 2) about 60 km, and a model fitted to 9 sites cannot resolve local variation. Read the map at the scale of a lava plain, not a crater.

### 7. Uncertainty
Shown range is the spread of versions A, B and C in each cell, widened 3.45 ppb each side, plus 1 ppb where titanium from Lunar Prospector. Spread between models, not formal CI. At one of 9 sites (Apollo 11) measured value lies above range. Does not include titanium map errors, magnetotail shielding, or possible sample handling loss (0 % to +40 %). As a rough judgment, not a computed interval, mare values could be off by about half and highland values by a factor of two or more. Published global totals span about fourfold, mostly from depth and density choices: about 650,000 to 660,000 t (Fa and Jin 2007 and 2010), about 1 million t (Wittenberg et al. 1986) and about 2.5 million t (Slyuta et al. 2007, with 87 % in thick highland soil). Our 602,000 t count only the top 3 m and are not directly comparable with full-depth totals.

### 8. Limitations
1. Poles unknown. Model predicts low polar values because polar soils are titanium-poor and get solar wind at low angle. Some authors argue very cold polar soil could retain twice the helium or more (up to about 44 ppb in a theoretical estimate); Crawford (2015) says this "is not currently known". Atlas shows "unconstrained" above 70°. 2. Best places have no samples. 3. Titanium stands in for ilmenite. Glassy titanium-rich soil retains helium poorly: Apollo 17 orange glass has 8.6 wt% TiO₂ but only 1.1 ppb in its finest fraction. Chang'e-5 studies found helium retained in bubbles in the glassy rims of ilmenite grains. 4. Highland titanium is coarse (Lunar Prospector, about 60 km). 5. No maturity term; recent crater ejecta probably contains less helium than the map shows. 6. Concentration is not reserve; scenario tools (sections 9 and 10) are scenarios under assumptions. 7. The picture is static; model does not simulate helium loss over time.

### 9. Prospect score
Ranks places under explicit assumptions, 0 to 100. Not a resource estimate; a classified mineral resource requires on-site sampling. All weights editable, link encodes them so a shared map is reproducible. Filters: no score if (when layer available) mean slope over 15°, rocks covering over 10 % of surface, regolith under 1 m. Factors: clamped linear ramp. Grade 3 to 30 ppb, weight 35; exploitable depth min(regolith, 3 m) 1 to 3 m, 15; terrain = lower of slope score (2° gives 1, 10° gives 0) and rock score (0.5 % gives 1, 5 % gives 0), 20, taking the lower stops a flat but rocky place scoring well; confidence = range width ÷ central, 100 % to 20 %, 10, unmeasured grades penalized; Earth contact by longitude from sub-Earth point: up to 80° gives 1, 80° to 100° gives 0.5, beyond gives 0, 10, avoids relay satellite; sunlight, only above 60° latitude, 40 % to 90 %, 5, near equator about 50 % everywhere; access cos(latitude), 5, product is light, the costly part is bringing the plant. Combination formula; missing layer omitted, weights rescaled, report says which factor is missing. Presets: Balanced (default) 35/15/20/10/10/5/5; Grade only 100/0...; Safe landing 25/10/40/10/10/0/5; Equatorial harvester 40/20/25/0/15/0/0. Template is the multi-criteria method used to rank Artemis III landing regions (Peña-Asensio et al. 2024). We found no published method that combines ³He grade with engineering factors.

### 10. Mining scenario
Calculator answers "what would a machine produce here under these assumptions?". A scenario, not a reserve, never a forecast. Defaults: grade = LHA-1 central; dig depth 3 m (Wisconsin Mark II and III); bulk density 1.66 t/m³, matches Mark II trench (1258 t/h ÷ (11 m × 3 m × 23 m/h)); dig rate 100 t/h, Interlune excavator design target, not demonstrated; hours 3942 h (daytime only, solar heat); fines sieving on: keeps 45 % mass and 90 % ³He; heating 700 °C; released fraction per curve, 0.85 at 700 °C; capture and isotope separation 0.90, assumption chosen so the chain reproduces Mark II output; heat recovery 85 %; heat capacity 0.78 kJ/(kg·K) derived from Wisconsin heater (82 MW for 157 kg/s heated 670 K); electricity 0.28 kWh per tonne dug, from Mark III (350 kW for 1258 t/h); 7430 L/kg from 3.016 g/mol and 22.414 L/mol.
Release curve: 0 at 20 °C, 0.50 at 500, 0.70 at 600 (interpolated, not measured), 0.85 at 700, 0.95 at 800, 0.96 at 900. Measured points: about 50 % around 500 °C and about 95 % around 800 °C in Apollo 11 soil 10084 (Pepin 1970), 80 % to 90 % at 700 °C (Gibson 1971).
Byproducts k (kg per kg ³He, Apollo 11 soil at 700 °C, indicative): hydrogen 6100; helium-4 3100; water 3300; CO 1900; CO₂ 1700; methane 1600; nitrogen 500.
Consistency: with Mark II inputs (1258 t/h, 3942 h, 10 ppb) the calculator gives about 34 kg per year, about 1 km² per year and about 48 GWh of heat, close to the published 33 kg per year. A calibration, not an independent test: capture factor was chosen to match.
What a 100 t/h machine gives (daytime, defaults): about 2.7 kg per year at 10 ppb and 5.4 kg at 20 ppb. For reference, 10,000 liters per year, the largest announced purchase, is about 1.35 kg.
Not included: launch and delivery cost, machine wear and repair, night operation, lunar dust, and energy and cost of shipping product to Earth. Mechanical release (crushing or shaking instead of heating) not modeled: worked in the lab with helium-implanted simulant, not shown in real lunar soil.

### 11. Reproducibility
Model code is in the open processing pipeline (pipeline/he3_model.py), and each published grid carries in its manifest the model id (LHA-1.1) and its inputs. Any change to coefficients, inputs or calibration table creates a new model version and a dated note explaining what changed and why.

### Sources (methodology)
Reference list: titles kept in English; Spanish glosses added for quoted phrases (S8 "takes about six days to cross", S14 "a few dozen liters"); page ranges written "137 a 167".
