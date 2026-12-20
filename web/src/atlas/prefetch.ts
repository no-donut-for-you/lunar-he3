/**
 * The built URL of the globe chunk (Cesium, about 1.2 MB compressed), written in by the globe-chunk plugin in
 * astro.config.mjs; the placeholder stays in dev. Read through globalThis so the minifier cannot fold the check below.
 */
const CHUNK: string = (globalThis as { __helunarGlobe?: string }).__helunarGlobe ?? '__HELUNAR_GLOBE_CHUNK__';
let started = false;

/**
 * Downloads the globe chunk into the HTTP cache once the page has loaded, without running it: Cesium still starts on the
 * first input or when the page is idle (useGlobe), but it no longer waits seconds for the network then. fetch() asks for
 * it exactly as import() will (same-origin, cors), so the import is served from the cache in every browser.
 */
export function prefetchGlobe() {
  if (started || !CHUNK.endsWith('.js')) return;
  started = true;
  const go = () => void fetch(CHUNK, { priority: 'low' }).then((r) => r.blob()).catch(() => { /* import() fetches it again */ });
  if (document.readyState === 'complete') go(); else addEventListener('load', go, { once: true });
}
