import sharp from 'sharp';
import { existsSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import { normalizeManifest } from '../grid';
import { fadeOf } from '../fade';
import { WARM, lookOf, lowTint, rgbOf, toned } from '../layers';

/** Build-time reads of the map tiles (Node only), so the still images match what Cesium draws. */
const TILE = 256;
interface Tile { d: Buffer; c: number }
const tiles = new Map<string, Promise<Tile | null>>();

function tileAt(layer: string, z: number, x: number, y: number): Promise<Tile | null> {
  const key = `${layer}/${z}/${x}/${y}`;
  if (!tiles.has(key)) {
    const file = join(process.cwd(), 'public/tiles', layer, String(z), String(x), `${y}.webp`);
    tiles.set(key, existsSync(file)
      ? sharp(file).ensureAlpha().raw().toBuffer({ resolveWithObject: true }).then(({ data, info }) => ({ d: data, c: info.channels }))
      : Promise.resolve(null));
  }
  return tiles.get(key)!;
}

/** One layer at one level of the geographic pyramid (2^(z+1) x 2^z tiles): load the tiles a set of points needs, then sample bilinearly. */
export class Pyramid {
  private got = new Map<string, Tile | null>();
  readonly w: number; readonly h: number;
  constructor(private layer: string, private z: number) { this.w = TILE * 2 ** (z + 1); this.h = TILE * 2 ** z; }
  private px(lat: number, lon: number) { return { x: ((lon + 180) / 360) * this.w - 0.5, y: Math.min(this.h - 1, Math.max(0, ((90 - lat) / 180) * this.h - 0.5)) }; }
  async need(points: Array<{ lat: number; lon: number }>) {
    const keys = new Set<string>();
    for (const p of points) {
      const { x, y } = this.px(p.lat, p.lon);
      for (const xx of [Math.floor(x), Math.floor(x) + 1]) for (const yy of [Math.floor(y), Math.min(this.h - 1, Math.floor(y) + 1)]) {
        keys.add(`${Math.floor((((xx % this.w) + this.w) % this.w) / TILE)}/${Math.floor(yy / TILE)}`);
      }
    }
    await Promise.all([...keys].filter((k) => !this.got.has(k)).map(async (k) => {
      const [tx, ty] = k.split('/').map(Number);
      this.got.set(k, await tileAt(this.layer, this.z, tx, ty));
    }));
  }
  private at(x: number, y: number, k: number): number {
    const t = this.got.get(`${Math.floor(x / TILE)}/${Math.floor(y / TILE)}`);
    return t ? t.d[((y % TILE) * TILE + (x % TILE)) * t.c + k] : 0;
  }
  sample(lat: number, lon: number, out: number[]) {
    const { x, y } = this.px(lat, lon);
    const x0 = Math.floor(x), y0 = Math.floor(y), fx = x - x0, fy = y - y0;
    const xa = ((x0 % this.w) + this.w) % this.w, xb = (xa + 1) % this.w, yb = Math.min(this.h - 1, y0 + 1);
    for (let k = 0; k < 4; k++) {
      const a = this.at(xa, y0, k), b = this.at(xb, y0, k), e = this.at(xa, yb, k), f = this.at(xb, yb, k);
      out[k] = (a + (b - a) * fx) * (1 - fy) + (e + (f - e) * fx) * fy;
    }
  }
}

/** The neutral wash for He-3 below 1.5 ppb, as Cesium draws it: [r, g, b, alpha, max latitude]. */
function tint(): [number, number, number, number, number] | null {
  try {
    const m = normalizeManifest(JSON.parse(readFileSync(join(process.cwd(), 'public/grids/manifest.json'), 'utf8')));
    const t = lowTint(m.layers.he3 ?? null);
    if (!t) return null;
    const [r, g, b] = rgbOf(t.color);
    return [r, g, b, t.alpha, t.maxLat];
  } catch { return null; }
}
let wash: ReturnType<typeof tint> | undefined;
const warm = rgbOf(WARM.color);
const look = lookOf('he3');
/** Cesium's luminance weights for an imagery layer's saturation. */
const LUMA = [0.2125, 0.7154, 0.0721];

/** Photo mosaic, low-band wash and helium-3 at one surface point, as the globe blends them but without its side light, into out[0..2]. */
export function blend(base: Pyramid, he3: Pyramid, lat: number, lon: number, out: number[], b = [0, 0, 0, 0], h = [0, 0, 0, 0]) {
  wash ??= tint();
  base.sample(lat, lon, b); he3.sample(lat, lon, h);
  for (let k = 0; k < 3; k++) b[k] = toned(b[k]) * (1 - WARM.alpha) + warm[k] * WARM.alpha;
  if (wash && Math.abs(lat) <= wash[4]) for (let k = 0; k < 3; k++) b[k] += (wash[k] - b[k]) * wash[3];
  const a = look.alpha * (h[3] / 255) * fadeOf(h[0], h[1], h[2]);
  const grey = LUMA[0] * h[0] + LUMA[1] * h[1] + LUMA[2] * h[2];
  for (let k = 0; k < 3; k++) out[k] = Math.min(255, Math.max(0, b[k] * (1 - a) + (grey + (h[k] - grey) * look.saturation) * a));
}
