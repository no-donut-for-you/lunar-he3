import type { Request, UrlTemplateImageryProvider } from 'cesium';
import type { Rect } from './types';

type Image = CanvasImageSource;
type Get = (x: number, y: number, level: number, request?: Request) => Promise<Image> | undefined;
export interface Fine { minZoom: number; rect: Rect; has: (z: number, x: number, y: number) => boolean }

const SIZE = 256;
/** Not drawn at this zoom: Cesium marks the tile failed and keeps showing the coarser tile of the same layer (no request). */
const NONE = () => Promise.reject(new Error('none'));

let clearTile: HTMLCanvasElement | null = null;
const clear = () => (clearTile ??= Object.assign(document.createElement('canvas'), { width: 1, height: 1 }));

/** Tile bounds in degrees in the geographic scheme (2 x 1 at z0). */
function bounds(z: number, x: number, y: number) {
  const d = 180 / 2 ** z;
  return { west: -180 + x * d, east: -180 + (x + 1) * d, north: 90 - y * d, south: 90 - (y + 1) * d, d };
}

/**
 * One provider for the coarse overlay (zooms up to `coarseMax`) and the finer tiles inside `fine.rect` from `fine.minZoom`:
 * a single imagery layer, so while a finer tile loads Cesium keeps drawing its coarse ancestor (no hole, no flicker), and
 * each coarse tile is fetched once. Outside the rectangle the coarse tiles are stretched by Cesium, as before; tiles across
 * its edge are stitched from both on a canvas, and fully clear fine tiles (not written by the pipeline) are never requested.
 */
export function stitched(coarse: UrlTemplateImageryProvider, fineProvider: UrlTemplateImageryProvider, coarseMax: number, fine: Fine): Get {
  const getCoarse: Get = coarse.requestImage.bind(coarse) as Get;
  const getFine: Get = fineProvider.requestImage.bind(fineProvider) as Get;
  const parents = new Map<string, Promise<Image | null>>();
  const parent = (x: number, y: number) => {
    const k = `${x}/${y}`;
    let p = parents.get(k);
    if (!p) { p = (getCoarse(x, y, coarseMax) ?? Promise.reject(new Error('busy'))).catch(() => null); parents.set(k, p); }
    return p;
  };
  const r = fine.rect;

  async function stitch(x: number, y: number, z: number, b: ReturnType<typeof bounds>, finePromise: Promise<Image> | null): Promise<Image> {
    const k = 2 ** (z - coarseMax), px = Math.floor(x / k), py = Math.floor(y / k), part = SIZE / k;
    const [base, top] = await Promise.all([parent(px, py), finePromise]);
    const c = Object.assign(document.createElement('canvas'), { width: SIZE, height: SIZE });
    const g = c.getContext('2d');
    if (!g) return top ?? clear();
    if (base) g.drawImage(base, (x - px * k) * part, (y - py * k) * part, part, part, 0, 0, SIZE, SIZE);
    const px0 = (v: number) => Math.round(Math.min(SIZE, Math.max(0, v)));
    const x0 = px0(((r.west - b.west) / b.d) * SIZE), x1 = px0(((r.east - b.west) / b.d) * SIZE);
    const y0 = px0(((b.north - r.north) / b.d) * SIZE), y1 = px0(((b.north - r.south) / b.d) * SIZE);
    g.clearRect(x0, y0, x1 - x0, y1 - y0);
    if (top) g.drawImage(top, x0, y0, x1 - x0, y1 - y0, x0, y0, x1 - x0, y1 - y0);
    return c;
  }

  return (x, y, z, request) => {
    if (z < fine.minZoom) return z <= coarseMax ? getCoarse(x, y, z, request) : NONE();
    const b = bounds(z, x, y);
    const touches = b.west < r.east && b.east > r.west && b.south < r.north && b.north > r.south;
    if (!touches) return NONE();
    const inside = b.west >= r.west && b.east <= r.east && b.south >= r.south && b.north <= r.north;
    const has = fine.has(z, x, y);
    const top = has ? getFine(x, y, z, request) : null;
    if (has && !top) return undefined; // too many requests in flight: Cesium asks again later
    if (inside) return top ?? Promise.resolve(clear());
    return stitch(x, y, z, b, top ?? null);
  };
}
