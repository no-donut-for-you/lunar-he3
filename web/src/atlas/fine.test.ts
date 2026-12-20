import { describe, expect, it } from 'vitest';
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { normalizeManifest } from './grid';
import { fineAt, hasTile, tileRange } from './fine';
import { fineTiles } from './build/fineTiles';

const raw = JSON.parse(readFileSync(join(process.cwd(), 'public/grids/manifest.json'), 'utf8'));
const fine = normalizeManifest(raw).fine!;

describe('near-side fine He-3 product', () => {
  it('reads the tiled product from the manifest: z4 to z6 inside the near-side box, about 400 m', () => {
    expect(fine).toMatchObject({ url: '/tiles/he3_fine/{z}/{x}/{y}.webp', minZoom: 4, maxZoom: 6, meters: 400 });
    expect(fine.rect).toEqual({ west: -90, south: -60, east: 90, north: 60 });
  });
  it('gives map detail only inside the box', () => {
    expect(fineAt(fine, { lat: 8.5, lon: 31.4 })).toBe(400);
    expect(fineAt(fine, { lat: -45, lon: 150 })).toBeNull();
    expect(fineAt(fine, { lat: 65, lon: 0 })).toBeNull();
  });
  it('covers 16 x 12 tiles at z4', () => {
    expect(tileRange(fine.rect, 4)).toMatchObject({ x0: 8, x1: 23, y0: 2, y1: 13, cols: 16 });
  });
  it('knows which tiles exist, matching the pipeline counts', () => {
    const tiles = fineTiles();
    for (const [z, n] of Object.entries(raw.he3_fine.tiles.countByZoom as Record<string, number>)) {
      const { x0, x1, y0, y1 } = tileRange(fine.rect, Number(z));
      let have = 0;
      for (let x = x0; x <= x1; x++) for (let y = y0; y <= y1; y++) if (hasTile(tiles, fine.rect, Number(z), x, y)) have++;
      expect(have).toBe(n);
    }
    expect(hasTile(tiles, fine.rect, 4, 0, 0)).toBe(false);
    expect(hasTile(tiles, fine.rect, 4, 20, 11)).toBe(true);    // all-clear in LHA-1.2 (southern highlands); every z4 tile has data since LHA-1.3
    expect(hasTile(tiles, fine.rect, 4, 8, 2)).toBe(true);
  });
});
