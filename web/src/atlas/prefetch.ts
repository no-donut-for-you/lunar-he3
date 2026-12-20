/**
 * The built URL of the globe chunk (Cesium, about 1.2 MB compressed), written in by the globe-chunk plugin in
 * astro.config.mjs; the placeholder stays in dev. Read through globalThis so the minifier cannot fold the check below.
 */
const CHUNK: string = (globalThis as { __helunarGlobe?: string }).__helunarGlobe ?? '__HELUNAR_GLOBE_CHUNK__';
let started: Promise<void> | null = null;

/**
 * Downloads the globe chunk into the HTTP cache once the page has loaded, without running it: Cesium starts when the
 * reader leaves the light globe alone (swap.ts), and it no longer waits seconds for the network then. Resolves when
 * the download is over (or failed). fetch() asks for
 * it exactly as import() will (same-origin, cors), so the import is served from the cache in every browser.
 */
export function prefetchGlobe(): Promise<void> {
  if (!CHUNK.endsWith('.js')) return Promise.resolve();
  started ??= new Promise<void>((resolve) => {
    const go = () => void fetch(CHUNK, { priority: 'low' }).then((r) => r.blob()).catch(() => { /* import() fetches it again */ }).finally(resolve);
    if (document.readyState === 'complete') go(); else addEventListener('load', go, { once: true });
  });
  return started;
}
