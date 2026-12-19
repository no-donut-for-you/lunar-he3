import { MOON_RADIUS_KM } from './geo';
import type { Point } from './types';

/**
 * The atlas paints a still image of its opening globe view before Cesium starts (it is the LCP element),
 * and a tap on that image already reads the point under the finger. The geometry here matches
 * `useGlobe`'s opening camera: straight down over START, Cesium's 60 degree field of view
 * (horizontal when the viewport is wider than tall, vertical otherwise).
 */
export const START: Point = { lat: 10, lon: 15 };
export const START_KM = { wide: 7000, tall: 4300 } as const;
export type Framing = keyof typeof START_KM;

const RAD = Math.PI / 180;
const HALF_FOV = Math.tan(30 * RAD);

/** tan of the globe's angular radius seen from the camera. */
const tanLimb = (f: Framing) => Math.tan(Math.asin(MOON_RADIUS_KM / (MOON_RADIUS_KM + START_KM[f])));

/** Globe diameter as a fraction of the viewport width (wide) or height (tall). */
export const diameterFraction = (f: Framing) => tanLimb(f) / HALF_FOV;

export const framingOf = (w: number, h: number): Framing => (w > h ? 'wide' : 'tall');

/**
 * The surface point seen at (x, y) on the poster, both in [-1, 1] from the disc centre (y up),
 * or null outside the Moon.
 */
export function posterPoint(f: Framing, x: number, y: number, center: Point = START): Point | null {
  const k = tanLimb(f);
  const d = (MOON_RADIUS_KM + START_KM[f]) / MOON_RADIUS_KM;
  let dx = x * k, dy = y * k, dz = -1;
  const n = Math.hypot(dx, dy, dz);
  dx /= n; dy /= n; dz /= n;
  const b = d * dz, disc = b * b - (d * d - 1);
  if (disc < 0) return null;
  const t = -b - Math.sqrt(disc);
  const X = t * dx, Y = t * dy, Z = d + t * dz;
  const p0 = center.lat * RAD, l0 = center.lon * RAD;
  const sp = Math.sin(p0), cp = Math.cos(p0), sl = Math.sin(l0), cl = Math.cos(l0);
  // camera frame (east, north, up) to Moon-fixed axes
  const wx = -sl * X - sp * cl * Y + cp * cl * Z;
  const wy = cl * X - sp * sl * Y + cp * sl * Z;
  const wz = cp * Y + sp * Z;
  return { lat: Math.asin(Math.max(-1, Math.min(1, wz))) / RAD, lon: Math.atan2(wy, wx) / RAD };
}

/** The poster point under a pointer event on `el`, which is the full globe viewport. */
export function pointerPoint(el: HTMLElement, clientX: number, clientY: number): Point | null {
  const r = el.getBoundingClientRect();
  const f = framingOf(r.width, r.height);
  const radius = (diameterFraction(f) * (f === 'wide' ? r.width : r.height)) / 2;
  return posterPoint(f, (clientX - r.left - r.width / 2) / radius, -(clientY - r.top - r.height / 2) / radius);
}

export const POSTER_SIZES = [640, 800, 1024, 1400] as const;

/** Where a surface point sits on the poster, x and y in [-1, 1] from the disc centre (y up), or null on the far side. */
export function posterXY(f: Framing, p: Point, center: Point = START): { x: number; y: number } | null {
  const d = (MOON_RADIUS_KM + START_KM[f]) / MOON_RADIUS_KM;
  const la = p.lat * RAD, lo = p.lon * RAD, p0 = center.lat * RAD, l0 = center.lon * RAD;
  const v = [Math.cos(la) * Math.cos(lo), Math.cos(la) * Math.sin(lo), Math.sin(la)];
  const sp = Math.sin(p0), cp = Math.cos(p0), sl = Math.sin(l0), cl = Math.cos(l0);
  const X = -sl * v[0] + cl * v[1];
  const Y = -sp * cl * v[0] - sp * sl * v[1] + cp * v[2];
  const Z = cp * cl * v[0] + cp * sl * v[1] + sp * v[2];
  if (Z < 1 / d) return null;
  const k = tanLimb(f);
  return { x: X / (d - Z) / k, y: Y / (d - Z) / k };
}
