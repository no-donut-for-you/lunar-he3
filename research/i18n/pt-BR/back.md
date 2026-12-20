# pt-BR blind back-translation (reviewer pass, 2026-12-19)

Written from pt-BR only, before opening English. Literal on purpose.

## UI: web/src/i18n/locales/pt-BR.json

### meta
- meta.siteName = Helunar
- meta.tagline = The helium-3 atlas of the Moon
- meta.description = See where helium-3 probably is on the Moon, how much there may be and who wants to buy it. Open data, simple words and frankness about what we don't know.

### nav
- nav.home = Story
- nav.atlas = Atlas
- nav.market = Market
- nav.learn = Learn more
- nav.language = Language
- nav.skip = Skip to the content

### home
- home.kicker = The helium-3 atlas of the Moon
- home.title = For four billion years the Sun has been filling the Moon with a rare fuel.
- home.lead = Helium-3 almost doesn't exist on Earth. On the Moon, it is in the dust, in minimal quantities, scattered over millions of square kilometers. Here you see where it probably is, how much there may be and why so many people want it.
- home.start = Start the story
- home.explore = Open the atlas
- home.scroll = Scroll
- home.end = Now explore yourself
- home.endLead = Touch any point of the Moon to see what is there.
- home.legend.he3 = Helium-3, ppb
- home.legend.tio2 = Titanium dioxide, % by mass
- home.legend.sun = Average sunlight, % of the time
- home.legend.estimated = Estimated, not measured
- home.legend.orbit = Measured from orbit
- home.legend.poles = Measured from orbit, only at the poles
- home.progress = Chapters of the story
- home.ogTitle = Where the Moon keeps its helium-3
- home.sources = Sources
- home.sourcesTitle = Sources of the story

### atlas
- atlas.title = Atlas
- atlas.layers = Map
- atlas.legend = Legend
- atlas.loading = Loading the Moon
- atlas.tapHint = Touch any point of the Moon
- atlas.sites = Places
- atlas.search = Search for a place
- atlas.missions = Missions
- atlas.showMissions = Show missions
- atlas.reset = Initial view
- atlas.noWebgl = This map needs WebGL, which is disabled in your browser. The places and reports below keep working.
- atlas.close = Close
- atlas.layer.he3 = Helium-3
- atlas.layer.tio2 = Titanium
- atlas.layer.elevation = Altitude
- atlas.layer.temperature = Temperature
- atlas.layer.illumination = Sunlight
- atlas.layer.basemap = Photo
- atlas.layer.slope = Slope
- atlas.layerHint.he3 = Estimated helium-3 in the upper layer of the soil, in parts per billion by mass
- atlas.layerHint.tio2 = Titanium dioxide in the soil. More titanium usually means more helium-3
- atlas.layerHint.elevation = Altitude above the mean radius of the Moon
- atlas.layerHint.temperature = Midpoint between the day maximum and the night minimum at the surface
- atlas.layerHint.illumination = Portion of time under sunlight near the poles
- atlas.layerHint.basemap = Photo mosaic from NASA's Lunar Reconnaissance Orbiter probe
- atlas.layerHint.slope = Inclination of the terrain. Landing modules and excavators need flat ground, below about 15°
- atlas.back = Back
- atlas.legendMore = Show legend
- atlas.source = Source
- atlas.sourceModel = Our estimate (model {model})
- atlas.he3Inputs = titanium from the maps of NASA's LRO probe camera (Sato et al. 2017), calibrated with soil samples from the Apollo and Luna missions (Slyuta 2007)
- atlas.sourceMore = How we know
- atlas.overflow = Above {max} ppb, the value goes past our richest soil sample: it is extrapolation.

### inspect
- inspect.here = Chosen point
- inspect.he3 = Helium-3
- inspect.he3Range = {low} to {high} ppb
- inspect.perKm2 = About {value} per km² in the upper 3 m
- inspect.tio2 = Titanium dioxide
- inspect.elevation = Altitude
- inspect.temperature = Temperature
- inspect.sunlight = Sunlight
- inspect.terrain = Terrain
- inspect.mare = Dark plain (sea)
- inspect.highlands = Bright highlands
- inspect.nearest = Nearest mission
- inspect.distance = {km} km away
- inspect.report = See report
- inspect.compare = Compare
- inspect.inCompare = In the comparison
- inspect.noData = No data here
- inspect.plain.high = One of the richest points on the Moon.
- inspect.plain.mid = More or less at the Moon's average.
- inspect.plain.low = Poorer than most of the Moon.
- inspect.range = {low} to {high}
- inspect.polarNote = Near the poles, our model has no sample to check. Some scientists think the cold retains more helium-3 there; nobody measured.
- inspect.placeholder = Preview data: the helium-3 layer is not yet the final one.
- inspect.landingSite = Landing site
- inspect.percentile = Richer than {p}% of the Moon
- inspect.scaleLow = Poorer
- inspect.scaleHigh = Richer
- inspect.dayNight = Day / night
- inspect.dayNightValue = {day} / {night}
- inspect.slope = Slope
- inspect.provenance = Helium-3 is an estimate from our open model {model}, not a measurement. The other lines are data from NASA's LRO probe.
- inspect.lowTiNote = Here titanium is below what the camera in orbit can measure, so we use the coarser Lunar Prospector map and widen the range.

### report
- report.title = Report
- report.radius = Area: circle of {km} km radius
- report.inPlace = Helium-3 in place
- report.recoverable = Recoverable according to a paper design
- report.efficiency = Portion a machine could extract
- report.depth = Depth
- report.regolith = Soil to move for 1 kg of helium-3
- report.trucks = about {n} large mining trucks
- report.valueNote = It is not the value of this site: no lunar helium-3 has been collected to date, and large volumes would change the price.
- report.conditions = Conditions
- report.missions = Nearby missions
- report.share = Share
- report.copied = Link copied
- report.download = Download CSV
- report.method = How we estimate this
- report.uncertainty = Published global estimates differ by about four times. We show our range.
- report.area = Area: radius of the circle
- report.recoverableNote = Assumptions of the 1990s Wisconsin miner, never tested on the Moon. It is not a reserve.
- report.price = Price today on Earth
- report.priceValue = {low} to {high} dollars per liter ({lowKg} to {highKg} million dollars per kg)

### compare
- compare.title = Compare places
- compare.empty = Add up to 3 places from the atlas to compare them here.
- compare.remove = Remove
- compare.clear = Clear
- compare.open = Compare ({n})
- compare.emptyOne = Add up to 3 places through each one's panel to compare them.

### market
- market.title = Helium-3 market
- market.lead = Who produces, who buys, how much it costs. Each number has a source and date.
- market.updated = Updated on {date}
- market.price = Price
- market.priceNow = Price today
- market.priceHistory = Price history
- market.supply = Where it comes from today
- market.demand = What it is used for
- market.contracts = Contracts
- market.companies = Companies
- market.missions = Missions to follow
- market.timeline = Timeline
- market.sources = Sources
- market.confidence.verified = Verified
- market.confidence.secondary = Reported in the news
- market.confidence.uncertain = Not confirmed
- market.estimate = estimate
- market.perLiter = per liter of gas
- market.priceScale = Our estimate {estimate} on a scale from 0 to 4,000 dollars per liter; the industry reports {reported}
- market.reportedRange = Reported by the industry
- market.ourEstimate = Our estimate
- market.historyLead = Each bar goes from the lowest to the highest price published in the period. The scale is logarithmic because prices rose more than fifty times.
- market.supplyLead = Liters of helium-3 gas per year, when there is a published number.
- market.supplyUnknown = No published annual number
- market.litersYear = L/year
- market.demandLead = What the gas is used for and where demand is going.
- market.trend.up = Rising
- market.trend.down = Falling
- market.trend.flat = Stable
- market.deal.buyer = Buyer
- market.deal.seller = Seller
- market.deal.what = What
- market.deal.signed = Signed
- market.external = opens another site
- market.more = More
- market.today = Today
- market.confidenceHint.secondary = Reported by the press or secondary sources, without confirmation by the parties
- market.confidenceHint.uncertain = Not confirmed: estimates, plans or a single unverified source
- market.chart.official = Official sales (US DOE)
- market.chart.reported = Reported market prices
- market.chart.estimate = Our estimate today
- market.chart.today = Today
- market.chart.axis = US dollars per liter of gas, logarithmic scale. Hover the mouse or focus a bar to see details.
- market.chart.table = See as a table
- market.chart.period = Period
- market.chart.price = Price per liter
- market.chart.note = Note

### learn
- learn.title = Learn more
- learn.method = How the map works
- learn.glossary = Glossary
- learn.faq = Questions
- learn.about = About and credits
- learn.forScientists = For scientists
- learn.sources = Sources
- learn.methodLead = What goes into the map, the formula and the degree of certainty.
- learn.glossaryLead = Each word of this site in a simple sentence.
- learn.faqLead = Frank answers to the most common questions.
- learn.aboutLead = Who makes Helunar, data credits, license and how to cite.
- learn.onThisPage = On this page
- learn.modelMeta = Model {model} · Updated on {date}
- learn.cite.title = Cite this page
- learn.cite.copy = Copy citation
- learn.cite.copied = Copied
- learn.cite.method = Helunar ({year}). {title}. Model {model}, updated on {date}. {url}
- learn.data.title = The data behind each number
- learn.data.lead = Each atlas layer comes from one of these public datasets. Model {model}, grids generated on {date}.
- learn.data.provider = Supplier
- learn.data.resolution = Resolution and coverage
- learn.data.license = License
- learn.data.reference = Reference
- learn.az = Go to the letter
- learn.linkTo = Link to {term}
- learn.heading = How we know and what the degree of certainty is
- learn.intro = Nobody has measured helium-3 on the whole Moon. These pages explain how the map is estimated, what each word means and where each number comes from, so you can judge on your own.
- learn.mostAsked = Most common
- learn.allQuestions = All questions

### footer
- footer.data = Data: NASA, USGS, JAXA, ISRO and published research. Estimates, not measurements.
- footer.open = Open data, open method.
- footer.cite = Cite
- footer.mission = An open atlas of helium-3 on the Moon: where it may be, how much there is and what it would take to obtain it.
- footer.explore = Explore
- footer.sources = Data and credits
- footer.license = Data CC BY 4.0 · Model LHA-1.0 (note: rest of site says LHA-1.1)
- footer.credits = NASA LRO, USGS, JAXA Kaguya, ISRO and published research.

### units
- ppb = ppb; wtPct = % by mass; m = m; km = km; kg = kg; t = t; celsius = °C; pct = %

### sites
- tranquillitatis.name = Sea of Tranquility; iau = Mare Tranquillitatis; blurb = A dark lava plain rich in titanium, and one of the best candidates for helium-3. Apollo 11 landed at its edge.
- procellarum.name = Ocean of Storms; blurb = The largest dark plain of the Moon. Parts of it are rich in titanium and old, two good qualities for helium-3.
- imbrium.name = Sea of Rains; blurb = An enormous impact basin filled by lava. Some flows are rich in titanium, others not.
- serenitatis.name = Sea of Serenity; blurb = A round lava plain beside the Sea of Tranquility, with less titanium in the center.
- crisium.name = Sea of Crises; blurb = An isolated lava plain on the eastern edge. Luna 24 and Blue Ghost 1 landed here.
- fecunditatis.name = Sea of Fecundity; blurb = A lava plain where Luna 16 collected soil in 1970.
- apollo11.name = Apollo 11 landing site; iau = Statio Tranquillitatis; blurb = Where the first human beings walked on the Moon. Its soil is among the richest in helium-3 ever measured.
- apollo17.name = Apollo 17 valley; iau = Taurus-Littrow; blurb = The last Apollo landing. The geologist Harrison Schmitt, who later defended lunar helium-3, collected the soil from here.
- rumker.name = Chang'e 5 landing site; iau = Mons Rümker region (English word "region" left untranslated); blurb = Young lava where China collected soil in 2020. Later it was discovered that the samples contain helium-3.
- aristarchus.name = Aristarchus plateau; blurb = One of the brightest points of the Moon, a recent crater on volcanic terrain. Recent soil keeps little helium-3.
- tycho.name = Tycho crater; blurb = A young, bright crater in the highlands. Little titanium and recent soil, so little helium-3. A good contrast.
- vonkarman.name = Von Kármán crater; blurb = On the hidden side, where Chang'e 4 made the first landing on that face, in 2019.
- spa.name = South Pole-Aitken basin; blurb = The oldest and largest basin of the Moon, on the hidden side. Little titanium, but very cold.
- shackleton.name = Shackleton crater; blurb = At the south pole. The rim gets sun almost all the time, the floor almost never. Target of Artemis and Chang'e 7.
- peary.name = Peary crater; blurb = Near the north pole, with rims that stay under sunlight for long periods.

### places
- places.kind.mare = Dark plain; highland = Highlands; polar = Pole; landing = Landing site
- places.all = All; places.filter = Filter places; places.none = No place matches.

### about
- about.title = About Helunar
- about.what = Helunar is an open atlas of helium-3 on the Moon. It turns published science and public mission data into maps and simple answers, for curious people and for professionals.
- about.why = Helium-3 is becoming a real market, but what is known about where it is stays scattered in scientific articles. We gather everything in one place, with every source in sight and every estimate given as a range.
- about.credits = Data credits
- about.creditsLead = Helunar leans on the work of the teams below. Their data are public; any error in the use we make of them is ours.
- about.license = License
- about.licenseBody = Our maps and derived data are free to use under the CC BY 4.0 license. Give credit to "Helunar" and to the original data sources.
- about.cite = How to cite
- about.contact = Contact
- about.contactBody = Corrections, data and research collaborations are welcome.

### pro
- pro.title = For professionals
- pro.lead = A ranking under declared assumptions and a mining scenario. It is not a resource estimate: nobody has collected samples in these places yet.
- pro.score = Prospecting score
- pro.scoreOf = {n} of 100
- pro.blocked = Failed on a hard limit
- pro.preset = Weights
- pro.presets: balanced = Balanced; grade = Grade only; lander = Safe landing; harvester = Equatorial harvester (feminine machine)
- pro.factor: grade = Helium-3 grade; depth = Useful depth; terrain = Flat, few rocks; confidence = Degree of certainty; comms = Direct line of sight of Earth; power = Sunlight for energy; access = Easy to reach
- pro.gate: slope = Slope above 15°; rocks = Rocks above 10%; regolith = Soil with less than 1 m
- pro.missing = Not included yet: {list}.
- pro.scenario = Mining scenario
- pro.scenarioNote = A scenario under assumptions, not a forecast.
- pro.in: ppb = Grade; rate = Plant rate; units = Machines; hours = Hours per year; depth = Depth; temp = Heating; sieve = Sieve the fine grains first
- pro.out: he3 = Helium-3 per year; liters = {n} L of gas; dug = Soil dug per year; area = Area per year; heat = Heat needed per year; power = Heater power in operation; electric = Electricity per year; value = Value per year at today's price; byproducts = Also released per year; for1kg = Machines for 1 kg per year; eff = Total recovery
- pro.how = How this is calculated
- pro.howBody = Soil dug = machines × rate × hours. Helium-3 = soil × grade × recovery, where recovery = fines retained × release at the heating temperature × capture (0.9). Heat = heated soil × 0.78 kJ/kg·K × temperature rise × (1 − heat recovery of 0.85). Standard plant: 100 t/h (Interlune's declared target). Check: the 1980s Wisconsin Mark II miner (1,258 t/h, 10 ppb) gives about 34 kg per year.
- pro.gas: Hydrogen, Helium-4, Water, Carbon monoxide, Carbon dioxide, Methane, Nitrogen
- pro.weight = weight {n}%
- pro.level: Low, Reasonable, Good, Strong
- pro.machine = Machine; pro.process = Process

## Content: content/pt-br/story.md

- Title: Helium-3 on the Moon: the story in nine steps
- From the Sun to the soil. Figure: about 1 in 2,400; helium-3 atoms for each helium-4 atom in the solar wind (published values 1 in 2,200 to 1 in 2,700). Body: The Sun blows into space a thin flow of particles, called solar wind. Earth's air and magnetic field keep this wind away from our ground. The Moon has neither, so the particles hit the surface directly and get stuck in the dust, a bit at a time, for billions of years. Most is hydrogen. A few percent are helium, and a minuscule share of that helium is the light, rare form, helium-3.
- Why titanium matters. Figure: 10 to 100 times; how much better the mineral ilmenite retains helium than the other common Moon minerals. Body: Not all lunar dust keeps helium the same way. A dark, titanium-rich mineral called ilmenite retains the gas much better than the others. That is why soils formed from titanium-rich lava tend to have more helium-3. Satellites can map titanium from orbit, which lets us estimate helium-3 in places nobody visited. Even so, helium-3 is extremely rare: about 4 parts per billion in a typical soil sample.
- Old soil keeps more. Figure: 2 to 3 m; depth over which Apollo drill cores show roughly the same amount of solar wind gas. Body: The longer a patch of soil was exposed to the solar wind, the more helium it accumulated. Scientists call this maturity. Young craters, like Copernicus here, throw out new rock, which looks bright because it was exposed briefly. Small meteorites keep stirring the top layer, which mixes the helium through the first meters.
- Where the best spots are. Figure: about 10 to 11 ppb; median of our central estimate on the plains richest in titanium (Sea of Tranquility, west of the Ocean of Storms); some spots exceed 18 ppb, above any sample, and the range at each spot is wider. Body: Combine titanium and sunlight and two dark plains stand out on the visible side: the Sea of Tranquility, where Apollo 11 landed, and the enormous Ocean of Storms. In our model, the hidden side receives more solar wind, because the visible side is in the shadow of Earth's magnetic tail for a few days every month, but how much more has not yet been measured. And the hidden side has few titanium-rich plains: its highlands come to about 3 ppb.
- How much there is. Figure: about 50 to 100 kg per km²; helium-3 in the upper 3 m of the richest soil, at 10 to 20 ppb (from our median on the best plains to the largest published estimates). Body: Our map gives about 600 thousand tonnes of helium-3 in the upper 3 meters. Published estimates for the whole Moon go from about 650 thousand to about 2.5 million tonnes. The difference is large mainly because the studies assume different soil depths and densities, and different amounts of helium in the highlands. Either way, it is very spread out. Even in the best places, a square kilometer of terrain, dug to 3 meters depth, holds only some 50 to 100 kilos of helium-3.
- What extraction would be like. Figure: about 130 tonnes; soil to dig for 1 gram of helium-3 at 11 ppb, our median on the best plains, with realistic recovery (about 75 tonnes at 20 ppb). Body: Helium-3 is not in pockets that can be drilled. One would need to gather loose soil, sieve the finest dust and heat it to about 700 °C. That releases 80 to 90% of the trapped helium-3. Then it must be separated from much larger amounts of hydrogen and common helium. The hard part is scale: machines would have to dig and heat enormous amounts of soil for a very small yield.
- Who wants it and why. Figure: up to 10,000 liters per year; helium-3 that cooling-system maker Bluefors agreed to buy from Interlune, from 2028 to 2037 (about 1.35 kg). Body: Today demand does not come from power plants. It comes from ultracold refrigerators used in quantum computers and physics labs, and from radiation detectors. On Earth, helium-3 comes mainly from the slow decay of tritium, and only a few thousand liters become available per year. That is why some buyers have already signed contracts for helium-3 from the Moon, before anyone has collected any amount.
- Could it supply the Earth? Figure: about 500 km² per year; rich soil to dig, 3 m deep, to generate 10% of world electricity forecast for 2040. Body: In theory, helium-3 could feed a type of fusion that generates little radioactive waste. One gram could release as much heat as burning about 24 tonnes of coal. But no reactor has produced energy with it to date, and this fuel needs to be about three times hotter than in today's main fusion experiments. Supplying a tenth of the world's electricity would require digging hundreds of square kilometers per year.
- What we still don't know. Figure: 9 sites; landing sites with measured helium-3, used to fit our map, all on the visible side. Body: Our map is an estimate fitted with soil from only 9 places, and even there it misses by about 2.5 ppb on average. The richest spots on the map never had samples collected. Part of the helium may have escaped from the samples on the way to Earth, so the real values may be higher. Nobody knows how much helium the very cold poles retain, so the map marks them as "without data backing". And nobody has shown yet that mining helium-3 can give profit.
- Sources: each chapter's list covers the highlighted number and all numbers in the text. M1 to E1 back-translate to the same ids, numbers and citations (checked line by line: 10.8, 10.0, 3.1 ppb; 602,000 t at 1,660 kg/m³; 18 ppb; S1 0.10 g/m², 2 × 10⁸ kg, 500 km², 40,000 TWh, 50%, 0.04, 40%; S2 4.2 ± 3.4 ppb, 3.59; S3 4.2, 3.75, 4.02 × 10⁻⁴; S5 >20 ppb, 6.5 × 10⁸ kg; S9 thousands of liters; S10 10,000 L ≈ 1.35 kg at 7,430 L/kg; S22 4.6 × 10⁻⁴, 75 t at 20 ppb, 80 to 90% at 700 °C; S23 2.47 million t; S25 10 to 100 times, 0.083 to 0.114 g/m²; E1 0.69 = 90% × 85% × 90%, 130 t at 11 ppb, 72 t at 20 ppb, 5 kg per ppb, 163 MWh, 18.35 MeV, 24 MJ/kg, 24 t, 20 keV vs 60 keV).

## Content: content/pt-br/faq.md

- Title: Questions people ask
- What is helium-3? A light, rare form of helium. Common helium has two neutrons; helium-3 has one. On Earth it is so rare that most supply is obtained as a by-product of tritium, a radioactive gas that slowly becomes helium-3.
- Why is there helium-3 on the Moon and so little on Earth? The solar wind brings helium-3. Earth's air and magnetic field keep that wind away from the ground, and helium that reaches our air slowly escapes to space. The Moon has no air nor global magnetic field, so for billions of years the wind has been nailing helium-3 into its dust.
- How much is there? Our map gives about 600 thousand tonnes in the upper 3 meters. Published estimates for the whole Moon go from about 650 thousand to about 2.5 million tonnes, mainly because studies assume different soil depths. It is very spread out: a cubic meter of typical soil holds about 0.007 gram.
- How certain is the map? Not very, and we show that. We fitted the map with soil from 9 landing sites, all on the visible side. At those sites it misses by about 2.5 ppb on average, gives double the real value at Luna 24 and stays below the measured value at Apollo 11, which is above the range we show. We show a range everywhere; read the range, not only its middle. Above 70° latitude we claim nothing.
- Where are the best places? In the dark lava plains rich in titanium, above all the Sea of Tranquility and the Ocean of Storms, on the visible side. Our model puts their middle at about 10 to 11 ppb, with some spots above 18; an older model gives more than 20 ppb. In our model the hidden side receives more solar wind, but how much more has not been measured, and it has few such plains. The poles are an open question.
- Is it worth mining? Nobody knows yet. Helium-3 sells at a very high price because it is scarce, and some buyers have signed advance contracts. But even on the richest plains one would need to dig about 130 tonnes to get one gram, at our median grade. A machine digging 100 tonnes an hour during the day would produce there only some 3 kilos a year. Nobody has shown yet that this can give profit.
- How much is it worth? There is no public market price. Recent estimates are about 2,000 to 2,700 dollars per liter of gas. Interlune, a company that plans to mine it, puts the price at about 20 million dollars per kilogram, which gives about 2,700 dollars per liter. These are estimates and company claims, not market data.
- Could it supply the Earth? Not so soon, and maybe never. It would take a type of fusion reactor that does not yet exist and that would have to run about three times hotter than today's main fusion experiments. A review concluded that supplying only a tenth of the world's electricity would require digging about 500 square kilometers of the richest soil every year.
- Is helium-3 fusion clean? Cleaner than some options, but not totally. The main reaction generates no neutrons, which are what makes reactor parts radioactive. But some side reactions between deuterium atoms cannot be avoided, and these generate neutrons.
- What is it used for today? Mainly for cooling and detecting. Special refrigerators use it to reach a minuscule fraction of a degree above absolute zero, which many quantum computers and physics experiments need. Each contains a few dozen liters. It is also used in neutron detectors, for security and research, and in some medical lung exams.
- Is it legal to mine the Moon? The question is not settled. The 1967 Outer Space Treaty says no country can claim the Moon, but does not say clearly whether companies can extract and sell resources. A 1979 treaty calls the Moon's resources common heritage of humanity, but few countries joined it. A 2015 US law says its citizens can own what they collect, and 79 countries signed the Artemis Accords, which adopt a similar view. Others disagree.
- Who is trying to get it? The startup Interlune signed purchase contracts, among them one of 3 liters for the US Department of Energy by April 2029. It plans to send a camera to the Moon in 2027 and a small extraction test in 2028. Magna Petra plans to measure helium-3 from a rover. Chinese scientists study it in Chang'e-5 soil. Nobody has collected helium-3 on the Moon so far.
- Would mining damage the Moon? It would stir up large areas of surface soil, which also keeps a record of the Sun's history. Dust raised by machines and landing modules could damage other missions and historic places, such as the Apollo landing sites. NASA published recommendations to keep away from those sites, but they oblige no one.
- Could anything else be taken from the soil? Yes, and in much greater quantity. For each kilogram of helium-3, heating the soil also releases about 6 tonnes of hydrogen, 3 tonnes of common helium and 3 tonnes of water, plus some carbon and nitrogen gases. On the Moon, this could be more useful than helium-3 itself, for example as rocket fuel.
- Where does your data come from, and can I use it? From published science: lab results with Apollo and Luna samples, and maps made by probes in lunar orbit, from NASA, JAXA and other agencies. Each layer links to its sources and to our method page. Our maps and data can be downloaded and reused under a Creative Commons Attribution license, as long as you credit us and the original missions.
- Sources: S7, S16 to S27b back-translate to the same ids, dates, figures (20 million USD/kg, 7,430 L/kg, about 2,700 USD/L; 2,000 to 2,600 and 2,500 USD/L; 79 signatories 2026-12-13; 3 L by April 2029; thousands of L/yr 2029 to 2035; up to 10,000 L/yr 2028 to 2037; about 17 parties; Griffin-1 about January 2027).

## Content: content/pt-br/glossary.md

- Helium-3: a light, rare form of helium, with one neutron instead of two. / Stable isotope, 2 protons 1 neutron, molar mass 3.016 g/mol; about 7,430 liters of gas at standard conditions per kilogram.
- Helium-4: the common helium of party balloons, by far the most abundant kind. / In the solar wind, ³He/⁴He is between about 3.75 and 4.6 × 10⁻⁴ by atom number, depending on the measurement.
- Isotope: one of the versions of one element that differ only in weight. / Nuclides with same Z, different N.
- Solar wind: a continuous flow of electrically charged particles the Sun blows into space. / Mostly protons, He/H about 0.04 by number; ³He about 0.002% of nuclei.
- Implantation: how solar wind particles get buried in the outer layer of tiny dust grains. / Ions stop in the outer 14 to 32 nm, so fine grains, with more surface per gram, carry most gas.
- Regolith: loose layer of dust and broken rock covering the Moon. / About 4 to 5 m on maria, about 10 m in highlands; 2026 crater-based map gives about 4 m and 6 m. Mean grain about 60 µm.
- Lunar sea (Latin: mare, plural maria): a dark, flat plain of old cooled lava. / Basaltic plains covering about 16% of the surface, mostly on the visible side.
- Highlands: the bright, older, crater-filled parts. / Feldspar-rich (anorthositic) crust, poor in TiO₂; Apollo 16 highland soil about 1.4 ppb ³He.
- Ilmenite: dark mineral of iron, titanium and oxygen that retains helium well. / FeTiO₃, retains implanted He 10 to 100 times better than pyroxene, olivine or plagioclase.
- Titanium dioxide: the amount of titanium in the soil, used as a clue to where ilmenite is. / Mass percent, from LROC WAC where at or above its 2 wt% detection limit, and from Lunar Prospector below that and above 70°. Indirect indicator of ilmenite, not a direct measurement.
- Maturity: how long a patch of soil was exposed to the Sun at the surface. / Measured from orbit by OMAT (lower = more mature). Shown as context; LHA-1.1 does not use it.
- Impact stirring: slow mixing of the top layer by small meteorite hits. / Impact stirring (in English, gardening) that keeps implanted gases roughly constant in the upper 2 to 3 m.
- Magnetotail: the long tail of Earth's magnetic field, which protects the Moon from solar wind a few days every month. / Moon inside it about 4.5 days of each 29.5-day orbit, around full Moon, and still crosses the plasma sheet part of that time. In LHA-1.1 the near-side center gets 0.65 of far-side fluence; samples cannot confirm.
- Fluence: total number of particles that hit a surface over time. / Time-integrated flux; LHA-1 normalized fluence falls with cos(latitude), lower on the visible side.
- ppb: a way to count something very rare: 1 ppb = 1 gram in every 1,000 tonnes. / Always by mass (ng/g).
- Inventory: our estimate of total helium-3 in the soil of an area. / Concentration × bulk density × depth × area; 1,660 kg/m³ and 3 m, 1 ppb ≈ 5 mg per m².
- Bulk density: how much a volume of loose soil weighs, counting air spaces. / 1,660 kg/m³ usual mean; density rises with depth.
- LHA-1: the name of our model, so you always know which version made a map. / Version 1.1: C = (1.671 + 1.098·TiO₂) · Fn / 0.649 [reads to a Brazilian as one thousand six hundred seventy-one plus one thousand ninety-eight, divided by 0.649 with a point], fitted on 9 sites; R² 0.57, RMSE 2.51 ppb, leave-one-out 3.45 ppb.
- Range: the low and high values between which we think the real number probably is. / Per cell min and max of three model versions, widened by 3.45 ppb, plus 1 ppb where titanium comes from Lunar Prospector. A spread between models, not a formal confidence interval.
- PSR: a spot near the poles, usually a crater floor, where sunlight never arrives. / About 31,000 km², measured temperatures below 40 K.
- Cold trap: a place so cold that gases arriving there can freeze and stay. / Unknown whether helium is retained more in cold polar regolith; the model is shown as without data backing above 70°.
- Remote sensing: measuring the Moon from orbit with cameras and other instruments, without touching it.
- Sample return: a mission that brings real lunar soil to Earth so labs can measure it. / Apollo 11 to 17, Luna 16, 20, 24, Chang'e-5 (2020), Chang'e-6 (2024, far side).
- Volatiles: substances that turn into gas easily when heated. / Mostly released between 300 and 900 °C.
- Extraction: taking the trapped gas out of the soil, usually by heating. / About 50% by 500 °C, 80 to 90% at 700 °C, about 95% by 800 °C. Release by grinding or stirring under study, not proven on real lunar soil.
- Beneficiation: sieving soil to heat only the fine dust. / Keeping grains under 50 to 100 µm keeps about 45% of mass, about 90% of He.
- Prospecting score: a 0 to 100 grade of how good a place looks for mining, with rules you can change. / Weighted mean of ramp factors after slope, rock and depth filters. Not a resource estimate.
- Dilution refrigerator: a machine that cools things to a minuscule fraction of a degree above absolute zero, using helium-3. / ³He/⁴He mix, millikelvin; each contains a few dozen liters of ³He, recirculated, not consumed.
- D-He3 fusion: joins deuterium with helium-3 and generates less radioactive waste. / 18.35 MeV, about 163 MWh per gram; best near 60 keV, about 3 times hotter than D-T; D-D side reactions still make some neutrons.
- Tritium: radioactive hydrogen that slowly becomes helium-3; main source on Earth. / Half-life 12.3 years; US ³He recovered at Savannah River Site, sold by DOE Isotope Program.

## Content: content/pt-br/methodology.md

- The short version: Nobody measured helium-3 on the whole Moon. Lab values from 9 Apollo and Luna landing sites fit the map, all on the side facing Earth. Chang'e-5 and Chang'e-6 soils were measured too, but their values are not yet in our fit. Everywhere else, we estimate. / LHA-1.1 uses two clues: titanium from orbit (ilmenite-rich soils retain helium best), and how much solar wind a place gets; the near-side center gets about 65% of the far side, because Earth's magnetic tail covers it a few days each month. Samples cannot confirm this. / At the 9 sites the map misses by about 2.5 ppb on average, and Apollo 11 lies above its range. Above 70° we claim nothing.
- 1. What is mapped: table with C (ppb by mass), C_low/C_high, quality code Q 0/1/2, I in g/m² to 3 m, M = Σ I · A_cell in tonnes.
- 2. Model: follows Fa and Jin (2007) and Johnson et al. (1999); linear in TiO₂, proportional to fluence; original coefficients not open, so LHA-1 fits its own on published site values; v1.1 fits on the map's own TiO₂. Step 1 titanium from LROC WAC at or above 2 wt%, averaged to 16 ppd; below that WAC gives a fill value, so Lunar Prospector GRS is used there and above 70°; floor 0.3 wt%; quality code. Step 2 fluence formula (code block unchanged); f = 4.5/29.53 = 0.152; s = 0.77 with plasma sheet about 25 of about 108 hours (10 to 40 h per month); Fn 0.65 near-side center, 1.00 far-side equator. Samples cannot constrain shielding; s 0 to 1 gives leave-one-out 2.87 to 3.74 ppb, best with none; keep s = 0.77 for physics and B in range. Step 3 formula in code; 0.649 is mean Fn of six Apollo sites. Step 4 table: A (1.671 + 1.098·T) · Fn / 0.649; B 1.950 + 1.209·T; C 1.379 + 1.072·T, R² = 0.81 [a Brazilian reads 1.950 as one thousand nine hundred fifty]. Step 5 range code; 3.45 is leave-one-out RMSE; extra 1 ppb for coarse 60 km LP titanium. Step 6 no maturity coefficient, OMAT as context layer. Step 7 above 18 ppb flagged as extrapolation; highest bulk value 17.9 ppb (10084); not clipped; about 0.003% of area; highest about 31 ppb near 62° N, 132° E, probably artifact. Above 70° not backed by data.
- 3. Inputs: grid 0.25° (1,440 × 720), simple cylindrical, IAU sphere radius 1,737.4 km, east-positive -180° to 180°, cell about 7.6 km; display 16 ppd (about 1.9 km). Table of datasets with same resolutions and credits.
- 4. Concentration to inventory: drill cores constant to 2 to 3 m; designs dig to 3 m. Code block: ρ = 1,660 kg/m³ [reads to a Brazilian as one point sixty-six kilograms per cubic meter]. About 5 mg/m² per ppb; 10.8 ppb gives about 54 kg/km²; 20 ppb about 100 kg/km². Results 10.8, 10.0, 3.1. Global about 602,000 t vs Fa and Jin about 650,000 t. Depth-dependent density 5,440 vs 4,980 kg/m², about 9% more; full regolith 4 to 5 m / 10 m or 4 m / 6 m. Totals differ about four times.
- 5. Calibration: Slyuta "most representative" bulk values, strongly bound ³He, a selection not new measurements; table identical to the numbers; Apollo 11 15.1 above the 11.8 mean (9.2 to 17.9). Fit stats A 0.57 / 2.51 / 3.45; B 0.69 / 2.12 / 3.00; C 0.60 / 2.40. Plain-words bullets: same facts (4.6 ppb low at Apollo 11; about 2 times at Luna 24; about 3.5 ppb out-of-fit; 9 points; A not better than B; near side only; 7.6 km cell vs grams; 8.8 to 1.0 ppb grain-size; up to 40% loss). Chang'e-5 ratio (4.02 ± 0.11) × 10⁻⁴; Chang'e-6 not available.
- 6. Resolution, 7. Uncertainty, 8. Limitations: same facts and numbers (0% to +40%; mare about half, highlands factor two or more; 650,000 to 660,000 t, about 1 million t, about 2.5 million t with 87% in highlands; 602,000 t; up to about 44 ppb; "is not currently known"; orange glass 8.6 wt% and 1.1 ppb).
- 9. Prospect score: gates 15°, 10%, 1 m; ramp formula; factor table weights 35/15/20/10/10/5/5; presets identical; template Peña-Asensio et al. 2024.
- 10. Mining scenario: defaults table identical (1.66 t/m³, 100 t/h, 3,942 h, 45%/90%, 700 °C, 0.85, 0.90, 85%, 0.78 kJ/(kg·K), 0.28 kWh/t, 7,430 L/kg); release curve identical; code block formulas, with "liters = He3 × 7,430" [reads to a Brazilian as seven point four three]; by-products 6,100 / 3,100 / 3,300 / 1,900 / 1,700 / 1,600 / 500; consistency 34 kg, 1 km², 48 GWh vs 33 kg; 2.7 and 5.4 kg per year; 10,000 L about 1.35 kg; not included list identical.
- 11. Reproducibility and sources: same.
