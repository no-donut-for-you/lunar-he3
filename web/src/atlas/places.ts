import { distanceKm } from './geo';
import { HE3_MAX_LAT } from './reading';
import type { PlaceValue, Point, Site } from './types';

/** Places offered on the first visit (atlas chips and home hero): a rich plain, the largest plain, the first landing and the youngest sample. */
export const SUGGESTED = ['tranquillitatis', 'procellarum', 'apollo11', 'rumker'];

/** The named place a point falls in (landing sites win over the plains around them). */
export function siteAt(sites: Site[], p: Point): Site | null {
  let best: Site | null = null;
  for (const s of sites) if (distanceKm(p, s) <= Math.min(s.radiusKm, 60) && (!best || s.radiusKm < best.radiusKm)) best = s;
  return best;
}

/** Places with a He-3 value, richest first (poles have none). */
export function richest(sites: Site[], values: PlaceValue[]): Array<{ site: Site; v: PlaceValue }> {
  const by = new Map(values.map((v) => [v.id, v]));
  return sites
    .map((site) => ({ site, v: by.get(site.id) }))
    .filter((x): x is { site: Site; v: PlaceValue } => x.v?.he3 != null && Math.abs(x.site.lat) <= HE3_MAX_LAT)
    .sort((a, b) => (b.v.he3 ?? 0) - (a.v.he3 ?? 0));
}

/** The next place down the richest-first list, or the richest when the current point is not a named place. */
export function nextRichest(order: Array<{ site: Site }>, current: string | null): Site | null {
  if (!order.length) return null;
  const i = current ? order.findIndex((x) => x.site.id === current) : -1;
  return order[(i + 1) % order.length].site;
}
