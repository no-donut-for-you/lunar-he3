/**
 * The light globe's whole-globe images (data/images, same colours as the tiles, in lighter copies made by
 * atlas/build/lightImages.ts). Phones get the 1024 px images, enough for a globe that turns until Cesium takes over; larger
 * screens get 2048, close to the sharpness of the still image. The page starts the opening pair and the manifest as soon
 * as the still image (the LCP element) is in (earlyScript, inline in atlas.astro), long before the atlas code has loaded.
 */
import { dataUrl } from '../dataUrl';

const blobs = new Map<string, Promise<Blob>>();
export const MANIFEST_URL = '/grids/manifest.json';

export const texSize = (): 1024 | 2048 => (Math.min(innerWidth, innerHeight) >= 640 ? 2048 : 1024);
export const imageUrl = (id: string, size: number = texSize()) => `/images/light/${id}_${size}.webp`;
/** The image URL the atlas fetches: with the data version (atlas/dataUrl.ts), as the page's earlyScript asks for it. */
export const lightUrl = (id: string) => dataUrl(imageUrl(id));

// earlyScript inlines the two functions above (their source), so the page and the atlas always agree on the URLs.
/** Inline page script: fetches the basemap, the opening layer (?layer=, else helium-3) and the manifest once the still image is in. */
export const earlyScript = (dataVersion: string) => `(() => {
  const img = document.querySelector('.atlas-poster img');
  const go = () => {
    if (window.__helunarEarly) return;
    const size = (${texSize.toString()})(), url = ${imageUrl.toString()}, q = '?v=${dataVersion}', l = new URLSearchParams(location.search).get('layer') || 'he3', early = {};
    for (const id of new Set(['basemap', /^[a-z0-9_]+$/.test(l) ? l : 'he3'])) { const u = url(id, size) + q; early[u] = fetch(u); }
    early['${MANIFEST_URL}' + q] = fetch('${MANIFEST_URL}' + q);
    window.__helunarEarly = early;
  };
  if (!img || img.complete) go(); else { img.addEventListener('load', go, { once: true }); img.addEventListener('error', go, { once: true }); }
})();`;

/** The response the page already asked for (used once), else a new request. */
export function early(url: string): Promise<Response> {
  const map = (window as { __helunarEarly?: Record<string, Promise<Response>> }).__helunarEarly;
  const r = map?.[url];
  if (map) delete map[url];
  return r ?? fetch(url, { priority: 'high' });
}

export function imageBlob(url: string): Promise<Blob> {
  let p = blobs.get(url);
  if (!p) {
    p = early(url).then((r) => { if (!r.ok) throw new Error(`${url} ${r.status}`); return r.blob(); });
    p.catch(() => blobs.delete(url));
    blobs.set(url, p);
  }
  return p;
}
