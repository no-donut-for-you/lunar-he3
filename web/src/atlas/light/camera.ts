import { MOON_RADIUS_KM, wrapLon } from '../geo';
import type { Point } from '../types';

/**
 * Camera of the light globe, in Cesium's conventions so the hand-over is seamless: straight down over a surface point,
 * north up, `km` above the surface, a 60 degree field of view across the larger side of the viewport.
 */
export interface Cam { lat: number; lon: number; km: number }

const RAD = Math.PI / 180;
const TAN30 = Math.tan(30 * RAD);
/** Cesium's maximumZoomDistance in globe.ts. */
export const MAX_KM = 20_000;
/** Closest the light globe goes: the whole-globe images show at most this many CSS pixels per texel, and never below. */
const PX_PER_TEXEL = 3;
const FLOOR_KM = 1500;

export const tanHalf = (w: number, h: number) => {
  const y = w > h ? TAN30 / (w / h) : TAN30;
  return { x: y * (w / h), y };
};

/** East, north and up at the camera's nadir point, in Moon-fixed axes (x to 0 E, z to the north pole). */
export function frame(c: Point) {
  const p = c.lat * RAD, l = c.lon * RAD, sp = Math.sin(p), cp = Math.cos(p), sl = Math.sin(l), cl = Math.cos(l);
  return { e: [-sl, cl, 0], n: [-sp * cl, -sp * sl, cp], u: [cp * cl, cp * sl, sp] };
}

const dist = (cam: Cam) => 1 + cam.km / MOON_RADIUS_KM;

/** The surface point seen at (x, y) CSS pixels from the top left of a w x h viewport, or null off the Moon. */
export function unproject(cam: Cam, w: number, h: number, x: number, y: number): Point | null {
  const t = tanHalf(w, h), d = dist(cam);
  let dx = ((2 * x) / w - 1) * t.x, dy = (1 - (2 * y) / h) * t.y, dz = -1;
  const len = Math.hypot(dx, dy, dz);
  dx /= len; dy /= len; dz /= len;
  const b = d * dz, disc = b * b - (d * d - 1);
  if (disc < 0) return null;
  const s = -b - Math.sqrt(disc);
  const X = s * dx, Y = s * dy, Z = d + s * dz;
  const { e, n, u } = frame(cam);
  const v = [0, 1, 2].map((i) => X * e[i] + Y * n[i] + Z * u[i]);
  return { lat: Math.asin(Math.max(-1, Math.min(1, v[2]))) / RAD, lon: Math.atan2(v[1], v[0]) / RAD };
}

/** Where a surface point shows in CSS pixels, or null on the hidden side. */
export function project(cam: Cam, w: number, h: number, p: Point): { x: number; y: number } | null {
  const la = p.lat * RAD, lo = p.lon * RAD;
  const v = [Math.cos(la) * Math.cos(lo), Math.cos(la) * Math.sin(lo), Math.sin(la)];
  const { e, n, u } = frame(cam);
  const dot = (a: number[]) => a[0] * v[0] + a[1] * v[1] + a[2] * v[2];
  const X = dot(e), Y = dot(n), Z = dot(u), d = dist(cam);
  if (Z < 1 / d) return null;
  const t = tanHalf(w, h);
  return { x: (w / 2) * (1 + X / (d - Z) / t.x), y: (h / 2) * (1 - Y / (d - Z) / t.y) };
}

/**
 * The nadir point that shows `p` `liftPx` above the screen centre (on phones, the middle of the globe left above the
 * report sheet): south of p by the central angle that puts p at that view angle. `fovy` in radians.
 */
export function liftedCenter(p: Point, km: number, liftPx: number, clientHeight: number, fovy: number): Point {
  if (!liftPx || !fovy || !clientHeight) return p;
  const R = MOON_RADIUS_KM, D = R + km;
  const alpha = Math.atan((liftPx / (clientHeight / 2)) * Math.tan(fovy / 2));
  const theta = Math.asin(Math.min(1, (D * Math.sin(alpha)) / R)) - alpha;
  return { lat: Math.max(-89.9, p.lat - theta / RAD), lon: p.lon };
}

/** Closest height for a whole-globe texture `texW` pixels wide on this viewport. */
export function minKm(w: number, h: number, texW: number): number {
  const kmPerTexel = (2 * Math.PI * MOON_RADIUS_KM) / texW;
  return Math.max(FLOOR_KM, (Math.max(w, h) * kmPerTexel) / (2 * TAN30 * PX_PER_TEXEL));
}

/** Turns the globe under a drag of (dx, dy) CSS pixels, so the surface under the screen centre follows the finger. */
export function dragged(cam: Cam, dx: number, dy: number, w: number, h: number): Cam {
  const deg = (cam.km * 2 * tanHalf(w, h).y) / h / MOON_RADIUS_KM / RAD;
  const lat = Math.max(-89.9, Math.min(89.9, cam.lat + dy * deg));
  return { ...cam, lat, lon: wrapLon(cam.lon - (dx * deg) / Math.max(0.15, Math.cos(lat * RAD))) };
}

/** Clamped height. */
export const zoomed = (cam: Cam, factor: number, lo: number): Cam => ({ ...cam, km: Math.max(lo, Math.min(MAX_KM, cam.km * factor)) });

/** Between two cameras at t in [0, 1]: the short way round in longitude, height on a log scale. */
export function between(a: Cam, b: Cam, t: number): Cam {
  const s = t * t * (3 - 2 * t);
  const dl = wrapLon(b.lon - a.lon);
  return { lat: a.lat + (b.lat - a.lat) * s, lon: wrapLon(a.lon + dl * s), km: Math.exp(Math.log(a.km) + (Math.log(b.km) - Math.log(a.km)) * s) };
}
