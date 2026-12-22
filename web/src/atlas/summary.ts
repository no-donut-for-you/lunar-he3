import { regionStats } from './grid';
import { groundOf, type Ground } from './ground';
import { readPlace } from './reading';
import { sureOf, type Sure } from './sure';
import type { Grids } from './useAtlasData';
import type { Manifest, PlaceValue, Point, Sample, Site } from './types';

export interface PlaceSummary {
  point: Point; site: Site | null; values: Record<string, number | null>;
  he3: number | null; low: number | null; high: number | null; slope: number | null; sure: Sure;
  /** Ground numbers over the place (null until the ground grids load). */
  ground: Ground | null;
}

/**
 * The numbers one place shows everywhere (report, bottom sheet, compare column): He-3 central, low and high
 * (area means for a named place, the cell for a free point), slope the same way, and how sure the map is.
 * `known`: a named place's area means from the build, shown while the grids load.
 */
export function summarize(manifest: Manifest | null, grids: Grids, p: Point, site: Site | null, radiusKm: number, samples: Sample[], known?: PlaceValue | null): PlaceSummary {
  const values = readPlace(manifest, grids, p, site?.radiusKm ?? null);
  const sl = manifest?.layers.slope, g = grids.slope;
  const slope = site && sl && g ? regionStats(sl, g, p, site.radiusKm)?.mean ?? null : values.slope ?? null;
  const v = values.he3 == null && known?.he3 != null ? known : { he3: values.he3 ?? null, low: values.he3_low ?? null, high: values.he3_high ?? null };
  const sure = sureOf(p, site?.radiusKm ?? radiusKm, values.he3_quality ?? null, samples, 'he3' in values && v.he3 == null);
  const ground = groundOf(manifest, grids, p, site?.radiusKm ?? radiusKm);
  return { point: p, site, values, he3: v.he3, low: v.low, high: v.high, slope, sure, ground };
}

/** Pairs of compared places whose He-3 ranges overlap: which one is richer is then not certain. */
export function overlaps(items: Array<{ low: number | null; high: number | null }>): Array<[number, number]> {
  const out: Array<[number, number]> = [];
  items.forEach((a, i) => items.forEach((b, j) => {
    if (j > i && a.low != null && a.high != null && b.low != null && b.high != null && a.low <= b.high && b.low <= a.high) out.push([i, j]);
  }));
  return out;
}

/** Index of the largest central value, or -1 when fewer than two places have one. */
export function largest(items: Array<{ he3: number | null }>): number {
  const withV = items.filter((i) => i.he3 != null);
  if (withV.length < 2) return -1;
  return items.reduce((best, x, i) => ((x.he3 ?? -1) > (items[best].he3 ?? -1) ? i : best), 0);
}
