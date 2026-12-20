# Helunar: accessibility, performance, SEO and best-practices review

Date: 2026-12-19. Production build (`npx astro build`, 66 pages) served with `astro preview` on :4381 (HTTP/1.1 with gzip). Tested with Lighthouse 12.8.2 (headless Chrome), plus a puppeteer keyboard probe of the atlas. Findings only: no source files were changed.

## Scores

| Page | Mobile P / A / BP / SEO | Desktop P / A / BP / SEO | Mobile LCP | Mobile TBT | Transfer |
|---|---|---|---|---|---|
| /en/ | **99-100** / 92 / 100 / 100 (median of 3) | 100 / 89 / 100 / 100 | 1.65 s | 0-40 ms | 690 KB |
| /en/atlas/ | **35** / 96 / 100 / 100 | **60** / 96 / 100 / 100 | **65 s** (sim.) | 4.2 s | **12.7 MB** |
| /en/market/ | 100 / 100 / 100 / 100 | 100 / 100 / 100 / 100 | 1.65 s | 0 | 95 KB |
| /en/learn/method/ | **93** / 100 / 100 / 100 (3 runs, stable) | 100 / 100 / 100 / 100 | 2.55 s | 0 | 256 KB |
| /ja/ | 99-100 / 92 / 100 / 100 (median of 3) | 100 / 89 / 100 / 100 | 1.65 s | 0-50 ms | 692 KB |

Notes on the numbers:
- The first mobile run of /en/ scored 72 (TBT 1.5 s). Two more runs scored 100 and 99, so that was cold-start noise and is not reported as a defect.
- CLS is 0 to 0.007 everywhere except /en/atlas/ on desktop (0.041).
- The Cesium bundle (`globe.*.js`, 4.2 MB raw, 1.09 MB gzip) loads **only on /atlas/**, through `import('./globe')` in `src/atlas/useGlobe.ts:25`. This is correct.
- **No Google or other third-party origin** is requested on any tested page. Every request was same-origin. Cesium ion and Bing are not used (the base layer is passed in, and there is no terrain provider). The outbound `<a>` links (Wikipedia, arXiv and others) are only links, so the site still works in China.
- `lang` and `dir` are correct on all 8 locales (`zh-Hans`, `pt-BR` and so on). Each `<option>` in the language select has its own `lang`.
- `--muted #8a8983` on `#06070a` is **5.74:1**, which passes AA. It is 5.16:1 on `--bg-3` and 5.42:1 on `--panel-solid`. The muted token is fine. The failures below come from opacity and link colour, not from the token.
- The sitemap has 64 URLs, each with 8 hreflang links plus x-default, and the codes are valid. `robots.txt` allows everything and points to the sitemap. Missing: `<lastmod>`.

---

## Findings, ranked by impact

### 1. CRITICAL (Perf): the atlas downloads all 14 grids (about 11 MB gzip, 29 MB raw) before anything is picked
`src/atlas/useAtlasData.ts:19-21` fetches every layer listed in the manifest with `Promise.all`, at High priority. Those downloads compete with the Cesium chunk and the base tiles. Mobile LCP is 65 s (simulated) and TBT is 4.2 s, and the page moves 12.7 MB. A first visit needs no grid at all, and the Panel needs only he3, he3_low, he3_high and he3_quality.
**Fix:** make loading on demand. In `useAtlasData` load only the manifest, and expose `ensure(ids: string[])`:
```ts
const ensure = (ids: string[]) => Promise.all(ids.map((id) => m.layers[id] && loadGrid(m.layers[id]).then((g) => setGrids((s) => ({ ...s, [id]: g })))));
```
Then call it from `Atlas.tsx`:
- on the first `state.pick`, call `ensure(['he3','he3_low','he3_high','he3_quality'])`;
- when `sheet === 'report'` or `'compare'` opens, call `ensure(Object.keys(manifest.layers))`;
- when a percentile is needed, use `he3` only.

Also precompress `public/grids/*.i16` to Brotli at deploy time. The CDN only gzips on the fly. Consider Uint8 quantisation for layers that are only displayed (slope, temperature). Expected result: atlas first-load transfer goes from 12.7 MB to about 1.5 MB.

### 2. CRITICAL (Perf + SEO + A11y): the atlas page has no server-rendered content and no `<h1>`
`src/pages/[locale]/atlas.astro:21` uses `client:only="preact"`, so the HTML is only the header and an empty island. The probe found `h1 count 0`. The LCP element is `p.legend-source`, which appears only after the manifest has loaded and the main thread is free (desktop render delay 10.5 s). Crawlers and no-JS users see a page with almost nothing on it.
**Fix:** render a static shell inside the island slot or next to it:
```astro
<Base ...>
  <h1 class="sr-only">{t('atlas.title')}</h1>
  <p class="atlas-intro">{t('atlas.tapHint')}</p>  <!-- visible until hydration, gives LCP a server text node -->
  <Atlas client:only="preact" .../>
  <noscript><p class="wrap">{t('atlas.noWebgl')}</p></noscript>
</Base>
```
Also start `import('./globe')` in parallel with `loadManifest()` (`useGlobe.ts:21-25`). At the moment it waits for the manifest effect.

### 3. HIGH (A11y, WCAG 1.4.3): home story chapters are dimmed to `opacity: 0.32`, which fails contrast
`src/story/story.css:6` has `.story.js .chapter { opacity: 0.32; }`. Inactive chapters render at 1.54:1 to 2.49:1: text `#3f3f3f`, headings `#505050`, labels `#303131`. This is the main reason home Accessibility scores 89/92 (`color-contrast`).
**Fix:** dim with colour, not opacity, and stay at 4.5:1 or above:
```css
.story.js .chapter:not(.active) :is(h2, p, .figure-value) { color: var(--muted); }   /* 5.74:1 */
.story.js .chapter:not(.active) .figure-label { color: var(--muted); }
```
Then delete the `opacity` rules on lines 6-7. If you keep opacity, 0.72 is the lowest value that keeps `--text-2` body text at about 4.6:1.

### 4. HIGH (A11y, WCAG 1.4.1): source links in figures can only be told apart by colour
`src/story/story.css:21` has `.figure-src a { color: var(--info); text-decoration: none; }`. `--info` against the surrounding `--muted` text is 1.75:1, below the 3:1 that `link-in-text-block` requires.
**Fix:** `.figure-src a { color: var(--info); text-decoration: underline; text-decoration-color: rgba(143,184,255,.5); }`

### 5. HIGH (A11y, keyboard, WCAG 2.1.1 / 2.4.3): atlas sheets have no focus management and no Escape
The probe showed that Enter on the globe opens the Panel but focus stays on the globe. Escape does not close the sheet. Closing a sheet does not return focus. A keyboard user has to tab through 12 controls to reach the result.
**Fix:**
- In `src/atlas/ui/SheetHead.tsx`, focus the `<h2 tabIndex={-1}>` on mount with `useEffect(() => ref.current?.focus(), [])`.
- In `Atlas.tsx`, add `onKeyDown={(e) => e.key === 'Escape' && sheet !== 'none' && close()}` on `.atlas`.
- Store `document.activeElement` when a sheet opens and `.focus()` it again on close (`Atlas.tsx:86-102`).
- On mobile bottom sheets, add `role="dialog" aria-modal="false" aria-labelledby` to `<section class="sheet">`.

### 6. HIGH (A11y, WCAG 4.1.2): the globe element has an aria-label but no role
`src/atlas/Atlas.tsx:72` is `<div class="globe" tabIndex={0} aria-label="Tap anywhere on the Moon">`. Lighthouse reports `aria-prohibited-attr`. The label is also mouse-only wording: keyboard users are never told about arrow keys, +/- or Enter.
**Fix:**
```tsx
<div ref={container} class="globe" tabIndex={0} role="application" aria-roledescription={t('atlas.globeRole')}
  aria-label={t('atlas.globeLabel')} aria-describedby="globe-keys" onKeyDown={globe.onKey} />
<p id="globe-keys" class="sr-only">{t('atlas.keysHint')}</p>  // "Arrow keys rotate, + and - zoom, Enter reads the centre"
```
These three keys need to be added to all 8 locale files.

### 7. HIGH (A11y, WCAG 2.5.3 + 2.4.7): the legend toggle has a name that does not match its text, and no focus ring
`src/atlas/ui/Legend.tsx:19`: `aria-label="Show legend"` replaces the visible text "Helium-3" (`label-content-name-mismatch`). `src/atlas/atlas.css:29` uses `.legend-toggle { all: unset }`, which removes the global `:focus-visible` outline. The probe measured `outline=none` on that element.
**Fix:**
- Remove `aria-label`. Use `<span class="legend-title">{layer}</span><span class="sr-only">, {t('atlas.legendMore')}</span>`.
- Add `.legend-toggle:focus-visible { outline: 2px solid var(--accent); outline-offset: 2px; border-radius: 4px; }` after line 29.

### 8. MEDIUM (A11y, ARIA radio pattern): the layer radios are 7 separate tab stops and arrow keys do nothing
`src/atlas/ui/LayerBar.tsx:14`: buttons with `role="radio"` need a roving tabindex.
**Fix:** add `tabIndex={id === active ? 0 : -1}` and
`onKeyDown={(e) => { const d = { ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1 }[e.key]; if (d) { e.preventDefault(); const n = layers[(layers.indexOf(active) + (dir === 'rtl' ? -d : d) + layers.length) % layers.length]; onChange(n); (e.currentTarget.parentElement?.querySelector(`[data-id="${n}"]`) as HTMLElement)?.focus(); } }}` with `data-id={id}`. An alternative is native `<input type="radio" name="layer">` in labels, which gives arrow keys for free.

### 9. MEDIUM (Perf, mobile home): the story globe always downloads `basemap_2048.webp` (587 KB)
`src/pages/[locale]/index.astro:18` hard-codes the 2048 image. On phones the globe stage is `min(100%, 30vh)`, about 250 CSS px, so 1024 px is enough even at DPR 3. That makes 81% of home page bytes an image the user may never need at that size.
**Fix:** pass both images and pick one in `StoryGlobe.tsx` before `load('basemap')` (line 65):
```ts
const big = c.clientWidth * Math.min(2, devicePixelRatio) > 1100;
images.basemap = big ? '/images/basemap_2048.webp' : '/images/basemap_1024.webp';
```
Apply the same rule to `layerImage()` in `src/story/legends.ts`.

### 10. MEDIUM (Perf, /learn/method mobile 93): two extra Inter subsets (161 KB) load for 7 Greek letters and 2 accented names
Text on the method page triggers `inter-latin-ext` (133 KB, because of "š" and "ć" in citations) and `inter-greek` (30 KB, because of π ρ λ η Σ in MathML). All font files are VeryHigh priority, so Lantern puts them on the FCP path (FCP and LCP 2.55 s).
**Fix (a):** `src/pages/[locale]/learn/method.astro:58` applies the math font only to `td math`. Make it global by adding `math { font-family: math, "STIX Two Math", "Cambria Math", "Latin Modern Math", serif; }` to `src/styles/global.css`. That removes the Greek subset.
**Fix (b):** `src/layouts/Base.astro:2` imports `@fontsource-variable/inter/opsz.css`. Switch to `import '@fontsource-variable/inter';` (wght axis only). Latin drops from 73 to 48 KB on **every page**, and latin-ext from 133 to 85 KB. The cost is losing optical sizing (`global.css:62`), which is barely visible at these sizes.

### 11. MEDIUM (A11y, WCAG 2.5.8): story rail buttons are too small
`src/story/story.css:45` sets `.sg-rail button { width: 28px; height: 22px; }`. Lighthouse `target-size` fails on desktop (A 89).
**Fix:** `height: 24px;` (or 28px), and keep the visible tick as it is.

### 12. MEDIUM (SEO): the 404 page has a canonical and hreflang that point at real pages
`dist/404.html` contains `canonical https://helunar.com/404/` (a URL that does not exist) and hreflang links to the 8 home pages, because `Base.astro:16-28` always prints alternates.
**Fix:** add a `noindex?: boolean` prop to `Base.astro`. When it is set, print `<meta name="robots" content="noindex">` and skip the canonical and alternates. Pass it from `src/pages/404.astro:6`.

### 13. MEDIUM (SEO): the root `/` page uses relative hreflang and canonical URLs, and has no x-default
`src/pages/index.astro:11-12` use `` href={`/${l.path}/`} ``. hreflang URLs must be absolute.
**Fix:** use `new URL(`/${l.path}/`, Astro.site)` for both, and add `<link rel="alternate" hreflang="x-default" href=".../en/">`. Better still: do the language redirect at the CDN edge (a viewer-request function reading `Accept-Language`, with a 302), so crawlers and slow connections skip the JS hop.

### 14. MEDIUM (SEO): there is no structured data except on the FAQ
Only `/learn/faq/` has JSON-LD (`FAQPage`, which is valid). Add these in `Base.astro`, or per page through a `jsonLd` prop:
- every page: a `WebSite` with `name`, `url`, `inLanguage`, plus an `Organization` publisher;
- `/atlas/`: a **`Dataset`** with `name`, `description`, `license`, `creator`, `spatialCoverage` (Moon), `distribution` (`DataDownload` for the CSV and the grids) and `variableMeasured`. This is the best fit: it makes the page eligible for dataset search engines;
- `/learn/method/`: a `TechArticle` or `ScholarlyArticle` with `citation`;
- `/market/`: an `Article` with `dateModified`.

### 15. LOW (A11y): live regions will not reliably announce
- `Atlas.tsx:85`: the toast `role="status"` element is mounted together with its text, so screen readers often skip it. Keep an always-mounted `<div role="status" class="sr-only">{copied ? t('report.copied') : ''}</div>`.
- `Atlas.tsx:73`: the "Loading" message is not live. Add `role="status"`.
- `Legend.tsx:18`: `aria-live="polite"` sits on the whole legend, so every layer switch reads the full legend and source text aloud. Move it to the title span only.

### 16. LOW (A11y, WCAG 2.3.3): Cesium camera flights ignore reduced motion
`src/atlas/globe.ts:80` uses `flyTo(p, heightKm = 1500, duration = 1.6)`. The global CSS rule does not reach canvas animation.
**Fix:** `duration = matchMedia('(prefers-reduced-motion: reduce)').matches ? 0 : 1.6`.

### 17. LOW (CLS, desktop atlas 0.041): the legend grows when the manifest arrives
The legend sits at the bottom of the screen, so it shifts upward when the scale, note and source rows are inserted (`Legend.tsx:23-39`).
**Fix:** reserve the space with `.legend { min-height: 7.5rem }` on desktop, or always render the rows with placeholder text until `layer` exists.

### 18. LOW (A11y): small labelling gaps
- `Header.astro:22`: `aria-label="Main"` is in English on all locales. Use `t('nav.main')`.
- `Report.tsx:22`: the range sliders announce bare numbers. Add `aria-valuetext={p.shown}` ("50 km", "60%").
- `Report.tsx:61`: the `<dt />` is empty. Move the truck count into the previous `<dd>` as a second line.
- `StoryGlobe.tsx:81`: the canvas label is the tagline. Describe the image instead, for example `t('home.globeAlt', { layer })` ("The Moon, coloured by helium-3").

### 19. LOW (SEO / social): Open Graph is incomplete
`Base.astro:29-35`: add `og:site_name`, `og:locale` (`locale.code.replace('-', '_')`), one `og:locale:alternate` per other locale, `og:image:width` 1200, `og:image:height` 630, `og:image:alt`, and `<link rel="apple-touch-icon">`. Also add `<lastmod>` to `src/pages/sitemap.xml.ts`.

### 20. INFO (Best Practices, weight 0)
Lighthouse reports `valid-source-maps` for `globe.*.js`. It does not affect the score. If wanted, set `vite.build.sourcemap: 'hidden'` in `astro.config.mjs` and do not deploy the `.map` files.

---

## What is already good
- There is a skip link (it is the first tab stop and has a visible focus ring). There is one `<main>`, and headings are in order on the content pages.
- The global `:focus-visible` outline works on every control except the legend toggle.
- A global `prefers-reduced-motion` rule exists, and StoryGlobe respects it for its animation and for `scrollIntoView`.
- The language select has a label, its touch area is 36 to 44 px, and all buttons are at least 36 px.
- Inter loads from the same origin with `font-display: swap` and `unicode-range` subsets. CJK falls back to system fonts. No webfont is fetched for zh, ja or ko.
- Market, learn and FAQ score 100 in all four categories on both devices.
- Each locale has its own OG card at 1200x630.
- The site does not depend on any third party, so it is safe for China.
