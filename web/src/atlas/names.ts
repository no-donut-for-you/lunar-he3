import { distanceKm, MOON_RADIUS_KM } from './geo';
import type { XY } from './light/camera';
import type { Mission, Point, Site } from './types';

/** A name on the globe: a place of the atlas, or a landing site without a page of its own. */
export interface PlaceName extends Point { id: string; text: string; tier: 0 | 1 | 2; site: Site | null; landing: boolean }

/** Radius of the Moon on the screen, in CSS pixels, from which each tier of names shows. */
export const TIER_PX = [0, 320, 620] as const;
/** Named in the opening view, most important first; the last four need a Moon as large as a desktop screen shows. */
const FIRST = ['tranquillitatis', 'imbrium', 'serenitatis', 'apollo11', 'tycho', 'procellarum', 'apollo17', 'crisium', 'fecunditatis'];
const SMALL_SCREEN = 5;
/** The sides nobody sees in the opening view have few names, so they do not wait for a closer look. */
const awayFromEarth = (p: Point) => Math.abs(p.lon) > 90 || Math.abs(p.lat) > 70;

/** Every name the globe can show, in order of priority. A landing site goes by its mission ("Apollo 11"). */
export function placeNames(sites: Site[], missions: Mission[], nameOf: (s: Site) => string): PlaceName[] {
  const missionAt = (s: Site) => missions.find((m) => distanceKm(m, s) < 5);
  const rank = (id: string) => { const i = FIRST.indexOf(id); return i < 0 ? FIRST.length : i; };
  const own = sites.map((s): PlaceName => {
    const landing = s.kind === 'landing', i = rank(s.id);
    return { id: s.id, lat: s.lat, lon: s.lon, text: (landing && missionAt(s)?.name) || nameOf(s), tier: i < SMALL_SCREEN ? 0 : i < FIRST.length || awayFromEarth(s) ? 1 : 2, site: s, landing };
  }).sort((a, b) => rank(a.id) - rank(b.id));
  const rest = missions.filter((m) => !sites.some((s) => distanceKm(m, s) < 5))
    .map((m): PlaceName => ({ id: `m-${m.id}`, lat: m.lat, lon: m.lon, text: m.name, tier: awayFromEarth(m) ? 1 : 2, site: null, landing: true }));
  return [...own, ...rest];
}

export interface Box { x0: number; y0: number; x1: number; y1: number }
const PAD = 6, EDGE = 8;
const meets = (a: Box, b: Box) => a.x0 < b.x1 + PAD && b.x0 < a.x1 + PAD && a.y0 < b.y1 && b.y0 < a.y1;

/** The box of a name whose dot is at `at`: the text starts `gap` px after the dot and is `w` px wide. */
export const nameBox = (at: XY, w: number, gap = 9): Box => ({ x0: at.x - 4, y0: at.y - 11, x1: at.x + gap + w, y1: at.y + 11 });

const RING_PX = 17;
/** Where the name of the picked place starts, from the middle of its ring. */
const RING_GAP = 26;
/** The box of the picked place, ring and name; the name goes before the ring where the map ends too soon after it. */
export function pickBox(at: XY, w: number, map: Box): { box: Box; before: boolean } {
  const before = w > 0 && at.x + RING_GAP + w > map.x1 - EDGE && at.x - RING_GAP - w > map.x0 + EDGE;
  const reach = w > 0 ? RING_GAP + w : RING_PX;
  return { before, box: { x0: at.x - (before ? reach : RING_PX), y0: at.y - RING_PX, x1: at.x + (before ? RING_PX : reach), y1: at.y + RING_PX } };
}

/** Which boxes fit on the map without covering one another, the first ones first. `null` is a place on the hidden side. */
export function fitting(boxes: Array<Box | null>, map: Box, taken: Box[] = []): boolean[] {
  const kept = [...taken];
  return boxes.map((b) => {
    if (!b || b.x0 < map.x0 || b.x1 > map.x1 || b.y0 < map.y0 || b.y1 > map.y1 || kept.some((k) => meets(k, b))) return false;
    kept.push(b);
    return true;
  });
}

/** Points of the circle `km` around `p` on the ground. */
export function circleAround(p: Point, km: number, n = 72): Point[] {
  const RAD = Math.PI / 180, d = km / MOON_RADIUS_KM, la = p.lat * RAD, lo = p.lon * RAD;
  return Array.from({ length: n }, (_, i) => {
    const b = (i / n) * 2 * Math.PI;
    const lat = Math.asin(Math.sin(la) * Math.cos(d) + Math.cos(la) * Math.sin(d) * Math.cos(b));
    const lon = lo + Math.atan2(Math.sin(b) * Math.sin(d) * Math.cos(la), Math.cos(d) - Math.sin(la) * Math.sin(lat));
    return { lat: lat / RAD, lon: lon / RAD };
  });
}
