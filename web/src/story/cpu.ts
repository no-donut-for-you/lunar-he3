/** 2D-canvas fallback for browsers without WebGL2: bilinear sampling, anti-aliased limb, same lighting as the shader. */
import { fitCanvas, loadImage, type Globe, type View } from './ortho';
import { fadeOf } from '@/atlas/fade';

interface Tex { d: Uint8ClampedArray; w: number; h: number }
const RAD = Math.PI / 180;
const L = (() => { const v = [-0.55, 0.45, 0.7]; const n = Math.hypot(...v); return v.map((x) => x / n); })();

function bilinear(t: Tex, u: number, v: number, out: number[]) {
  const x = u * t.w - 0.5, y = Math.min(t.h - 1, Math.max(0, v * t.h - 0.5));
  const x0 = Math.floor(x), y0 = Math.floor(y), fx = x - x0, fy = y - y0;
  const xa = ((x0 % t.w) + t.w) % t.w, xb = (xa + 1) % t.w, yb = Math.min(t.h - 1, y0 + 1);
  for (let c = 0; c < 4; c++) {
    const a = t.d[(y0 * t.w + xa) * 4 + c], b = t.d[(y0 * t.w + xb) * 4 + c];
    const e = t.d[(yb * t.w + xa) * 4 + c], f = t.d[(yb * t.w + xb) * 4 + c];
    out[c] = (a + (b - a) * fx) * (1 - fy) + (e + (f - e) * fx) * fy;
  }
}

export function createCpuGlobe(canvas: HTMLCanvasElement): Globe {
  const ctx = canvas.getContext('2d')!;
  const tex: Record<string, Tex> = {};
  const px = [0, 0, 0, 0], po = [0, 0, 0, 0];
  return {
    resize() { fitCanvas(canvas, 1); },
    async load(layer, url) {
      if (tex[layer]) return;
      const img = await loadImage(url);
      const c = document.createElement('canvas');
      c.width = img.naturalWidth; c.height = img.naturalHeight;
      const g = c.getContext('2d', { willReadFrequently: true })!;
      g.drawImage(img, 0, 0);
      tex[layer] = { d: g.getImageData(0, 0, c.width, c.height).data, w: c.width, h: c.height };
    },
    draw(v: View) {
      const base = tex.basemap;
      if (!base) return;
      const over = v.layer !== 'basemap' ? tex[v.layer] : undefined;
      const W = canvas.width, out = ctx.createImageData(W, W), o = out.data;
      const R = (W / 2) * 0.94 * v.zoom, cx = W / 2;
      const sp = Math.sin(v.lat * RAD), cp = Math.cos(v.lat * RAD);
      for (let py = 0; py < W; py++) for (let qx = 0; qx < W; qx++) {
        const x = (qx + 0.5 - cx) / R, y = (cx - py - 0.5) / R, rr = x * x + y * y;
        const edge = Math.min(1, Math.max(0, (1 - Math.sqrt(rr)) * R));
        if (edge <= 0) continue;
        const z = Math.sqrt(Math.max(0, 1 - rr));
        const lat = Math.asin(y * cp + z * sp), lon = v.lon * RAD + Math.atan2(x, z * cp - y * sp);
        const u = (((lon / (2 * Math.PI) + 0.5) % 1) + 1) % 1, w = 0.5 - lat / Math.PI;
        const lam = Math.max(0, x * L[0] + y * L[1] + z * L[2]);
        const shade = (0.55 + 0.5 * lam) * (0.8 + 0.2 * z ** 0.35);
        bilinear(base, u, w, px);
        // Dark grey Moon, as the shader: luminance lifted a little.
        const grey = (18 + 0.299 * px[0] + 0.587 * px[1] + 0.114 * px[2]) * shade; let r = grey, g = grey, b = grey;
        if (over && v.mix > 0) {
          bilinear(over, u, w, po);
          const a = (po[3] / 255) * (v.layer === 'he3' ? fadeOf(po[0], po[1], po[2]) : 1) * v.mix, k = 0.72 + 0.34 * lam;
          r += (po[0] * k - r) * a; g += (po[1] * k - g) * a; b += (po[2] * k - b) * a;
        }
        const i = (py * W + qx) * 4;
        o[i] = r; o[i + 1] = g; o[i + 2] = b; const vr = Math.hypot(qx + 0.5 - cx, py + 0.5 - cx) / cx, sm = Math.min(1, Math.max(0, (vr - 0.78) / 0.21));
        o[i + 3] = edge * (1 - Math.min(1, Math.max(0, (v.zoom - 1) * 4)) * sm * sm * (3 - 2 * sm)) * 255;
      }
      ctx.putImageData(out, 0, 0);
    },
  };
}
