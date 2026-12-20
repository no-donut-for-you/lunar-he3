import type { FineProduct, FineTiles, Point, Rect } from './types';

/** Raw manifest entry `he3_fine` (pipeline/he3_fine.py). */
export interface RawFine {
  resolution?: { pixelMEquator?: number };
  tiles?: { url: string; minimumLevel: number; maximumLevel: number; rectangle: Rect };
}

/** The tiled near-side product, or undefined when the manifest has none. */
export function fineOf(raw: RawFine | undefined): FineProduct | undefined {
  const t = raw?.tiles;
  if (!t?.url || !t.rectangle) return undefined;
  return {
    url: `/${t.url.replace(/^\//, '')}`, minZoom: t.minimumLevel, maxZoom: t.maximumLevel, rect: t.rectangle,
    meters: Math.round((raw?.resolution?.pixelMEquator ?? 400) / 100) * 100,
  };
}

export const inRect = (r: Rect, p: Point) => p.lon >= r.west && p.lon <= r.east && p.lat >= r.south && p.lat <= r.north;

/** Map detail in metres at a point: the fine product's, or null outside it. */
export const fineAt = (fine: FineProduct | null | undefined, p: Point): number | null => (fine && inRect(fine.rect, p) ? fine.meters : null);

/** Tiles of the geographic scheme (2 x 1 at z0) that the rectangle touches at zoom z. */
export function tileRange(r: Rect, z: number) {
  const d = 180 / 2 ** z, eps = 1e-9;
  const x0 = Math.floor((r.west + 180) / d + eps), x1 = Math.ceil((r.east + 180) / d - eps) - 1;
  const y0 = Math.floor((90 - r.north) / d + eps), y1 = Math.ceil((90 - r.south) / d - eps) - 1;
  return { x0, x1, y0, y1, cols: x1 - x0 + 1 };
}

const bitmaps = new Map<string, Uint8Array>();
const bytesOf = (b64: string) => {
  let b = bitmaps.get(b64);
  if (!b) { b = Uint8Array.from(atob(b64), (c) => c.charCodeAt(0)); bitmaps.set(b64, b); }
  return b;
};

/** Whether tile z/x/y was written. Without a bitmap every tile in range counts as present. */
export function hasTile(tiles: FineTiles | undefined, r: Rect, z: number, x: number, y: number): boolean {
  const { x0, x1, y0, y1, cols } = tileRange(r, z);
  if (x < x0 || x > x1 || y < y0 || y > y1) return false;
  const b64 = tiles?.[z];
  if (!b64) return !tiles;
  const i = (y - y0) * cols + (x - x0);
  return ((bytesOf(b64)[i >> 3] ?? 0) >> (i & 7) & 1) === 1;
}
