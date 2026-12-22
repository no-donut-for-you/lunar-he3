import sharp from 'sharp';
import { MOON_RADIUS_KM } from '../geo';
import type { Site } from '../types';
import { Pyramid, blend } from './tiles';
import { halfKm } from '@/components/place/placeMap';

const RAD = Math.PI / 180;
const MAX_LEVEL = { basemap: 6, he3: 3 };

/** Orthographic view centred on the place: surface point under (x, y) in [-1, 1], y up. */
function pointAt(s: Site, half: number, x: number, y: number) {
  const px = (x * half) / MOON_RADIUS_KM, py = (y * half) / MOON_RADIUS_KM;
  const rho = Math.hypot(px, py), c = Math.asin(Math.min(1, rho));
  const p0 = s.lat * RAD, l0 = s.lon * RAD;
  if (rho === 0) return { lat: s.lat, lon: s.lon };
  const lat = Math.asin(Math.cos(c) * Math.sin(p0) + (py * Math.sin(c) * Math.cos(p0)) / rho);
  const lon = l0 + Math.atan2(px * Math.sin(c), rho * Math.cos(c) * Math.cos(p0) - py * Math.sin(c) * Math.sin(p0));
  return { lat: lat / RAD, lon: ((((lon / RAD) + 180) % 360) + 360) % 360 - 180 };
}

/** Tile level whose pixels are about as fine as the picture's. */
const levelFor = (kmPerPx: number, max: number) => Math.max(0, Math.min(max, Math.ceil(Math.log2((2 * Math.PI * MOON_RADIUS_KM) / 512 / kmPerPx))));

/** Weight allowed for a picture. The rough ground at the poles goes over it at quality 60; at 30 it looks the same, a quarter lighter. */
const BYTES_PER_PX = 0.2;

/** The map cropped to a place (square WebP), the same blend as the globe. */
export async function placeWebp(s: Site, size: number): Promise<Buffer> {
  const half = halfKm(s), kmPx = (2 * half) / size;
  const base = new Pyramid('basemap', levelFor(kmPx, MAX_LEVEL.basemap)), he3 = new Pyramid('he3', levelFor(kmPx, MAX_LEVEL.he3));
  const pts = [];
  for (let j = 0; j < size; j += 4) for (let i = 0; i < size; i += 4) pts.push(pointAt(s, half, (i / size) * 2 - 1, 1 - (j / size) * 2));
  pts.push(pointAt(s, half, 1, -1), pointAt(s, half, 1, 1), pointAt(s, half, -1, -1));
  await Promise.all([base.need(pts), he3.need(pts)]);
  const px = Buffer.alloc(size * size * 3);
  const c = [0, 0, 0];
  for (let j = 0; j < size; j++) for (let i = 0; i < size; i++) {
    const p = pointAt(s, half, ((i + 0.5) / size) * 2 - 1, 1 - ((j + 0.5) / size) * 2);
    blend(base, he3, p.lat, p.lon, c);
    const o = (j * size + i) * 3;
    px[o] = c[0]; px[o + 1] = c[1]; px[o + 2] = c[2];
  }
  const picture = sharp(px, { raw: { width: size, height: size, channels: 3 } }), webp = (quality: number) => picture.clone().webp({ quality, effort: 6 }).toBuffer();
  const out = await webp(60);
  return out.length > size * size * BYTES_PER_PX ? webp(30) : out;
}
