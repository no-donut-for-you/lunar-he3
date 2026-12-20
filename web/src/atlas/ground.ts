import { regionStats, sample } from './grid';
import type { Manifest, Point } from './types';

type Grids = Record<string, Int16Array>;

/** Ground numbers of a place: area means over the circle, and the distance to the nearest regolith estimate from its centre. */
export interface Ground {
  /** Rock cover, % of area (Diviner, rocks about 1 m and larger). */
  rocks: number | null;
  /** Share of the ground at most 5 and 10 degrees steep, % of area (LOLA, 237 m pixels). */
  workable5: number | null;
  workable10: number | null;
  /** Median slope of the 237 m pixels, mean over the circle, degrees. */
  slopeMedian: number | null;
  /** Modelled regolith thickness, m, and how far its nearest point estimate is, km. */
  regolith: number | null;
  regolithNearestKm: number | null;
}

const KEYS: Array<[keyof Ground, string]> = [['rocks', 'rocks'], ['workable5', 'workable5'], ['workable10', 'workable10'], ['slopeMedian', 'slope_median'], ['regolith', 'regolith']];

/** Null until the ground grids are loaded. */
export function groundOf(manifest: Manifest | null, grids: Grids, p: Point, radiusKm: number): Ground | null {
  if (!manifest || !KEYS.some(([, id]) => grids[id])) return null;
  const out = { regolithNearestKm: null } as Ground;
  for (const [k, id] of KEYS) {
    const l = manifest.layers[id], g = grids[id];
    out[k] = l && g ? regionStats(l, g, p, radiusKm)?.mean ?? null : null;
  }
  const nl = manifest.layers.regolith_nearest, ng = grids.regolith_nearest;
  out.regolithNearestKm = nl && ng ? sample(nl, ng, p) : null;
  return out;
}

/** Share of the circle flat enough to work, 0 to 1, from the workable10 layer. */
export const workableFrac = (g: Ground | null) => (g?.workable10 != null ? g.workable10 / 100 : null);
