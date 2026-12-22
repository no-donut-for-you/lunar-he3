import { regionStats, sample } from './grid';
import type { Grids } from './useAtlasData';
import type { Manifest, Point, Stats } from './types';

/** The He-3 map ends at this latitude, with the titanium maps it is made from (manifest he3UnconstrainedAboveLat). */
export const HE3_MAX_LAT = 65;
const isHe3 = (id: string) => id.startsWith('he3') && id !== 'he3_quality';
const masked = (id: string, lat: number) => isHe3(id) && Math.abs(lat) > HE3_MAX_LAT;

/** Values at a point for every layer that has a grid. */
export function readPoint(manifest: Manifest | null, grids: Grids, p: Point): Record<string, number | null> {
  const out: Record<string, number | null> = {};
  if (!manifest) return out;
  for (const [id, layer] of Object.entries(manifest.layers)) {
    const g = grids[id];
    if (g) out[id] = masked(id, p.lat) ? null : sample(layer, g, p);
  }
  return out;
}

/** Circle statistics for every layer that has a grid. */
export function readRegion(manifest: Manifest | null, grids: Grids, p: Point, radiusKm: number): Record<string, Stats | null> {
  const out: Record<string, Stats | null> = {};
  if (!manifest) return out;
  for (const [id, layer] of Object.entries(manifest.layers)) {
    const g = grids[id];
    if (g) out[id] = regionStats(layer, g, p, radiusKm, isHe3(id) ? HE3_MAX_LAT : 90);
  }
  return out;
}

/** Global distribution of a grid, used to say "richer than X% of the Moon". */
export function percentileOf(manifest: Manifest | null, grids: Grids, id: string, value: number): number | null {
  const layer = manifest?.layers[id];
  const g = grids[id];
  if (!layer || !g) return null;
  let below = 0, total = 0;
  for (let row = 0; row < layer.height; row++) {
    const w = Math.cos(((90 - (row + 0.5) * (180 / layer.height)) * Math.PI) / 180);
    for (let col = 0; col < layer.width; col += 2) {
      const raw = g[row * layer.width + col];
      if (raw === layer.nodata) continue;
      total += w;
      if (raw * layer.scale + layer.offset < value) below += w;
    }
  }
  return total ? (below / total) * 100 : null;
}

/** A named place reads as its area mean for He-3 (same math as Places and the report); a free point reads the cell. */
export function readPlace(manifest: Manifest | null, grids: Grids, p: Point, radiusKm: number | null): Record<string, number | null> {
  const out = readPoint(manifest, grids, p);
  if (!radiusKm) return out;
  const r = readRegion(manifest, grids, p, radiusKm);
  for (const id of ['he3', 'he3_low', 'he3_high']) if (id in r) out[id] = r[id]?.mean ?? null;
  return out;
}
