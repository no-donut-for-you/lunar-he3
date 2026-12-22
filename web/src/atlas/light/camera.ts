import { MOON_RADIUS_KM, wrapLon } from '../geo';
import type { Point } from '../types';

/**
 * Camera of the atlas globe, the same for the light globe and Cesium, so the hand-over is seamless: straight down over a
 * surface point, `km` above it, turned by `hdg` degrees (the compass direction that points up on the screen).
 */
export interface Cam extends Point { km: number; hdg: number }

/** The globe's viewport in CSS pixels and its focal length `f`, which decides how large the Moon shows from a height. */
export interface Lens { w: number; h: number; f: number }
export interface XY { x: number; y: number }

const RAD = Math.PI / 180;
/** The Moon never gets smaller than about two thirds of its opening size (Cesium's maximumZoomDistance too). */
export const MAX_KM = 14_000;
/** Closest the light globe goes: the whole-globe images show at most this many CSS pixels per texel. */
const PX_PER_TEXEL = 3;

/** tan of the angular radius of the Moon seen from `km` above the ground. */
export const tanLimb = (km: number) => Math.tan(Math.asin(MOON_RADIUS_KM / (MOON_RADIUS_KM + km)));

/** Screen right, screen up and the way to the camera at the nadir point, in Moon-fixed axes (x to 0 E, z to the north pole). */
export function frame(c: Cam) {
  const p = c.lat * RAD, l = c.lon * RAD, t = c.hdg * RAD;
  const sp = Math.sin(p), cp = Math.cos(p), sl = Math.sin(l), cl = Math.cos(l), st = Math.sin(t), ct = Math.cos(t);
  const e = [-sl, cl, 0], n = [-sp * cl, -sp * sl, cp];
  return { r: e.map((v, i) => v * ct - n[i] * st), u: e.map((v, i) => v * st + n[i] * ct), z: [cp * cl, cp * sl, sp] };
}

const dist = (cam: Cam) => 1 + cam.km / MOON_RADIUS_KM;

/** Unit vector of a surface point in Moon-fixed axes. */
export function unit(p: Point) {
  const la = p.lat * RAD, lo = p.lon * RAD;
  return [Math.cos(la) * Math.cos(lo), Math.cos(la) * Math.sin(lo), Math.sin(la)];
}

/** The surface point seen at (x, y) CSS pixels from the top left of the viewport, or null off the Moon. */
export function unproject(cam: Cam, { w, h, f }: Lens, x: number, y: number): Point | null {
  const d = dist(cam);
  let dx = (x - w / 2) / f, dy = (h / 2 - y) / f, dz = -1;
  const len = Math.hypot(dx, dy, dz);
  dx /= len; dy /= len; dz /= len;
  const b = d * dz, disc = b * b - (d * d - 1);
  if (disc < 0) return null;
  const s = -b - Math.sqrt(disc);
  const X = s * dx, Y = s * dy, Z = d + s * dz;
  const { r, u, z } = frame(cam);
  const v = [0, 1, 2].map((i) => X * r[i] + Y * u[i] + Z * z[i]);
  return { lat: Math.asin(Math.max(-1, Math.min(1, v[2]))) / RAD, lon: Math.atan2(v[1], v[0]) / RAD };
}

/** Where a surface point shows in CSS pixels, or null on the hidden side. */
export function project(cam: Cam, { w, h, f }: Lens, p: Point): XY | null {
  const v = unit(p), { r, u, z } = frame(cam), d = dist(cam);
  const dot = (a: number[]) => a[0] * v[0] + a[1] * v[1] + a[2] * v[2];
  const Z = dot(z);
  if (Z < 1 / d) return null;
  return { x: w / 2 + (f * dot(r)) / (d - Z), y: h / 2 - (f * dot(u)) / (d - Z) };
}

/** Closest height for a whole-globe texture `texW` pixels wide. */
export const minKm = (f: number, texW: number) => (f * 2 * Math.PI * MOON_RADIUS_KM) / texW / PX_PER_TEXEL;

/** Turns the globe under a drag of (dx, dy) CSS pixels, so the surface under the centre follows the finger. */
export function dragged(cam: Cam, dx: number, dy: number, f: number): Cam {
  const deg = cam.km / f / MOON_RADIUS_KM / RAD, t = cam.hdg * RAD;
  const east = dy * Math.sin(t) - dx * Math.cos(t), north = dy * Math.cos(t) + dx * Math.sin(t);
  const lat = Math.max(-89.9, Math.min(89.9, cam.lat + north * deg));
  return { ...cam, lat, lon: wrapLon(cam.lon + (east * deg) / Math.max(0.15, Math.cos(lat * RAD))) };
}

/** Clamped height. */
export const zoomed = (cam: Cam, factor: number, lo: number): Cam => ({ ...cam, km: Math.max(lo, Math.min(MAX_KM, cam.km * factor)) });

/** Between two cameras at t in [0, 1]: the short way round in longitude and heading, height on a log scale. */
export function between(a: Cam, b: Cam, t: number): Cam {
  if (t >= 1) return { ...b };
  const s = t * t * (3 - 2 * t);
  return {
    lat: a.lat + (b.lat - a.lat) * s, lon: wrapLon(a.lon + wrapLon(b.lon - a.lon) * s), hdg: a.hdg + wrapLon(b.hdg - a.hdg) * s,
    km: Math.exp(Math.log(a.km) + (Math.log(b.km) - Math.log(a.km)) * s),
  };
}

export const sameView = (a: Cam, b: Cam) => a.lat === b.lat && a.lon === b.lon && a.km === b.km && a.hdg === b.hdg;
