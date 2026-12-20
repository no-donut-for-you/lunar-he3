import { existsSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import { fineOf, tileRange } from '../fine';
import type { FineTiles } from '../types';

const PUBLIC = join(process.cwd(), 'public');

/**
 * Which he3_fine tiles exist, per zoom, as a base64 bitmap (under 1 kB in all). The pipeline skips tiles that are
 * fully clear (highlands below the 1.5 ppb floor), and the globe must not request them.
 */
export function fineTiles(): FineTiles | undefined {
  let raw;
  try { raw = JSON.parse(readFileSync(join(PUBLIC, 'grids', 'manifest.json'), 'utf8')).he3_fine; } catch { return undefined; }
  const fine = fineOf(raw);
  if (!fine) return undefined;
  const out: FineTiles = {};
  for (let z = fine.minZoom; z <= fine.maxZoom; z++) {
    const { x0, x1, y0, y1, cols } = tileRange(fine.rect, z);
    const bits = new Uint8Array(Math.ceil((cols * (y1 - y0 + 1)) / 8));
    for (let y = y0; y <= y1; y++) for (let x = x0; x <= x1; x++) {
      const i = (y - y0) * cols + (x - x0);
      if (existsSync(join(PUBLIC, fine.url.replace('{z}', String(z)).replace('{x}', String(x)).replace('{y}', String(y))))) bits[i >> 3] |= 1 << (i & 7);
    }
    out[z] = Buffer.from(bits).toString('base64');
  }
  return out;
}
