import type { Mission, Point, Site } from './types';

export type Hit =
  | { kind: 'site'; site: Site; name: string; sub: string }
  | { kind: 'mission'; mission: Mission; name: string; sub: string }
  | { kind: 'coord'; point: Point };

const NUM = String.raw`(-?\d+(?:[.,]\d+)?)\s*°?\s*([NSns])?`;
const COORD = new RegExp(String.raw`^\s*${NUM}\s*[,;\s]\s*(-?\d+(?:[.,]\d+)?)\s*°?\s*([EWew])?\s*$`);

/** "8.5 N, 31.4 E", "8.5, 31.4" or "-3 -23.4": north and east positive. */
export function parseCoord(q: string): Point | null {
  const m = q.match(COORD);
  if (!m) return null;
  const n = (s: string) => Number(s.replace(',', '.'));
  const lat = n(m[1]) * (m[2]?.toUpperCase() === 'S' ? -1 : 1);
  const lon = n(m[3]) * (m[4]?.toUpperCase() === 'W' ? -1 : 1);
  return Math.abs(lat) <= 90 && Math.abs(lon) <= 180 ? { lat, lon } : null;
}

const fold = (s: string) => s.normalize('NFD').replace(/\p{M}/gu, '').toLowerCase();

/** Places (by name or IAU name) and missions matching a query, then a coordinate if the query is one. */
export function search(q: string, sites: Array<{ site: Site; name: string; sub: string }>, missions: Mission[], max = 8): Hit[] {
  const c = parseCoord(q);
  if (c) return [{ kind: 'coord', point: c }];
  const needle = fold(q.trim());
  if (!needle) return sites.slice(0, max).map((s) => ({ kind: 'site', ...s }));
  const siteHits: Hit[] = sites.filter((s) => fold(s.name).includes(needle) || fold(s.sub).includes(needle)).map((s) => ({ kind: 'site', ...s }));
  const missionHits: Hit[] = missions.filter((m) => fold(m.name).includes(needle) || fold(m.agency).includes(needle))
    .map((m) => ({ kind: 'mission', mission: m, name: m.name, sub: `${m.agency}, ${m.year}` }));
  return [...siteHits, ...missionHits].slice(0, max);
}
