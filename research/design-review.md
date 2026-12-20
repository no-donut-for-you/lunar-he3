# Helunar design review

Date: 2026-12-19. Reviewed live at http://localhost:4380 (desktop at a wide viewport, mobile at 390x844 in a same-origin frame), plus the code in `web/src`. He-3 and TiO2 tiles were not ready, and `/images/he3_1024.webp` and `/images/tio2_1024.webp` return 404, so the story globe and atlas showed only the grey basemap. I judged the design, not the missing data.

Overall verdict: the base is clean, accessible and restrained, which is the hard part. It does not yet look like a product. It looks like a well-made developer prototype: system font, one accent, pill buttons, thin borders, and lots of dead black space. What is missing is one typographic voice, one signature visual (the He-3 glow on the Moon), and density with hierarchy in the data surfaces.

---

## 1. Visual direction

**"Sunlit regolith."** The Moon at night seen through an instrument: near-black space, the cool neutral grey of the surface, and a single warm signal, the gold of solar wind trapped in the soil. Everything is quiet and grey until helium-3 appears, and then it glows. That is the whole story of the product in one rule: the Sun put it there, so the Sun's colour marks it. The craft references are NASA Eyes for the globe (true-to-data surface, crisp limb, labels that feel like instrument overlays), Stripe Press and Our World in Data for type and numbers (large serif-free display, tabular figures, footnoted sources treated as a feature), and Apple for pacing (one idea per screen in the story, big numbers, no clutter). Tone: calm, exact, honest about uncertainty. No sci-fi chrome, no neon, no fake HUD brackets, no stock space photography.

---

## 2. Design system

### 2.1 Color tokens (dark theme)

Replace the `:root` block in `styles/global.css`:

```css
:root {
  /* surfaces: blue-black, not pure black, so the Moon's limb reads */
  --bg:        #06070a;   /* page */
  --bg-2:      #0c0e13;   /* raised section (price card, code) */
  --bg-3:      #13161d;   /* inputs, hover rows */
  --space:     #000000;   /* only behind the globe */
  --panel:     rgba(14, 16, 22, 0.78);
  --panel-solid: #0e1016;

  /* lines */
  --line:      rgba(255, 255, 255, 0.08);
  --line-2:    rgba(255, 255, 255, 0.16);  /* hover, focus-adjacent */

  /* text: regolith greys, slightly warm */
  --text:      #eeece6;
  --text-2:    #b9b7b0;   /* secondary, replaces --muted for body copy */
  --muted:     #8a8983;   /* captions, axes; 4.9:1 on --bg, ok for 12px+ */

  /* accent: solar gold. Reserved for He-3 and the one primary action */
  --accent:    #f2b544;
  --accent-2:  #ffd27a;   /* hover, highlights on dark */
  --accent-ink:#1a1305;
  --accent-soft: rgba(242, 181, 68, 0.14);  /* selected rows, chips */

  /* semantic */
  --warn:      #ff8a7a;
  --ok:        #7fd1a8;
  --info:      #8fb8ff;   /* links in prose, mission markers */

  color-scheme: dark;
}
```

Rules:
- Gold means helium-3 or "the main action". Do not use it for kickers on every page, mission dots, slider thumbs, prospect bars, factor bars and footnote numbers all at once (today it is on about 12 different element types, so it no longer signals anything). Kickers become `--text-2`; footnote markers become `--info`.
- Links in prose: `--info` with underline offset, not inherited white.

### 2.2 Data ramps

Keep the scientific ramps as they are wired today (viridis for TiO2, cividis/batlow for elevation and the others). They are correct and colour-blind safe.

**He-3 gets a signature ramp, "Helio"**, derived from inferno but with two fixes: the low end is not black (inferno's #000004 disappears on a dark globe and on the dark page, which reads as "no data"), and the top ends in the brand gold-white, so the brand colour and the data colour are the same idea. Monotonic lightness, deuteranopia safe:

```
0.00  #1c1640   deep indigo (low)
0.20  #3e1f6e
0.40  #7a2b7c
0.55  #b8406c
0.70  #e2664c
0.85  #f4a142
1.00  #fff1c2   pale gold (high)
```

Render it at 70 to 80% opacity over the hillshaded basemap with the lowest 5% transparent, so the low plains do not turn into a purple blanket and the relief still reads. Use the same ramp for the story globe overlay, the legend, the compare bars and the OG image.

### 2.3 Typography

One self-hosted Latin family: **Inter** (variable, v4, SIL Open Font License 1.1, rsms.me/inter). Why Inter over Space Grotesk or Plex: this is a numbers product. Inter has excellent tabular figures, a slashed zero option, true optical sizes in v4 (`opsz`, so "Inter Display" cuts for headings for free), wide Latin Extended coverage for pt-BR, es, de, fr, and it sits next to PingFang, Hiragino and Apple SD Gothic Neo without the metric clash Space Grotesk has. Space Grotesk is fun but quirky at body size and has no italic; Plex is good but heavier and more corporate.

Subset to Latin + Latin Extended-A, `woff2`, one variable file with `opsz` and `wght` axes, about 90 to 120 KB. Preload only on Latin locales.

```css
@font-face {
  font-family: "Inter";
  src: url("/fonts/InterVariable.woff2") format("woff2");
  font-weight: 100 900; font-display: swap; font-style: normal;
  unicode-range: U+0000-024F, U+1E00-1EFF, U+2000-206F, U+20AC, U+2212, U+00B0;
}
:root {
  --font: "Inter", ui-sans-serif, system-ui, -apple-system, "Segoe UI", Roboto, sans-serif;
  --mono: ui-monospace, "SF Mono", "JetBrains Mono", Menlo, Consolas, monospace;
}
/* CJK: system stacks only, in the right order per language */
:lang(zh-Hans) { --font: "Inter", "PingFang SC", "Hiragino Sans GB", "Microsoft YaHei", "Noto Sans CJK SC", "Source Han Sans SC", sans-serif; }
:lang(ja)      { --font: "Inter", "Hiragino Sans", "Hiragino Kaku Gothic ProN", "Yu Gothic UI", "Meiryo", "Noto Sans CJK JP", sans-serif; }
:lang(ko)      { --font: "Inter", "Apple SD Gothic Neo", "Malgun Gothic", "Noto Sans CJK KR", sans-serif; }
:lang(ja), :lang(ko), :lang(zh-Hans) { line-height: 1.75; letter-spacing: 0; word-break: auto-phrase; }
:lang(ja) h1, :lang(ko) h1, :lang(zh-Hans) h1 { letter-spacing: 0; line-height: 1.3; }
body { font-feature-settings: "cv11", "ss01"; font-optical-sizing: auto; }
.num, td, .fact dd, .legend-scale, .score, .value, .big { font-variant-numeric: tabular-nums slashed-zero; }
```

Bug today: the single `--font` stack lists `"PingFang SC"` before `"Hiragino Sans"`, so on a Mac the Japanese pages render in Chinese glyph forms. The `:lang()` blocks above fix it.

Type scale (fluid, 1.25 ratio, rem at 16px):

| Token | Size | Weight | Tracking | Use |
|---|---|---|---|---|
| `--fs-display` | `clamp(2.5rem, 1.6rem + 3.6vw, 4.75rem)` | 650 | -0.03em | home h1 only |
| `--fs-h1` | `clamp(2rem, 1.5rem + 2vw, 3rem)` | 650 | -0.025em | page titles |
| `--fs-h2` | `clamp(1.5rem, 1.25rem + 1vw, 2rem)` | 600 | -0.02em | story chapters, sections |
| `--fs-h3` | `1.125rem` | 600 | -0.01em | card titles |
| `--fs-stat` | `clamp(2.25rem, 1.8rem + 1.6vw, 3.25rem)` | 600 | -0.03em | hero numbers |
| `--fs-body` | `1.0625rem` | 400 | 0 | prose, line-height 1.6 |
| `--fs-ui` | `0.9375rem` | 500 | 0 | buttons, pills, rows |
| `--fs-small` | `0.8125rem` | 400 | 0 | captions, notes |
| `--fs-label` | `0.75rem` | 600 | 0.08em, uppercase | kickers, section labels (Latin only; never uppercase CJK) |

Headings weight 650 not 700: system 700 looks heavy at 64px today.

### 2.4 Spacing, radii, elevation, motion

```css
:root {
  --s-1: 4px; --s-2: 8px; --s-3: 12px; --s-4: 16px; --s-5: 24px;
  --s-6: 32px; --s-7: 48px; --s-8: 64px; --s-9: 96px; --s-10: 144px;

  --r-sm: 8px;    /* inputs, chips */
  --r-md: 12px;   /* cards, legend */
  --r-lg: 20px;   /* sheets, price card */
  --r-pill: 999px;

  --blur: saturate(140%) blur(18px);
  --shadow-1: 0 1px 0 rgba(255,255,255,.04) inset, 0 8px 24px rgba(0,0,0,.35);
  --shadow-2: 0 1px 0 rgba(255,255,255,.06) inset, 0 24px 64px rgba(0,0,0,.55);

  --ease-out: cubic-bezier(.2, .8, .2, 1);
  --ease-in-out: cubic-bezier(.65, 0, .35, 1);
  --t-fast: 140ms; --t-med: 240ms; --t-slow: 600ms;
}
```

- Section rhythm: `--s-9` between story/market sections on desktop, `--s-7` on mobile.
- Floating UI over the globe (pills, legend, sheet) all share: `background: var(--panel); backdrop-filter: var(--blur); border: 1px solid var(--line); box-shadow: var(--shadow-1);`. Sheets use `--shadow-2`.
- Motion: only opacity and transform. Sheet enters with `transform: translateX(16px)` to 0 and opacity 0 to 1, `var(--t-med) var(--ease-out)`; on mobile `translateY(24px)`. Number changes do not count up (it reads as marketing for a science product). Globe camera flights max 1.2 s. Story crossfades between layers over 600 ms.
- Reduced motion: keep the existing global kill switch, and also: camera `flyTo` with `duration: 0` (check `matchMedia` in `useGlobe.ts`, as `StoryGlobe.tsx` already does), no auto-rotation, story layers swap instantly.

---

## 3. Per page

### 3.1 Global (header, footer, logo, OG)

1. **Logo and wordmark (high).** The current mark (grey disc, lighter half, three dots) reads at 28px as a bear face or a bowling ball, and the dots are not a He-3 nucleus anyone recognises. Replace with a crescent Moon whose lit edge is the gold, plus a tiny "3" superscript feel without literal text: a dark disc `#1a1c22`, a thin gold crescent on the sunward limb (the solar wind side), and two small gold dots plus one grey dot inside forming a tight triangle near the limb (2 protons, 1 neutron, scaled down to read as "particles in the soil", not a face). Simpler alternative that scales better to 16px: disc + gold crescent only. Wordmark: "Helunar" in Inter 600, `letter-spacing: -0.02em`, one colour (`--text`), 1.0625rem. Do not split "He" and "lunar" into two colours; it reads as a pun.

   ```svg
   <svg viewBox="0 0 32 32"><circle cx="16" cy="16" r="13" fill="#1a1c22"/>
   <path d="M16 3a13 13 0 0 1 0 26a9.5 13 0 0 0 0-26z" fill="#f2b544"/>
   <circle cx="12.2" cy="13" r="1.9" fill="#f2b544"/><circle cx="15.6" cy="17.6" r="1.9" fill="#f2b544"/>
   <circle cx="11" cy="18.6" r="1.9" fill="#8a8983"/></svg>
   ```
   Favicon: crescent only (the dots become mush at 16px). Add `apple-touch-icon` 180px and a `site.webmanifest`.

2. **OG image (high, it is missing).** `Base.astro` points `og:image` to `/og.png`, which does not exist (404). Concept: 1200x630, `--bg` background, the Moon as a large disc cropped by the right edge (about 900px diameter, centre at x=980), hillshaded grey with the Helio ramp glowing on Mare Tranquillitatis and Oceanus Procellarum, thin gold rim light on the sunward limb. Left: kicker "THE HELIUM-3 ATLAS OF THE MOON" in `--fs-label` gold, then "Where the Moon keeps its helium-3" in Inter 650 64px, two lines, then "helunar.org" (whatever the domain is) in `--muted`. Generate per locale at build time (Astro endpoint + `@resvg/resvg-js` or `satori`), using Noto Sans CJK for zh/ja/ko since system fonts are not available at build. Per-place OG for shared atlas links later: same frame, place name and "8.2 ppb" big.

3. **Header on mobile is broken (high).** At 390px "Market" is cut to "Mark" and "Learn" is off screen because the language `<select>` shows the full label "English" and takes about 150px. Fix in `Header.astro`:
   ```css
   .lang select { width: 44px; padding: 0; text-indent: -999px; background: url(globe-icon.svg) center/18px no-repeat; }  /* or show short code */
   @media (max-width: 560px) { nav { gap: 0; } nav a { padding: 8px 8px; } .lang select { max-width: 64px; } }
   ```
   Better: show the locale code ("EN", "中文", "日本語" short) in the select's visible button and the full name in the options. Also drop the "Story" item on mobile: the logo already goes home.

4. **Header styling (medium).** `nav a[aria-current=page]` grey pill is fine; add `font-weight: 500` and `--fs-ui`. Make the header 56px tall exactly (`height: 56px; padding-block: 0`) so the story `top: 56px` and atlas offsets line up. Today the header is about 60px on mobile and the sticky story globe slides under it.

5. **Footer (medium).** Currently two muted lines. Make it a 3-column footer on desktop: brand + one-line mission + licence ("Data CC BY 4.0, code MIT", whatever is true); Explore (Atlas, Market, Learn); Sources and credits (NASA LRO, USGS, JAXA, ISRO). `padding-block: var(--s-8) var(--s-9)`, `font-size: var(--fs-small)`, `color: var(--muted)`. A real footer is a large part of looking "professional".

### 3.2 Home (`/en/`, `pages/[locale]/index.astro`, `story/`)

1. **Put the Moon in the hero (highest impact).** The first screen is black with left-aligned text and nothing else; the globe only appears after a full scroll. Make the hero a two-column grid with the globe already visible on the right, so the sticky globe of the story *is* the hero globe:
   ```css
   .hero { min-height: calc(100dvh - 56px); display: grid; grid-template-columns: minmax(0, 1fr) minmax(0, 1.1fr); align-items: center; gap: var(--s-7); padding-block: var(--s-8); }
   ```
   Or simpler: move the `.globe-col` before the hero in the DOM and make the hero the first `.chapter`. Either way, screen one must show the Moon.

2. **Widen the layout (high).** `.wrap { max-width: 1080px }` makes a 500px globe on a big monitor and leaves 60% of the screen empty. For the story only: `.story.wrap { max-width: 1440px; grid-template-columns: 1.4fr 1fr; }`, `.globe-col { height: calc(100dvh - 56px); top: 56px; }`, `:global(.story-globe) { max-width: min(86vh, 900px); }`. Keep text measure at `max-width: 40ch`.

3. **Story globe render quality (high).** `story/ortho.ts` samples the texture nearest-neighbour and draws a hard-edged disc, which causes the jagged, speckled limb and the noisy north pole you can see in every chapter. Fixes: (a) bilinear sample, or render the texture through WebGL (a 60-line fragment shader does the same orthographic projection with free filtering and runs at 60 fps); (b) anti-alias the limb: `alpha = clamp((1 - sqrt(rr)) * R, 0, 1)`; (c) add limb darkening and a faint gold rim on the sunward side: after drawing, `ctx.globalCompositeOperation='lighter'` with a radial gradient `rgba(242,181,68,.0)` at 0.96R to `rgba(242,181,68,.25)` at 1.0R, only on the light vector side; (d) render at `devicePixelRatio` (cap 2). Also brighten: `shade = 0.18 + 0.95 * lambert` reads more like the real Moon than the flat 0.35 + 0.65 grey.

4. **Story pacing and figures (high).** Each chapter is 82vh of mostly empty space with the text pinned to the top. Center it (`justify-content: center` is set but the figure pushes it; use `min-height: 100dvh` and `padding-block: 30vh`) and make the figure the star: `.figure-value { font-size: var(--fs-stat); font-weight: 600; letter-spacing: -0.03em; }`, drop the left border, put a small `--fs-label` caption above. Fade inactive chapters: `.chapter { opacity: .35; transition: opacity var(--t-slow) var(--ease-out) } .chapter.active { opacity: 1 }`. Add a thin progress rail on the left of the globe column (10 ticks, active one gold).

5. **Mobile story overlap (high).** At 390px the sticky globe sits on top of the scrolling text and text shows through around the disc (the gradient ends at 85% so the lower part is transparent). Use a solid backdrop and a smaller globe:
   ```css
   @media (max-width: 860px) {
     .globe-col { top: 56px; height: 42vh; background: var(--bg); box-shadow: 0 24px 24px -8px var(--bg); }
     .chapter { min-height: 80dvh; padding-top: var(--s-6); }
   }
   ```
6. **Show the He-3 layer (medium).** Story chapters 2 to 5 should crossfade from photo to TiO2 to He-3 (wired in `LAYER`, images missing). Add a 10px Helio legend under the globe when an overlay is shown, and a caption "Estimated, not measured" in `--muted`. Without the overlay the story is ten views of the same grey Moon.
7. **End of story (medium).** The final CTA is a lone button. Make it a full-width band: big "Open the atlas" card with a static thumbnail of the atlas UI, plus two secondary links (Market, How the map works).

### 3.3 Atlas (`/en/atlas/`, `atlas/atlas.css`, `atlas/ui/`)

1. **Control layout (highest impact).** Today: layer pills top-left, three utility pills stacked vertically at the top-right at a different height (`top: 60px` vs `12px`), legend bottom-left, a hint pill bottom-centre. When a sheet opens, it covers Places, Compare and Missions, so you cannot switch to Places from a panel. Reorganise:
   - One top bar row: layer segmented control on the left, and on the right a horizontal group `[Places] [Compare 1] [Missions toggle]`, all at `top: 12px`.
   - Make the layer picker a segmented control, not loose pills: one container `background: var(--panel); border-radius: var(--r-pill); padding: 4px; gap: 2px;`, children `border: 0; background: transparent; min-height: 36px; padding: 0 14px;`, selected `background: rgba(255,255,255,.92); color: #0b0c10`. Put a 10px ramp swatch before each layer name (He-3 uses Helio).
   - When a sheet is open on desktop, shift the right-side group left: `.atlas:has(.sheet) .top-right { inset-inline-end: calc(400px + 24px); }`.
   - On mobile keep the segmented control as a horizontally scrolling row, and move Places / Compare / Missions into a single bottom bar above the safe area (3 equal buttons), not a vertical stack covering the globe.

2. **Point panel hierarchy (high).** The panel is a 400px column the full height of the screen with content in the top 40%. Make the sheet hug content on desktop: `.sheet { bottom: auto; max-height: calc(100% - 24px); }`. Then:
   - Kicker "HERE" for an unnamed point is odd. Use "Selected point" or drop the kicker and show the coordinates as the title in tabular mono (`font-family: var(--mono); font-size: 1.125rem`).
   - Hero number: `.hero-num .value { font-size: var(--fs-stat); font-weight: 600; letter-spacing: -.03em; color: var(--text) }` and colour only a 6px Helio-ramp chip before it with the value's own ramp colour. The value then is literally "on the map's scale".
   - Add a percentile bar under the number: a 4px track with the Helio gradient and a white tick at the percentile, labels "Moon low / high". This replaces the vague sentence "About average for the Moon" with something visual (keep the sentence as caption).
   - Actions: three buttons wrap to two rows (Share alone on row 2). Use a grid: `.actions { display: grid; grid-template-columns: 1fr 1fr auto; }` with Share as a 44px icon button, or put Share in the header next to close.
   - "Nearest mission: Apollo 17 (1972), 0 km away" when you are on the site: hide distance under 5 km, say "Landing site".
   - Remove the light blotch visible at the top-right of every sheet: it is the backdrop blur of the white Missions pill behind the sheet. Raise sheet opacity (`--panel: rgba(14,16,22,.9)`) or hide `.top-right` while a sheet is open on desktop.

3. **Full report (high).** Good content, weak structure. 
   - The close button scrolls away with the content. Make the head sticky: `.sheet-head { position: sticky; top: -18px; padding-top: 18px; background: linear-gradient(var(--panel-solid) 80%, transparent); z-index: 1; }`. Also add a back arrow ("‹ Point") on the left since close returns to the panel, not to the map.
   - Two stats side by side instead of stacked: `In place 80 t` and `Recoverable 56 t` in a 2-column grid with the same `--fs-stat`.
   - Units: "680K t", "390K t", "3.9K MWh", "4.2K L" and "$1T to $1.2T" mix compact notation and units, and "T" next to "t" reads as tonnes. Use real unit scaling: 680,000 t, 390,000 t, 3.9 GWh, 4,200 L, "$1.0 to 1.2 trillion". In `format.ts`, scale units (kg, t, kt, Mt; Wh, kWh, MWh, GWh) instead of `notation: 'compact'`, and spell out "million / billion / trillion" via `compactDisplay: 'long'` for money.
   - The two range sliders: style them. `input[type=range] { appearance: none; height: 4px; background: linear-gradient(to right, var(--accent) var(--p), var(--line-2) var(--p)); border-radius: 2px; } ::-webkit-slider-thumb { appearance: none; width: 18px; height: 18px; border-radius: 50%; background: var(--text); box-shadow: 0 0 0 4px rgba(242,181,68,.25); }`. Show the value as a chip to the right ("50 km").
   - Footer buttons "Download CSV" and "How we estimate this" are stacked pills of different widths: make them a single row, CSV as `btn` with a download glyph, method as a text link.

4. **For professionals section (high).**
   - Factor bars are misleading: the bar shows the factor score while the number next to it is the weight, so "Helium-3 grade, empty bar, 50%" looks like a 50% bar that failed to render. Show both explicitly: label, bar (score), score number, and the weight as a small muted "x0.50" or "weight 50%". Bar fill in `--text-2`, not gold (gold is He-3).
   - Score "35/100": give it a ring or a 0 to 100 linear gauge, and a qualitative label (Low, Fair, Good, Strong) next to it.
   - Native controls: the checkbox renders in system blue. Add `accent-color: var(--accent)` globally on `input`. Restyle the `<select>` with `appearance: none`, a chevron background, `--bg-3` fill, `--r-sm`.
   - Inputs: 6 fields in a 2-column grid look like a form. Group them under "Machine" (rate, machines, hours) and "Process" (depth, heating, sieve) with `--fs-label` subheads, put units as suffixes inside the field (`<span class="suffix">t/h</span>`), and right-align numbers.
   - Disclosure styles are mixed: the section uses a "+" summary, "How this is calculated" uses the browser triangle. Pick one: chevron that rotates 180 degrees, used everywhere (glossary too).
   - "Not scored yet (layer not available): ..." is dev language in the UI. Say "Not included yet: digging depth, confidence, sunlight."

5. **Globe markers and labels (medium).** Mission markers are plain white dots with no label until you zoom in, and the labels at zoom are 10px grey on grey, almost unreadable. Use a 6px dot with a 1.5px dark ring (`#06070a`) so it reads on bright highlands, and labels in `--fs-small` 500 white with a 3px dark text halo (Cesium `outlineColor` black, `outlineWidth: 3`, `style: FILL_AND_OUTLINE`). Colour: `--info` blue for missions so they never compete with He-3 gold. The pick marker (gold dot with gold circle) should be white, so it stays visible over the Helio ramp's gold top.

6. **Legend (medium).** Good content, slightly heavy. Narrow it to 260px, title in `--fs-ui` 600, hint in `--fs-small` `--muted`, bar 8px with `border-radius: 4px` and a 1px inner line, add a middle tick label. On mobile collapse it to a single line (ramp + min/max) that expands on tap; today it covers 15% of the screen.

7. **Places list (medium).** A plain list of names and Latin names. Add the He-3 value per place on the right as a tabular number with a mini ramp chip, sort within groups by He-3, and let the list be filtered by a small search input at top. Latin names in italic `--muted` are good, keep.

8. **Compare (medium).** With one item it is a lone bar and a one-column table with bold row headers everywhere. Row headers should be `font-weight: 400; color: var(--text-2)`; column headers 600. Missing values show "·" or "-"; use an en-width "n/a" in `--muted` or a dimmed dash, consistently. Empty and one-item states should guide: "Add up to 3 places from their panel to compare them." "Remove" as an underlined grey link under the title looks unfinished; use a small × icon button in the header cell.

### 3.4 Market (`/en/market/`)

1. **Price chart is not a chart of time (highest).** `PriceChart.astro` draws categorical rows ("pre-2008", "2009", "2010 open market", "2011", "2024-2025") on a fixed 640px SVG. It reads as a bar chart of categories, not a price history, and on mobile the 12px labels shrink to about 7px. Make it a real time axis: x = year (2000 to 2026), y = USD per litre, each source as a vertical range bar (low to high) at its year, colour by source type (government auction vs open market), with a log y axis because the range is $40 to $3,000. Render the SVG at the container width (measure in a tiny client script, or draw two variants with `viewBox` 640 and 360 and swap with CSS) so text stays 12px. Gridline ticks at round numbers ($100, $1,000, $3,000), not $1,300 and $2,600.

2. **Price card (high).** Strong idea, plain execution. Make the big number white, the range bar beneath it a mini range-plot on a 0 to $4,000 axis with the two published ranges marked (industry 2,000 to 2,600; Interlune 2,700). Move "UNCONFIRMED" into a proper status chip: `--r-sm`, `--fs-label`, dashed border, and explain on hover. Spelling: the page mixes "litre" (headings) and "liter" (notes). Pick one per locale (US English for `en`: "liter") and fix in `market.json`.

3. **Supply and demand columns (medium).** Two columns of text blocks with uneven lengths leave a big hole under Demand. Turn Supply into a horizontal bar list of litres per year where known (8,000; 26,000 potential; 18,600 claim) with the unknowns listed below as text, and Demand into cards with a trend arrow chip (`↑ growing` in `--ok`, `↓ shrinking` in `--muted`) instead of a bare glyph after the title.

4. **Deals table (medium).** No header row, so "3 liters ... Delivery by April 2029" and "May 7, 2025" are unlabeled, and footnote numbers float alone under dates. Add `<thead>` (Buyer, Seller, What, Signed), sort by date descending (NASA May 2026 is currently between 2025 rows), attach footnotes to the "What" cell, and on mobile turn rows into stacked cards (`display: grid` per row under 640px).

5. **Companies (medium).** Underlined company names are the only underlined text in the grid, which makes it noisy. Remove the underline (`text-decoration: none`), add an external-link glyph after the name, put the country as a small chip, and equalize card heights with `grid-auto-rows: 1fr` or let them be masonry but trim long notes to 3 lines with a "more" toggle.

6. **Timeline (low-medium).** Good. Add a vertical rail: `.timeline { border-inline-start: 1px solid var(--line-2); padding-inline-start: var(--s-5); } .timeline li::before { content:''; width: 9px; height: 9px; border-radius: 50%; background: var(--bg); border: 2px solid var(--text-2); position: absolute; inset-inline-start: -29px; top: 18px; }` and make future items (planned) hollow and past ones filled. Mark "today" with a gold line.

7. **Sources (low).** Footnote numbers are gold superscripts with no visible link affordance and run together ("5,6,13"). Use `--info`, add thin spaces, and on click highlight the target source row (`:target { background: var(--accent-soft); }`).

### 3.5 Learn (`/en/learn/` and children)

1. **Learn index is a near-empty page (high).** Four small cards at the top of a black page, then the footer. Make it a proper hub: an intro paragraph, four large cards (min-height 200px) each with a small illustrative diagram (the method card shows the three-step pipeline, the glossary card shows "³He", etc.), and below them "Most asked" with the top 5 FAQ questions as links.
2. **Method page formulas (high).** Formulas are shown in a monospace code block, which looks like a README. Render them as math: Astro + `remark-math` and `rehype-katex` (MIT; self-host the KaTeX fonts) or MathML (`<math>` renders natively in Chrome, Safari, Firefox now). Number the equations and reference them from the text.
3. **Method page tables (medium).** `.prose table` is fine but the header looks the same as the rows. `thead th { font-size: var(--fs-label); text-transform: uppercase; letter-spacing: .08em; color: var(--muted); font-weight: 600; }`. Put symbols in italic math font.
4. **Long-form reading layout (medium).** Add a sticky table of contents on the left at >=1100px (`grid-template-columns: 220px minmax(0, 68ch)`), section numbers, and a "Cite this" box at the end with a copy button.
5. **Glossary (medium).** Long flat list with a "For scientists" disclosure under every item. Add an A to Z jump row at top, group by letter, and make the term a `<dfn>` with an anchor so the atlas can link `glossary#ilmenite`. Use the same chevron disclosure as everywhere.
6. **FAQ (low).** Use `<details>` with full-width rows, 56px min-height, chevron right, and one open at a time is not needed. Add a short answer first line in `--text`, detail in `--text-2`.

---

## 4. What looks amateur or off-standard (blunt)

- **Missing OG image.** `og:image` points to `/og.png`, which 404s. Every share on social or chat shows a blank card. This alone makes the project look unfinished.
- **The logo looks like a face.** Grey disc + three dots reads as a bear or a bowling ball, not a nucleus. And grey on near-black has no presence in the header.
- **First screen has no Moon.** An atlas of the Moon whose landing screen is black text on black. The globe appears only after a full scroll, at 500px, inside a 1080px column on a large monitor.
- **Jagged, noisy story globe.** Nearest-neighbour sampling and a hard edge give a pixel-stepped limb and a sparkly pole. Next to NASA Eyes this is the first thing a space professional will notice.
- **Mobile header overflows.** "Market" cut to "Mark", "Learn" invisible, because the language select is wider than the nav.
- **Mobile story text runs under the globe.** Text visible through the transparent part of the sticky globe column.
- **Sheet covers its own navigation.** Opening a point hides Places, Compare and Missions; a ghost blur of the white Missions pill shows through the sheet.
- **Report close button scrolls away.** On a long report you have to scroll back up to leave.
- **Unit formatting.** "680K t", "3.9K MWh", "4.2K L", "$1T": compact notation is for social counters, not science. "T" next to "t" is a real ambiguity.
- **Factor bars contradict their numbers.** Empty bar next to "50%" looks broken.
- **System blue checkbox, unstyled select and sliders** in an otherwise dark gold UI. Classic "default form controls" tell.
- **Mixed disclosure glyphs** ("+" in one place, the browser triangle in another).
- **Dev strings in UI:** "Not scored yet (layer not available)", "HERE", "0 km away".
- **Gold everywhere.** Kickers, footnotes, sliders, bars, markers, buttons, numbers. When everything is gold, He-3 is not special.
- **Japanese pages in Chinese glyphs** on Apple devices because of the single font stack order.
- **Price chart text at 7px on mobile** (fixed 640px viewBox), and a "price over time" chart with no time axis.
- **Spelling mix:** "litre" and "liter" on the same page.
- **Deals table without headers** and with orphan footnote numbers under dates.
- **Learn hub is a mostly empty page** and the method shows formulas as code.
- **Pure black behind the globe (#000) vs page #07080b:** visible seam where the atlas meets the header. Use `--space` only inside the globe canvas and let the header be the same tone, or make the header `background: rgba(0,0,0,.6)` on the atlas page.

## Suggested order of work

1. OG image, logo, mobile header (one afternoon, removes the "unfinished" signals).
2. Tokens, Inter, `:lang()` stacks, `accent-color`, unit formatting in `format.ts`.
3. Home hero with globe + story globe render fixes + Helio ramp in story and atlas.
4. Atlas control layout, sticky sheet head, panel hierarchy, pro section bars.
5. Market chart rebuild, deals table, learn hub and KaTeX.
