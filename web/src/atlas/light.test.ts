import { describe, expect, it } from 'vitest';
import { between, dragged, minKm, project, unproject, zoomed, MAX_KM, type Cam } from './light/camera';
import { FAR, lensFor, START } from './opening';
import { BLOCK, BLOCK_LAYERS, blocksFor, placeBlock } from './blocks';
import { regionStats } from './grid';
import { readPlace } from './reading';
import type { GridLayer, Point } from './types';

const near = (a: Point | null, b: Point | null, eps = 1e-6) => {
  expect(a && b).toBeTruthy();
  expect(Math.abs(a!.lat - b!.lat)).toBeLessThan(eps);
  expect(Math.abs(((a!.lon - b!.lon + 540) % 360) - 180)).toBeLessThan(eps);
};

describe('light globe camera', () => {
  const lens = lensFor(1280, 720, 330);
  it('opens on the still image: the Moon as large as the stylesheet draws it, places where the picture has them', () => {
    for (const r of [180, 330]) {
      const l = lensFor(r * 2 + 40, r * 2 + 40, r), c = l.w / 2;
      expect(unproject(START, l, c, c - r * 0.995)).not.toBeNull();
      expect(unproject(START, l, c, c - r * 1.005)).toBeNull();
      near(unproject(START, l, c, c), START);
      // the Sea of Tranquility: right of the centre and a little below, as in assets/scenes/globo-he3.webp
      const at = project(START, l, { lat: 8.5, lon: 31.4 })!;
      expect((at.x - c) / r).toBeCloseTo(0.24, 1);
      expect((at.y - c) / r).toBeCloseTo(0.04, 1);
    }
  });
  it('a tap picks the point drawn under it (project and unproject agree)', () => {
    for (const hdg of [0, -9.5, 140]) {
      const cam: Cam = { lat: -30, lon: 170, km: 3000, hdg };
      const p = { lat: -25.5, lon: 176.25 }, at = project(cam, lens, p)!;
      near(unproject(cam, lens, at.x, at.y), p);
      expect(project(cam, lens, { lat: 30, lon: -10 })).toBeNull();
    }
    expect(unproject(START, lens, 2, 2)).toBeNull();
    expect(project(FAR, lens, { lat: 8.5, lon: 31.4 })).toBeNull();
  });
  it('drags with the finger whatever is up, zooms within its limits and flies the short way round', () => {
    const c: Cam = { lat: 10, lon: 175, km: 4300, hdg: 0 };
    expect(dragged(c, 0, 9000, lens.f).lat).toBeLessThanOrEqual(89.9);
    expect(dragged(c, -120, 0, lens.f).lon).toBeLessThan(-170);
    const turned: Cam = { lat: 5, lon: 20, km: 300, hdg: 35 }, p = { lat: 5, lon: 20 };
    const at = project(dragged(turned, 12, -7, lens.f), lens, p)!;
    expect(at.x - lens.w / 2).toBeCloseTo(12, 0);
    expect(at.y - lens.h / 2).toBeCloseTo(-7, 0);
    expect(zoomed(c, 0.01, 2000).km).toBe(2000);
    expect(zoomed(c, 100, 2000).km).toBe(MAX_KM);
    expect(Math.abs(between(c, { lat: 10, lon: -175, km: 4300, hdg: 0 }, 0.5).lon)).toBeCloseTo(180, 6);
    expect(minKm(lens.f, 2048)).toBeLessThan(minKm(lens.f, 1024));
    expect(minKm(lens.f, 1024)).toBeLessThan(START.km);
  });
});

describe('first-pick blocks', () => {
  const layer = { id: 'he3', width: 1440, height: 720, scale: 0.01, offset: 0, nodata: -32768 } as GridLayer;
  const full = new Int16Array(1440 * 720).map((_, i) => ((i * 7919) % 2000) - (i % 97 === 0 ? 34768 : 0));
  /** The grid as the browser has it after the blocks for one circle came in. */
  const fromBlocks = (p: Point, r: number) => {
    const g = new Int16Array(full.length).fill(layer.nodata);
    for (const k of blocksFor(layer, p, r)) {
      const [by, bx] = k.split('_').map(Number), w = Math.min(BLOCK, 1440 - bx * BLOCK), h = Math.min(BLOCK, 720 - by * BLOCK);
      const b = new Int16Array(w * h);
      for (let row = 0; row < h; row++) b.set(full.subarray((by * BLOCK + row) * 1440 + bx * BLOCK, (by * BLOCK + row) * 1440 + bx * BLOCK + w), row * w);
      placeBlock(layer, g, by, bx, b);
    }
    return g;
  };
  it('a pick reads the same numbers from its blocks as from the whole grid', () => {
    const cases: Array<[Point, number]> = [[{ lat: 0.67, lon: 23.47 }, 50], [{ lat: 44.9, lon: 179.9 }, 300], [{ lat: -89.5, lon: 10 }, 120], [{ lat: 22.5, lon: -180 }, 5], [{ lat: -44.8, lon: 175.9 }, 60]];
    for (const [p, r] of cases) {
      const g = fromBlocks(p, r);
      expect(regionStats(layer, g, p, r)).toEqual(regionStats(layer, full, p, r));
      const m = { version: 'x', layers: { he3: layer } };
      expect(readPlace(m, { he3: g }, p, r)).toEqual(readPlace(m, { he3: full }, p, r));
    }
  });
  it('asks for a few blocks, not the whole grid', () => {
    expect(blocksFor(layer, { lat: 11.25, lon: 33.75 }, 50)).toHaveLength(1);
    expect(blocksFor(layer, { lat: 0, lon: 0 }, 50).length).toBeLessThanOrEqual(4);
    expect(BLOCK_LAYERS).toContain('he3');
  });
});

describe('light globe flick', () => {
  it('caps a fast flick and ignores a slow release', async () => {
    const { flick, MAX_SPEED, DECAY_MS } = await import('./light/gestures');
    const fast = flick({ x: 0, y: 0, t: 0 }, { x: 900, y: 0, t: 30 })!;
    expect(Math.hypot(fast.vx, fast.vy)).toBeCloseTo(MAX_SPEED, 6);
    expect(MAX_SPEED * DECAY_MS).toBeLessThanOrEqual(400);
    expect(flick({ x: 0, y: 0, t: 0 }, { x: 2, y: 0, t: 100 })).toBeNull();
    expect(flick({ x: 0, y: 0, t: 5 }, { x: 50, y: 0, t: 5 })).toBeNull();
  });
});

describe('data URLs', () => {
  it('carry the data version once the page set it', async () => {
    const { dataUrl, setDataVersion } = await import('./dataUrl');
    setDataVersion(undefined);
    expect(dataUrl('/grids/he3.i16')).toBe('/grids/he3.i16');
    setDataVersion('abc123');
    expect(dataUrl('/grids/he3.i16')).toBe('/grids/he3.i16?v=abc123');
    setDataVersion(undefined);
  });
});
