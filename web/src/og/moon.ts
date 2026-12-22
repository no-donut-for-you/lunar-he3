import sharp from 'sharp';
import { join } from 'node:path';
import { fadeOf } from '@/atlas/fade';

/** Build-time Moon for the OG image: orthographic, bilinear, lit from the left, Helio overlay, yellow rim on the sunward limb. */
interface Img { d: Buffer; w: number; h: number; c: number }
const RAD = Math.PI / 180;
const L = (() => { const v = [-0.75, 0.35, 0.56]; const n = Math.hypot(...v); return v.map((x) => x / n); })();
const GOLD = [255, 221, 51]; // --accent

async function read(file: string): Promise<Img> {
  const { data, info } = await sharp(join(process.cwd(), 'public/images', file)).raw().toBuffer({ resolveWithObject: true });
  return { d: data, w: info.width, h: info.height, c: info.channels };
}

function sample(t: Img, u: number, v: number, out: number[]) {
  const x = u * t.w - 0.5, y = Math.min(t.h - 1, Math.max(0, v * t.h - 0.5));
  const x0 = Math.floor(x), y0 = Math.floor(y), fx = x - x0, fy = y - y0;
  const xa = ((x0 % t.w) + t.w) % t.w, xb = (xa + 1) % t.w, yb = Math.min(t.h - 1, y0 + 1);
  for (let k = 0; k < 4; k++) {
    const g = (xx: number, yy: number) => (k < t.c ? t.d[(yy * t.w + xx) * t.c + k] : 255);
    out[k] = (g(xa, y0) * (1 - fx) + g(xb, y0) * fx) * (1 - fy) + (g(xa, yb) * (1 - fx) + g(xb, yb) * fx) * fy;
  }
}

/** RGBA PNG of size W x H with the disc centred at (cx, cy), radius R. */
export async function moonPng(W: number, H: number, cx: number, cy: number, R: number, lat0 = 8, lon0 = 2) {
  const [base, he3] = await Promise.all([read('basemap_2048.webp'), read('he3_2048.webp').catch(() => null)]);
  const out = Buffer.alloc(W * H * 4);
  const sp = Math.sin(lat0 * RAD), cp = Math.cos(lat0 * RAD);
  const a = [0, 0, 0, 0], b = [0, 0, 0, 0];
  for (let py = 0; py < H; py++) for (let px = 0; px < W; px++) {
    const x = (px + 0.5 - cx) / R, y = (cy - py - 0.5) / R, rr = x * x + y * y, r = Math.sqrt(rr);
    const edge = Math.min(1, Math.max(0, (1 - r) * R));
    if (edge <= 0) continue;
    const z = Math.sqrt(Math.max(0, 1 - rr));
    const lat = Math.asin(y * cp + z * sp), lon = lon0 * RAD + Math.atan2(x, z * cp - y * sp);
    const u = (((lon / (2 * Math.PI) + 0.5) % 1) + 1) % 1, v = 0.5 - lat / Math.PI;
    const lam = Math.max(0, x * L[0] + y * L[1] + z * L[2]);
    const shade = 1.7 * (0.1 + 1.0 * lam) * (0.8 + 0.2 * z ** 0.35);
    sample(base, u, v, a);
    let c = [a[0] * shade, a[1] * shade, a[2] * shade];
    if (he3) {
      sample(he3, u, v, b);
      const al = (b[3] / 255) * 0.8 * fadeOf(b[0], b[1], b[2]), k = 0.5 + 0.55 * lam;
      c = c.map((ch, i) => ch + (b[i] * k - ch) * al);
    }
    const side = Math.max(0, (x * L[0] + y * L[1]) / (Math.hypot(L[0], L[1]) * (r || 1)));
    const rim = Math.min(1, Math.max(0, (r - 0.93) / 0.07)) ** 2 * side ** 1.6 * 0.45;
    const i = (py * W + px) * 4;
    for (let k = 0; k < 3; k++) out[i + k] = Math.min(255, c[k] + GOLD[k] * rim);
    out[i + 3] = edge * 255;
  }
  return sharp(out, { raw: { width: W, height: H, channels: 4 } }).png().toBuffer();
}
