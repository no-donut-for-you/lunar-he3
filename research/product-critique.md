# Helunar product critique (2026-12-19)

Walked on http://localhost:4380 as three personas: a 16-year-old on a phone (390x844 iframe), an Interlune site-selection engineer on desktop (1440x757), and a journalist checking a claim. Languages checked: en, ja, pt-br (plus a crawl of all 8 locales for raw i18n keys).

Overall verdict: the science writing is the best I have seen on this topic. The story is clear, the method page is honest to a fault, the market page is a real asset. What lets it down is the last mile: numbers that disagree between screens, a broken citation, a "0 ppb" at the poles that the method page says you cannot claim, and a "download the data" promise that only delivers a summary CSV. Professionals will forgive ugly; they will not forgive inconsistent.

Task log:

| Task | Result | Clicks |
|---|---|---|
| Understand He-3 in 60 s | Pass. Hero plus chapter 1 does it. On mobile the Moon image pushes "Start the story" below the fold. | 0 to 1 |
| Find the richest place and how much | Partial. No "richest" answer anywhere in the atlas. Places list shows Ocean of Storms 12.4 ppb, but the story says western Procellarum median is 10.3 and Tranquillitatis 11.3, while Places shows Tranquility at 9.7. Which number is true? | 2 (Places) then confusion |
| Compare two places | Works, 6 clicks (Places, row, Add, Places, row, Add, Compare). Compare table has no ranges, no tonnes, no slope, no export, and "Sunlight n/a" with no reason. | 6 to 7 |
| Number and source into a citation | Fails. Share sends only "Atlas · Helunar" plus a URL. The method page "Cite this page" prints "Helunar (Sat ). ... updated Sat Dec 19 2026 01:00:00 GMT+0100 (Central European Standard Time)". | dead end |
| Download data | Partial. "Download CSV" exists only at the bottom of the Full report: area stats per layer, nice provenance header, CC BY 4.0. No grids, no GeoTIFF, no API (/api/ and /data/ are 404). FAQ says "Our maps and data can be downloaded", which is not true yet. | 3 plus scrolling |
| Switch to Japanese and Portuguese | Mostly fine, text is translated, layout holds. Raw keys show in every locale (below). Small issues: Japanese range "5から13.4 ppb" reads badly (use "5〜13.4 ppb"); the picker shows "日本語" for Japanese but only "PT" for Portuguese. | 2 |

## Top 10 issues, ranked by impact

1. **Poles show "0 ppb" and "about 0 g per km²".** Shackleton and Peary appear in Places as 0 ppb, and the Shackleton panel shows a big orange "0" with "Poorer than most of the Moon". The method says "Above 70° latitude we make no claim" and the story says the poles are "not constrained". Showing a confident zero for the most strategic places on the Moon does more damage to trust than anything else on the site. A journalist will quote "zero helium-3 at the south pole".
   Fix: above 70° show "Not constrained" in place of the number, put the range (0 to 6 ppb) under it, draw a hatched polar cap on the map, and drop the "poorer than most" sentence. Sort polar places last with a dash and no number.

2. **The same place gives different numbers on different screens.** Tranquillitatis: story and method say median 11.3 ppb, Places says 9.7, the 150 km site report CSV gives a mean near 10.7. A clicked point read 7.9 ppb while its own 50 km report read 10.7 ppb mean, and TiO₂ went from 5.3 to 7.3 wt% between panel and report. Ocean of Storms "12.4" is one 250 km circle in a hot spot of a 4-million-km² region, but it is labeled as the whole Ocean of Storms.
   Fix: label every number with what it is: "cell value at center", "mean over 150 km circle" or "median over the whole mare". Use one statistic (median over a defined polygon) for named places, and say which in a tooltip. Rename circle places to "Ocean of Storms, richest area (250 km)".

3. **Citation is broken and Share carries no evidence.** "Helunar (Sat ). ... Sat Dec 19 2026 01:00:00 GMT+0100 (Central European Standard Time)" is a raw JavaScript date. The About citation "Helunar (2026). ... https://helunar.com" has no version and no access date. Share from a point gives only the page title.
   Fix: format dates (ISO or locale), add "Cite this value" in the point panel and site report that copies: value, range, coordinates, radius, model LHA-1.1, data release date, permalink. Example: "Helunar LHA-1.1 (release 2026-12-19). He-3 9.7 ppb (range 5 to 13.4) at 8.50° N, 31.40° E. https://helunar.com/en/atlas/?at=8.5,31.4. Accessed 2026-12-19." Put model id in the URL.

4. **Raw i18n keys on every page, in every language.** "footer.licence" in every footer; "about.licence" and "about.licenceBody" as the licence heading and body on About. The licence is exactly what a professional looks for.
   Fix: add the strings in all 8 locales; add a build check that fails on any rendered `word.word` key.

5. **No real data access.** The CSV is a per-site summary. There is no download of the 0.25° grids (C, C_low, C_high, Q, I), no GeoTIFF or NetCDF, no API, no manifest or checksum. The method mentions "the open pipeline (pipeline/he3_model.py)" with no link. FAQ promises downloads that do not exist.
   Fix: a /data page with versioned GeoTIFF and CSV grids per model release, a JSON manifest (inputs, versions, checksums), a link to the public repo, and a tiny read-only API: `/api/v1/point?lat&lon` and `/api/v1/area?lat&lon&r` returning what the panel shows. Until then, remove the FAQ claim.

6. **No polar view.** The poles are where Artemis, Chang'e-7 and most mining talk go, and the globe shows them only at a grazing angle. Shackleton zoom lands off-center and oblique. Slope 69.6° at Shackleton suggests polar grid artifacts at the pole itself.
   Fix: add a "North pole / South pole" view toggle using polar stereographic (you already ingest Mazarico 240 m polar products), with PSRs outlined and the "not constrained" mask. Check the slope at the pole cells.

7. **The professional tools are hidden.** Prospect score, weight presets, the mining scenario and by-products (the most original thing on the site) sit in a collapsed "For professionals" accordion at the bottom of a long scrolling panel, behind "Full report". An engineer will not find it. There is also no prospect-score map layer and no ranked list.
   Fix: add "Prospect score" as a map layer next to Helium-3, and a "Top sites" list (ranked, with filters: slope max, latitude, Earth visibility). Make "Full report" open with the score visible at the top.

8. **Layout bugs on desktop.** When any side panel opens, Places/Compare/Missions slide left and cover the "Photo" layer pill (Places at x 701 over Photo at x 694 to 786). "Missions" looks toggled on by default with no legend saying what it means. On mobile the bottom sheet covers the whole globe, so you cannot see where you tapped.
   Fix: put the right-side buttons in the same flex row as the layer pills with wrap or overflow scroll; give Missions a clear on/off state; on mobile open the sheet at about 40% height with the selected point kept visible above it.

9. **Wrong or shaky numbers in plain copy.** FAQ: "a cubic meter of average soil holds about 0.004 grams". At 4 ppb and 1,660 kg/m³ it is about 0.007 g (0.004 g is per tonne). The site report says "about 378 large mining trucks", which is cute but undefined (which truck, how loaded?). It also shows "Value per year at today's price 44 million to 60 million USD", which invites the headline "Moon patch worth 60 million a year". "Electricity per year 110 MWh" next to "Heat needed 3.9 GWh" without saying the heat is solar thermal confuses.
   Fix: correct the FAQ to "about 0.007 g per cubic meter (0.004 g per tonne)". Define the truck or drop it. Next to the value add "at today's Earth price, before any cost; large supply would lower it". Label the heat source.

10. **Who is behind this, and how to reach them?** About has no names, no institution, no contact address (only "Corrections... are welcome."), no change log, no release history. The method says each change gets "a dated note", but there is no page for those notes. For investors and agencies, anonymity reads as risk.
    Fix: name the maintainer(s) or the organization, add a contact email and a corrections form, add /changelog with LHA-1.0 to 1.1 notes and dates, and show "Data release 2026-12-19, model LHA-1.1" in the atlas footer.

Also noted, lower priority:
- The calibration sites are the most credible thing in the model, but you can't see them on the map. Show the 9 Apollo/Luna sites with "measured 15.1 vs map 11.1" pins. Chang'e-5 and 6 values are "not yet in our fit": at least show them as validation points.
- The method admits version B (TiO₂ only) fits better than central A (LOO 2.76 vs 3.34 ppb). That honesty is good. A professional will still ask for a toggle to view A, B and C maps.
- The legend tops out at "18+" but the panel's poorest-to-richest bar puts 9.7 ppb almost at "Richest". Say what the bar is (percentile of mapped area?).
- Market timeline has two "Interlune 5 million SAFE" entries (Jan and Aug 2026) that look like duplicates. Explain they are the announcement and the filing.
- Wrong place IDs in a URL (e.g. `?site=tranquillitatis`) fail silently. Show a toast.

## What would make professionals bookmark this

- **A versioned, citable data release.** Grids for download, a DOI (Zenodo) per model version, a change log, checksums. That alone makes it the reference people cite in papers and decks, because nothing open like it exists.
- **Point and area API.** Site-selection teams want to script it: `point`, `area`, `polygon`, returning value, range, quality code, inputs and model id.
- **Polar views with illumination, PSR and "not constrained" masks.** That is where the decisions are being made.
- **Ranked prospect sites with editable weights and an exportable shortlist.** It is already built. Make it a layer and a list.
- **Measured vs modeled at every sample site, including Chang'e-5/6**, with the residual map. Engineers trust tools that show their own error.
- **Polygon and custom-area inventory** (draw a shape, get tonnes with range and a CSV). Investors need the "how much in this lease-sized area" number.
- **Market tracker with RSS or email alerts** for new deals, launches and prices, dated and sourced as now. This is the reason to come back weekly.
- **A "Cite this value" button everywhere** and a press/journalist page with ready-to-quote facts and their sources.

## Cut list (to keep it simple)

- **"About N large mining trucks"**: undefined, gimmicky, adds a number nobody can check.
- **"Value per year at today's price"** in the mining scenario: the most misquotable number on the site. Keep the price on the Market page only.
- **"Easy to reach" factor (6% weight, 99/100 almost everywhere)**: adds nothing to the score. Drop it until it means something.
- **Duplicated sources between story chapters and the global source list**: keep chapter source chips linking to one canonical list on the method page.
- **The Temperature midpoint layer**: "midpoint of daytime high and night low" is not a quantity anyone uses. Keep the max/min values in the panel, cut the layer.
- **Photo layer as a separate pill**: make it the default base under every layer with an opacity slider, rather than a seventh pill that is also the one that gets covered.
- **Story chapter 8 detail ("24 tonnes of coal", "about three times hotter")**: keep the one-line answer and the 500 km² figure. Fusion physics belongs in the FAQ.
- **Two separate "How we know" and "How we estimate this" links** pointing to the same page: one label everywhere.
