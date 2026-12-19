import type { Point } from './types';

export const MOON_RADIUS_KM = 1737.4;
const RAD = Math.PI / 180;

export function distanceKm(a: Point, b: Point): number {
  const dLat = (b.lat - a.lat) * RAD;
  const dLon = (b.lon - a.lon) * RAD;
  const h = Math.sin(dLat / 2) ** 2 + Math.cos(a.lat * RAD) * Math.cos(b.lat * RAD) * Math.sin(dLon / 2) ** 2;
  return 2 * MOON_RADIUS_KM * Math.asin(Math.min(1, Math.sqrt(h)));
}

export function wrapLon(lon: number): number {
  return ((((lon + 180) % 360) + 360) % 360) - 180;
}

export function formatCoord(p: Point, digits = 2): string {
  const ns = p.lat >= 0 ? 'N' : 'S';
  const ew = p.lon >= 0 ? 'E' : 'W';
  return `${Math.abs(p.lat).toFixed(digits)}° ${ns}, ${Math.abs(p.lon).toFixed(digits)}° ${ew}`;
}

export function nearest<T extends Point>(p: Point, items: T[]): { item: T; km: number } | null {
  let best: { item: T; km: number } | null = null;
  for (const item of items) {
    const km = distanceKm(p, item);
    if (!best || km < best.km) best = { item, km };
  }
  return best;
}
