import sharp from 'sharp';
import { existsSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import { posterPoint, type Framing } from './poster';
import { normalizeManifest } from './grid';
import { BASE_BRIGHTNESS, OVERLAY_ALPHA, lowTint, rgbOf } from './layers';

/** The faint wash for He-3 below 1.5 ppb, as Cesium draws it: [r, g, b, alpha, max latitude]. */
function tint(): [number, number, number, number, number] | null {
  try {
    const m = normalizeManifest(JSON.parse(readFileSync(join(process.cwd(), 'public/grids/manifest.json'), 'utf8')));
    const t = lowTint(m.layers.he3 ?? null);
    if (!t) return null;
    const [r, g, b] = rgbOf(t.color);
    return [r, g, b, t.alpha, t.maxLat];
  } catch { return null; }
}

interface Tex { d: Buffer; w: number; h: number; c: number }
const cache = new Map<string, Promise<Tex>>();

const TILE = 256, LEVEL = 2; // level 2 of the geographic tile pyramid: 8 x 4 tiles, 2048 x 1024 px

/** The same tiles Cesium draws, stitched into one equirectangular image (missing tiles stay transparent). */
function tex(layer: string): Promise<Tex> {
  if (!cache.has(layer)) {
    const nx = 2 ** (LEVEL + 1), ny = 2 ** LEVEL;
    const parts = [];
    for (let x = 0; x < nx; x++) for (let y = 0; y < ny; y++) {
      const file = join(process.cwd(), 'public/tiles', layer, String(LEVEL), String(x), `${y}.webp`);
      if (existsSync(file)) parts.push({ input: file, left: x * TILE, top: y * TILE });
    }
    cache.set(layer, sharp({ create: { width: nx * TILE, height: ny * TILE, channels: 4, background: { r: 0, g: 0, b: 0, alpha: 0 } } })
      .composite(parts).raw().toBuffer({ resolveWithObject: true })
      .then(({ data, info }) => ({ d: data, w: info.width, h: info.height, c: info.channels })));
  }
  return cache.get(layer)!;
}

function sample(t: Tex, lat: number, lon: number, out: number[]) {
  const x = ((lon + 180) / 360) * t.w - 0.5, y = Math.min(t.h - 1, Math.max(0, ((90 - lat) / 180) * t.h - 0.5));
  const x0 = Math.floor(x), y0 = Math.floor(y), fx = x - x0, fy = y - y0;
  const xa = ((x0 % t.w) + t.w) % t.w, xb = (xa + 1) % t.w, yb = Math.min(t.h - 1, y0 + 1);
  for (let k = 0; k < t.c; k++) {
    const a = t.d[(y0 * t.w + xa) * t.c + k], b = t.d[(y0 * t.w + xb) * t.c + k];
    const e = t.d[(yb * t.w + xa) * t.c + k], f = t.d[(yb * t.w + xb) * t.c + k];
    out[k] = (a + (b - a) * fx) * (1 - fy) + (e + (f - e) * fx) * fy;
  }
  if (t.c === 3) out[3] = 255;
}

/**
 * The atlas opening view as a square WebP with a transparent background: basemap with the
 * low-band wash and the helium-3 layer over it at the same opacity Cesium uses. 2 x 2 supersampling smooths the limb.
 */
export async function posterWebp(framing: Framing, size: number): Promise<Buffer> {
  const [base, he3] = await Promise.all([tex('basemap'), tex('he3')]);
  const w = tint();
  const px = Buffer.alloc(size * size * 4);
  const b = [0, 0, 0, 0], h = [0, 0, 0, 0];
  for (let j = 0; j < size; j++) {
    for (let i = 0; i < size; i++) {
      let r = 0, g = 0, bl = 0, cov = 0;
      for (let sj = 0; sj < 2; sj++) for (let si = 0; si < 2; si++) {
        const x = ((i + 0.25 + si * 0.5) / size) * 2 - 1, y = 1 - ((j + 0.25 + sj * 0.5) / size) * 2;
        const p = posterPoint(framing, x, y);
        if (!p) continue;
        sample(base, p.lat, p.lon, b); sample(he3, p.lat, p.lon, h);
        for (let k = 0; k < 3; k++) b[k] *= BASE_BRIGHTNESS;
        if (w && Math.abs(p.lat) <= w[4]) for (let k = 0; k < 3; k++) b[k] += (w[k] - b[k]) * w[3];
        const a = OVERLAY_ALPHA * (h[3] / 255);
        r += b[0] * (1 - a) + h[0] * a; g += b[1] * (1 - a) + h[1] * a; bl += b[2] * (1 - a) + h[2] * a; cov++;
      }
      const o = (j * size + i) * 4;
      if (cov) { px[o] = r / cov; px[o + 1] = g / cov; px[o + 2] = bl / cov; px[o + 3] = (cov / 4) * 255; }
    }
  }
  return sharp(px, { raw: { width: size, height: size, channels: 4 } }).webp({ quality: 72, alphaQuality: 80, effort: 6 }).toBuffer();
}
