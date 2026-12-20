# Lunar He-3 Atlas: product, tech and naming research

Date: 2026-12-19. Status: research and recommendation only, nothing built.

Audience: curious public, students and teachers, science communicators, space-startup people and investors.
Constraints: runs on localhost now, deploys later as a static site (S3 + CloudFront) with an optional small API. Born international (English base, several languages in v1).

---

## 1. Competitor and inspiration review

### Lunar map and globe tools

| Product | URL | Does well | Does badly |
|---|---|---|---|
| LROC QuickMap (ASU) | https://quickmap.lroc.asu.edu | The deepest layer catalogue anywhere (WAC/NAC mosaics, TiO2, Diviner, LOLA, PSRs). Real polar stereographic views. Measurement, profile and draw tools. Permalinks. | Expert UI: dense layer tree, jargon names, no narrative, no "what does this mean". Weak on phones. Says nothing about resources or economics. |
| NASA Moon Trek (JPL) | https://trek.nasa.gov/moon/ | Many layers, 2D plus 3D, terrain fly-throughs, slope/elevation profile and sun-angle tools, mission landing sites, downloadable products. | Slow first load, dated chrome, modal-heavy, little guidance, poor mobile. Tools are hidden behind icons. |
| Google Maps Moon | https://www.google.com/maps/space/moon/ (older: https://www.google.com/moon/) | Zero learning curve, smooth, everyone knows the controls. | Only a basemap and a few labels. No data layers, no query, no science. |
| USGS Astrogeology / Astropedia, Unified Geologic Map of the Moon | https://astrogeology.usgs.gov/search , https://astrogeology.usgs.gov/search/map/moon_geology_GIS | Authoritative, well-documented GeoTIFFs and GIS layers, the data source of choice. | A data portal, not an experience. ArcGIS-based viewers inherit GIS UX. |
| ArcGIS lunar maps / Living Atlas planetary content | https://www.arcgis.com (search "Moon"); Esri planetary story maps | Story Maps show how to mix map and narrative; good legends. | Esri licence and branding; heavy; Earth-centric defaults; public-facing story maps feel templated. |
| Cesium Moon (Cesium ion) | https://cesium.com/platform/cesium-ion/content/cesium-moon/ , https://cesium.com/platform/cesium-ion/content/cesium-moon-terrain | Proof that CesiumJS does the Moon well: LRO-derived 3D Tiles terrain, highest detail at the poles, Artemis region showcase. | A demo, not a product. Terrain via ion (account, token, usage terms). A forum thread reports a ~2.5 km height offset vs LOLA/SLDEM2015, so do not trust its heights for numbers. |
| NASA Eyes on the Solar System | https://eyes.nasa.gov/apps/solar-system | Beautiful, cinematic, great mission storytelling, works on phones. | Almost no surface data layers or point query. |
| NASA SVS CGI Moon Kit | https://svs.gsfc.nasa.gov/4720 | Free high-quality colour and displacement textures, ideal for the "pretty" base layer. | Just assets. |
| JAXA SELENE (Kaguya) data / KADIAS | https://darts.isas.jaxa.jp/planet/project/selene/ | Multiband Imager FeO/TiO2, terrain camera; a 3D web-GIS successor is in development. | Japanese-centric portal, research UX. Check JAXA data-use terms before redistributing tiles. |
| OpenSpace (desktop) | https://www.openspaceproject.com | Planetarium-grade rendering, globe browsing with many layers. | Desktop install, not web. |

### He-3 specific visualizations

| Source | URL | Notes |
|---|---|---|
| Johnson, Swindle and Lucey 1999, "Estimated solar wind-implanted He-3 distribution on the Moon" | https://pubs.usgs.gov/publication/70021905 | Classic He-3 map from TiO2, maturity and solar-wind fluence. Highest values in high-Ti nearside maria and farside maria. Static figure only. |
| Fa and Jin 2007 (Chang'e-1 era model), Kim et al. 2019 and later TiO2-based estimates | journal papers | Different models give different absolute numbers: this is the core "uncertainty" story. |
| He3-Seeker (arXiv 2026), 500 m reference dataset from FeO and TiO2 | https://arxiv.org/pdf/2606.28746 | Possible high-resolution input layer; check licence and whether data are published. |
| NASA LRO WAC TiO2 nugget | https://science.nasa.gov/wp-content/uploads/2023/05/NuggetLROMapTiO220180223.pdf | Explains the TiO2 map (about 2 to 12.6 wt% over maria) that drives most He-3 estimates. |
| Interlune | https://www.interlune.space | Company messaging, not a map. Market facts: Bluefors up to 10,000 L/yr 2028-2037, DOE Isotope Program 3 L by April 2029, ~USD 20M/kg Interlune estimate. |
| Belfer Center explainer (Oct 2026) | https://www.belfercenter.org/research-analysis/who-owns-moon-case-study-helium-3 | Policy and ownership angle; good for the methodology and market pages. |

Gap: no public, interactive, honest He-3 atlas exists. Every He-3 map seen is a static figure in a paper or a press image. That is the opening.

### Storytelling and layer UX to borrow from

| Site | URL | Steal this |
|---|---|---|
| The Pudding | https://pudding.cool | Scrollytelling with one sticky visual that changes state per step; plain-language voice; methods footnotes. |
| NYT / Reuters Graphics | https://www.nytimes.com/spotlight/graphics , https://www.reuters.com/graphics/ | Mobile-first scrolly, restraint, a single clear claim per screen. |
| Windy | https://www.windy.com | Best-in-class layer switcher (one layer at a time, big legend), tap-anywhere point picker, timeline, very fast on phones. |
| Global Forest Watch | https://www.globalforestwatch.org | Draw or pick an area and get a stats dashboard; layer info "i" panels with source, resolution, licence, citation; download. This is the model for the "site report". |
| earth.nullschool | https://earth.nullschool.net | Minimal chrome, state fully in the URL, projection switch. |
| Our World in Data | https://ourworldindata.org | Every chart has sources, a methodology link, downloadable data and an embed/share button. The model for the market tracker and honesty. |

What to avoid (from the lunar tools): layer trees with 200 entries, jargon labels, modal dialogs, desktop-only tools, numbers without units or uncertainty.

---

## 2. Tech stack

### Options compared

| | CesiumJS | deck.gl GlobeView | MapLibre GL JS globe | three.js custom |
|---|---|---|---|---|
| Licence | Apache-2.0 (ion services are separate and optional) | MIT | BSD-3 | MIT |
| JS size (approx., min+gzip) | Large: ~1 MB+ core plus workers and assets; lazy-load it | ~300-500 KB for core + geo-layers | ~250 KB | ~170 KB core, but you write everything else |
| Non-Earth body | First-class: `Ellipsoid.MOON` (sphere 1,737.4 km, matches IAU 2015 30100), `Ellipsoid.default = Ellipsoid.MOON` makes providers, camera and atmosphere use it. Must be set before creating the Viewer. | Spherical globe of fixed Earth radius; only `lnglat` coordinates; GlobeView and its TileLayer support still marked experimental. Works visually for a sphere but no ellipsoid notion. | Globe since v5 (Jan 2025), Web Mercator tiles morphed to a sphere; no documented custom radius. Mercator cuts off at about +/-85 deg, so no poles. | Anything you build. |
| Raster tiles | `UrlTemplateImageryProvider` with `GeographicTilingScheme` (equirectangular, 2x1 root) works directly on simple-cylindrical lunar data. Layer alpha, split, colour-to-alpha. | TileLayer + BitmapLayer; geodetic tiles need custom handling. | Raster sources must be Web Mercator. Lunar data would be reprojected and poles lost. | Custom quadtree, LOD, seams, picking: weeks of work. |
| Terrain / elevation | Quantized-mesh or 3D Tiles terrain; can use Cesium Moon terrain or self-generated terrain. | No terrain on globe. | Terrain in globe exists but Earth DEM tiling. | Displacement maps easy at low res, hard at high res. |
| Poles (PSRs, illumination: key for lunar resource stories) | Good: geographic scheme reaches the poles; camera can orbit them. | Poor. | Not possible (Mercator). | Possible with work. |
| Picking a lon/lat | `scene.pickPosition` / `globe.pick` then `Ellipsoid.MOON.cartesianToCartographic`. | Yes. | Yes. | Ray-sphere maths, easy. |
| Mobile performance | Fine on modern phones if you cap `maximumScreenSpaceError`, limit layers to 1-2, set `requestRenderMode: true`, and avoid terrain on low-end. Big first download. | Good. | Very good. | Very good if kept simple. |
| Storytelling camera control | `camera.flyTo`, entities, labels, polygons, CZML. | Good transitions. | `flyTo`, very smooth. | Full control. |

### Recommendation

**CesiumJS 1.13x, with `Ellipsoid.default = Ellipsoid.MOON`, inside an Astro static site, the globe as a lazy-loaded island.**

Why: it is the only option that treats the Moon as a body, reaches the poles, supports equirectangular (geodetic) tiles without reprojection, and has terrain if wanted. Its weight is handled by not loading it on the intro: the scrollytelling intro uses a pre-rendered video or image sequence (or a tiny three.js sphere with the NASA CGI Moon Kit texture), and Cesium loads in the background and takes over at the end of the story.

Stack:
- **Site framework:** Astro (static output, built-in i18n routing, content collections for methodology, mission and market pages, MDX). Islands in React or Preact for the atlas UI.
- **Globe:** CesiumJS via `vite-plugin-cesium` or by copying `Build/Cesium` to `/public/cesium` and setting `CESIUM_BASE_URL`. No ion token needed if we self-host tiles; use Cesium Moon terrain only as an optional enhancement and never for numbers.
- **Scrollytelling:** Scrollama (IntersectionObserver, tiny) + CSS sticky. Respect `prefers-reduced-motion`.
- **Charts (market tracker, site report):** Observable Plot or a small D3 module; one chart system.
- **State:** URL query string as the source of truth (`?l=he3&lat=8.5&lon=31.4&z=4&cmp=tranq,imbrium&lang=pt-br`), parsed with a small zod schema.
- **Data:** static tiles and binary grids on S3 behind CloudFront with long cache headers and content-hashed paths.
- **Optional API (later):** TiTiler (FastAPI + rio-tiler) on Lambda or a small Fargate task, only for arbitrary-polygon stats at full resolution and dynamic colour ramps. v1 does not need it.
- **Why not MapLibre:** no poles, Web Mercator only, and it cannot do polar insets either.
- **Why not deck.gl:** experimental globe, Earth radius, no terrain. Good fallback if Cesium proves too heavy on target phones, accepting no poles.

### Tiling pipeline (equirectangular GeoTIFF to tiles)

Lunar sources (LROC WAC TiO2, Diviner, LOLA/SLDEM2015, He-3 model grids) come as simple cylindrical rasters in a Moon geographic CRS (IAU_2015:30100) or with 0-360 longitudes. Tiling only cares about degrees, so we label them EPSG:4326 for GDAL (honest internally: degrees on a 1,737.4 km sphere) and tile with the geodetic profile, which matches Cesium's `GeographicTilingScheme`.

```bash
# 0. Inspect
gdalinfo -stats src/tio2_wac.tif

# 1. Normalise to -180..180, plate carree, labelled EPSG:4326 for tiling
#    (if source is 0..360 longitudes)
gdalwarp -s_srs "+proj=longlat +R=1737400 +no_defs" \
         -t_srs "+proj=longlat +R=1737400 +no_defs" \
         -te -180 -90 180 90 --config CENTER_LONG 0 \
         -r bilinear -co COMPRESS=DEFLATE -co TILED=YES \
         src/tio2_wac.tif work/tio2_ll.tif
gdal_edit.py -a_srs EPSG:4326 work/tio2_ll.tif

# 2. Keep a Cloud-Optimized GeoTIFF of the raw values (for the optional API,
#    for geotiff.js range reads, and for downloads)
gdal_translate -of COG -co COMPRESS=DEFLATE -co PREDICTOR=2 \
               -co OVERVIEWS=AUTO work/tio2_ll.tif data/cog/tio2.tif

# 3. Colourise with a perceptual ramp (viridis/cividis-like), nodata transparent
gdaldem color-relief -alpha -nearest_color_entry \
        work/tio2_ll.tif ramps/tio2.txt work/tio2_rgba.tif

# 4. Tile: geodetic profile, 2x1 tiles at level 0 (matches Cesium), WebP
gdal2tiles.py --profile=geodetic --tmscompatible --xyz \
              --tiledriver=WEBP --webp-quality=85 \
              -r bilinear -w none -z 0-7 --processes=8 \
              work/tio2_rgba.tif public/tiles/tio2
```

Client:

```js
Cesium.Ellipsoid.default = Cesium.Ellipsoid.MOON; // before new Viewer()
new Cesium.UrlTemplateImageryProvider({
  url: '/tiles/tio2/{z}/{x}/{y}.webp',
  tilingScheme: new Cesium.GeographicTilingScheme({ ellipsoid: Cesium.Ellipsoid.MOON }),
  maximumLevel: 7,
});
```

Notes:
- Level 7 geodetic = 256 x 2^8 px around = ~65k px, ~83 m/px at the equator; plenty for global science layers (TiO2 WAC is ~400 m, Diviner ~ 0.5 km, He-3 models ~1-10 km). Do not tile beyond native resolution.
- Equirectangular is poor near the poles. For polar illumination, PSR and LOLA polar DEMs (polar stereographic), warp only the |lat| > 75 deg cap to geographic at a higher zoom and serve it as a second imagery layer with a `rectangle` limit, so the poles stay sharp.
- Elevation for the 3D effect: either Cesium Moon terrain (optional, ion) or generate quantized-mesh from SLDEM2015 with `cesium-terrain-builder` (ctb-tile) configured for the Moon ellipsoid. v1 can ship with no terrain plus a hillshade imagery layer; it looks great and costs nothing.
- Store a JSON sidecar per layer: name, unit, ramp stops, min/max, source, resolution, licence, citation, DOI.

### Point query: binary grid, not an API

Precompute a multi-band "query cube" and ship it as static files.

- Grid: 0.25 deg (1440 x 720 = ~1.04 M cells). Bands: He-3 ppb (model A, model B, and a min/max range), TiO2 wt%, FeO, elevation, slope, Diviner max/min temperature, mean illumination %, soil maturity (OMAT) if available.
- Encoding: Int16 with per-band scale and offset in a JSON header, little-endian, one file per band (~2 MB raw, ~0.6-1 MB brotli). Fetched lazily per layer, cached by the service worker. Read with a `DataView` at `row * 1440 + col`.
- Polar caps: a second grid at higher resolution (e.g. 1 km polar stereographic, |lat| > 80) for illumination and temperature, because that is where landers go.
- Region stats (site report, compare): computed in the browser over grid cells inside the polygon with cos(latitude) area weights. A Web Worker keeps the UI smooth. Curated sites (Mare Tranquillitatis, Oceanus Procellarum, Apollo 11/17 sites, Chang'e sites, Shackleton rim, etc.) get precomputed full-resolution stats in JSON at build time from the COGs (Python + rasterio + rasterstats), so the most-viewed reports are exact.
- API only later, for user-drawn polygons at full resolution (TiTiler `/cog/statistics`).

Why: zero backend, instant answers, offline-capable, CDN-cheap, and the precision of a 0.25 deg grid (~7.6 km at the equator) is already finer than the He-3 models' true information content. Say so on the methodology page.

### Performance budget (mobile)

- Intro page: < 200 KB JS, LCP < 2.5 s on 4G; no Cesium until the user enters the atlas or the story nears its end.
- Atlas: Cesium loaded with `requestRenderMode`, `maximumScreenSpaceError` 2-4 on mobile, max 2 imagery layers, WebP tiles, no skybox stars texture larger than 1k on phones.
- Fallback: if WebGL2 is missing or the device is weak, show a 2D equirectangular canvas view with the same tiles and the same grid query.

---

## 3. v1 feature list

### Must-have (v1 feels complete)

1. **Scrollytelling intro** (5-7 steps): why He-3, where it comes from (solar wind), why titanium-rich maria hold more, how much there is per km^2, the uncertainty, who wants it (market), "explore it yourself".
2. **3D Moon globe** with one-at-a-time layer switcher (Windy style): He-3 estimate, TiO2, elevation/hillshade, temperature (Diviner), illumination (poles), plus a natural-colour base. Big legend with units, toggle between He-3 models.
3. **Tap anywhere to inspect:** a bottom sheet with lat/lon, named feature, He-3 ppb (range across models), TiO2, elevation, slope, temperature range, illumination.
4. **Site report** for a curated site or a drawn circle/polygon:
   - He-3 ppb (mean, range, model spread)
   - Tonnes (or kg) of He-3 per km^2 to 3 m depth: `ppb x 1e-9 x density (1.5-1.8 t/m^3) x 3e6 m^3`. Example: 10 ppb at 1.6 t/m^3 = ~48 kg/km^2. Show "in place" and "recoverable" with an adjustable extraction-efficiency assumption.
   - Sunlight (% of time illuminated), slope, temperature day/night, elevation
   - Nearest missions and landing sites (Apollo, Luna, Chang'e, Chandrayaan, SLIM, commercial CLPS, Artemis candidate regions) with distance
   - Value at today's price range, clearly labelled as illustrative
   - Print / share card (OG image)
5. **Compare sites** (2-4) side by side: table plus small bar charts.
6. **Shareable URL state** for every view, report and comparison; copy-link and native share.
7. **Methodology page**: data sources with licences and DOIs, each He-3 model and its assumptions, why estimates differ by up to an order of magnitude, depth and density assumptions, what we do not know (no ground truth except Apollo/Luna/Chang'e-5 samples), resolution limits, changelog.
8. **He-3 market tracker** page: known contracts (Bluefors, DOE, Maybell), price references with dates and sources (Interlune ~USD 20M/kg estimate vs ~USD 2,000-3,000 per litre trade references), terrestrial supply context (tritium decay), companies (Interlune, Lunar Helium-3 Mining, Black Moon Energy) and missions timeline. Every number with source and date. Data in a versioned JSON in the repo.
9. **Missions layer**: landing sites and planned missions as toggleable markers.
10. **i18n from day one** (see section 5).
11. **Accessibility**: WCAG 2.1 AA, keyboard globe controls (arrows, +/-, Enter to inspect), every map state also readable as text (the inspect panel and site report are the accessible version), colour-blind-safe ramps (cividis/viridis), text alternatives for the story, `prefers-reduced-motion`, focus management in sheets, 4.5:1 contrast on dark UI.
12. **Downloads**: CSV of a site report, links to the source COGs.
13. **About / credits / cite this**.

### Nice-to-have (v1.1+)

- Search box for lunar features (IAU gazetteer, localized names for the big ones).
- Time slider for illumination over a lunar day at the poles.
- Terrain (3D relief) with exaggeration slider.
- "Build your mine" calculator: area, depth, efficiency, launch cost, output kg/year.
- Embeddable widget for journalists and teachers (iframe with URL state).
- Classroom mode: lesson plans, printable worksheets, quiz.
- Newsletter or RSS for market tracker updates.
- User-drawn polygon at full resolution via the optional API.
- PWA offline mode.
- Side-by-side split view of two layers (Cesium `splitDirection`).

---

## 4. Names

Domains checked 2026-12-19 with `dig NS` and `whois` (`.com`: Verisign "No match"; `.io`: "Domain not found"; `.space`: no NS and empty whois). "Free" means unregistered at check time, not reserved. Trademark: web search only; run USPTO, EUIPO, WIPO Global Brand Database and CNIPA searches before buying.

| # | Name | .com | .space | .io | Conflicts / notes |
|---|---|---|---|---|---|
| 1 | **Helunar** | free | free | free | No company found. He + lunar. Risk: some English readers may say "hell-unar"; mitigate with the wordmark "HeLunar". |
| 2 | **HeliuMoon** | free | free | free | No conflicts found. Instantly says what it is. A bit long, cute rather than serious. |
| 3 | **He3 Atlas** | free | free | free | Purely descriptive, great for SEO and clarity; weak as a trademark. Good as a product subtitle. |
| 4 | **Regolita** | free | free | free | Coined from regolith (pt/es "regolito"). Elegant, but the public does not know "regolith". |
| 5 | **Regolith Atlas** | free | free | free | Descriptive, credible to scientists; long. |
| 6 | **SeleneMap** | free | free | free | Selene is the Greek Moon goddess and JAXA's SELENE/Kaguya mission: implies JAXA affiliation; crowded name. |
| 7 | **ThreeHe** | free | free | free | Short, odd to pronounce. |
| 8 | **Moonseam** | taken | free | free | Mining-seam metaphor; .com taken. |
| 9 | **Moonvein** | taken | free | free | Same metaphor; .com taken. |
| 10 | **Lunatlas** | registered 2026-10-28 (likely parked) | free | free | Nice but .com just taken. |

Checked and rejected: Heliomap (.com taken), Lunarlode (.com taken), Helune (.com taken), Heliora (all TLDs taken), Regolux (.com taken), Lunamine (.com taken), He3moon (.com and .space taken 2022), Moonatlas (.com since 1999), Mareatlas (.com taken), Helion (fusion company), Interlune (He-3 company), anything with "Artemis", "Chang'e", "Luna" (Roscosmos missions), "Selene" (JAXA).

### Top 3

1. **Helunar** (helunar.com, .space, .io all free). Short, ownable, says helium + Moon, no company conflict found, works as a brand beyond a single atlas (for example "Helunar Market", "Helunar Reports"). Read as "He + lunar" in Romance languages where "lunar" is a normal word (pt, es). Buy all three.
2. **HeliuMoon** (all free). The most self-explanatory for the public and students; less serious for investors. Good fallback or redirect.
3. **He3 Atlas** (all free). Best for search and for teachers; use it as the descriptor: "Helunar, the He-3 Atlas of the Moon". Buy it as a redirect to protect the search term.

### Name fit across languages (owner requirement)

- **Helunar**: Portuguese/Spanish: "lunar" is a common word, "He" reads as the element symbol; no bad meaning found. French "lunaire", German "Mond": neutral, readable. Japanese: ヘルナー (herunā), neutral; Korean 헬루나, neutral; Chinese: needs a Chinese brand name anyway, e.g. 月氦图 (yuè hài tú, "Moon helium map") or 氦月 (hài yuè); avoid transliterating. Hindi: neutral. The "hell" reading in English is the only soft risk; capital L in the logo removes it.
- **HeliuMoon**: neutral everywhere; Romance speakers write hélio/helio, still readable.
- **He3 Atlas**: "Atlas" is international; neutral in all target languages.
- **Regolita**: in Spanish and Portuguese it reads as a feminine diminutive-like coinage; harmless.
- Native-speaker check of the final name in zh, ja, ko, hi before purchase is still recommended (cheap, one message each).

---

## 5. Internationalization (born international)

### Languages for v1

Audience drivers: US (largest space-startup and investor base), China (Chang'e program, He-3 is a national talking point, Chang'e-5 sample He-3 results), Japan (SLIM, ispace, JAXA), India (Chandrayaan-3, huge student audience, mostly reads English), Korea (Danuri/KPLO orbiter), Europe (ESA, Germany/France/Italy), Brazil (owner's market, strong science-communication audience).

Recommended v1 set (8):

| Locale | Why |
|---|---|
| en (base) | Global default, India, investors |
| zh-Hans | China: the biggest He-3-curious public outside the US |
| ja | Japan: ispace, SLIM, strong space culture |
| ko | Korea: KPLO, KASA; high web engagement |
| pt-BR | Brazil: owner's market, science communicators |
| es | Spain and Latin America: large student reach |
| de | Europe: ESA, OHB, strong space-industry press |
| fr | Europe and francophone Africa: CNES, ESA |

v1.1: hi (India students; English already covers investors), it, ar (UAE/Saudi space programs: the only RTL candidate). Build RTL-ready from day one (CSS logical properties, `dir` attribute, mirrored panels) so adding ar later is a translation job, not a refactor.

### Approach for a static site

- **URL per locale**, subdirectories: `/en/`, `/zh-hans/`, `/ja/`, `/ko/`, `/pt-br/`, `/es/`, `/de/`, `/fr/`. Astro i18n routing with `prefixDefaultLocale: true` keeps every page explicit.
- **Prerender every page in every locale** (story, atlas shell, methodology, market, curated site reports) so search engines and link previews get real localized HTML and OG images.
- **hreflang**: `<link rel="alternate" hreflang="...">` for every locale plus `x-default` pointing to `/en/` (or a language chooser), mirrored in `sitemap.xml` with `xhtml:link` alternates. Canonical is the page's own locale URL.
- **Root redirect only**: a CloudFront Function on `/` reads `Accept-Language` and redirects to the best locale once; no auto-redirects on deep links (bad for SEO and sharing). The language switcher keeps the URL state (`?l=...&lat=...`).
- **Messages**: JSON per locale with ICU MessageFormat (plurals, units), type-checked keys; numbers, dates and units through `Intl.NumberFormat` / `Intl.DateTimeFormat` (Chinese/Japanese use different large-number grouping in words; keep numerals). Units: metric everywhere, optional imperial toggle for US.
- **Lunar feature names**: IAU names are Latin and universal (Mare Tranquillitatis). Show the IAU name plus a localized common name for major features (Sea of Tranquility, 静海, 静かの海, 고요의 바다, Mar da Tranquilidade).
- **Fonts**: system font stacks for CJK (do not ship Noto CJK webfonts: megabytes); a Latin webfont only for display.
- **China reachability**: no Google Fonts, Google Analytics, reCAPTCHA or YouTube embeds (blocked in mainland China). Self-host everything; use a privacy-friendly self-hosted analytics. CloudFront works from China but is slower; acceptable for v1, ICP licence only if a China-hosted mirror is ever wanted.
- **Translation quality**: methodology and uncertainty text needs careful translation (scientific register); use a glossary (He-3, regolith, mare, ppb, maturity) per language and native-speaker review for zh, ja, ko before launch.

---

## Sources

- Cesium Moon: https://cesium.com/platform/cesium-ion/content/cesium-moon/
- Cesium Moon terrain: https://cesium.com/platform/cesium-ion/content/cesium-moon-terrain
- CesiumJS Ellipsoid reference: https://cesium.com/learn/cesiumjs/ref-doc/Ellipsoid.html
- `Ellipsoid.default` PR: https://github.com/CesiumGS/cesium/pull/12000
- Cesium Moon terrain height offset thread: https://community.cesium.com/t/cesium-ion-moon-terrain-appears-2-5-km-higher-than-lola-sldem2015-dem-at-the-same-lon-lat/46282
- deck.gl GlobeView: https://deck.gl/docs/api-reference/core/globe-view
- MapLibre globe roadmap: https://maplibre.org/roadmap/maplibre-gl-js/globe-view
- Johnson et al. 1999 He-3 distribution: https://pubs.usgs.gov/publication/70021905
- He3-Seeker: https://arxiv.org/pdf/2606.28746
- NASA LRO TiO2 nugget: https://science.nasa.gov/wp-content/uploads/2023/05/NuggetLROMapTiO220180223.pdf
- Bluefors / Interlune: https://bluefors.com/press-releases/bluefors-to-source-Helium-3-from-the-moon-with-interlune-to-power-next-phase-of-quantum-industry-growth/
- Bluefors deal coverage: https://thequantuminsider.com/2025/09/17/bluefors-enters-deal-to-secure-lunar-helium-3-supply-from-interlune/
- DOE and Maybell deals: https://www.geekwire.com/2025/interlune-moon-mining-vermeer-maybell-quantum-doe/
- Interlune 2026 price reference: https://www.geekwire.com/2026/interlune-helium-3-cold-capture-moon/
- Belfer Center He-3 case study: https://www.belfercenter.org/research-analysis/who-owns-moon-case-study-helium-3
- Black Moon Energy / JPL: https://satnews.com/2026/01/13/black-moon-energy-partners-with-jpl-for-helium-3-resource-mission/
