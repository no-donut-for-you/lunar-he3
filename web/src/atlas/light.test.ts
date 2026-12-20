import { describe, expect, it } from 'vitest';
import { START, START_KM, posterPoint, diameterFraction } from './poster';
import { between, dragged, liftedCenter, minKm, project, unproject, zoomed, MAX_KM } from './light/camera';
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
  it('opens on the poster: the same point under every pixel', () => {
    const W = 412, H = 823, cam = { ...START, km: START_KM.tall };
    const radius = (diameterFraction('tall') * H) / 2;
    for (const [x, y] of [[206, 411.5], [120, 300], [300, 520], [206, 411.5 - radius * 0.97]]) {
      near(unproject(cam, W, H, x, y), posterPoint('tall', (x - W / 2) / radius, -(y - H / 2) / radius));
    }
    expect(unproject(cam, W, H, 2, 2)).toBeNull();
  });
  it('a tap picks the point drawn under it (project and unproject agree)', () => {
    const cam = { lat: -30, lon: 170, km: 3000 };
    const p = { lat: -25.5, lon: 176.25 };
    const at = project(cam, 1280, 720, p)!;
    near(unproject(cam, 1280, 720, at.x, at.y), p, 1e-6);
    expect(project(cam, 1280, 720, { lat: 30, lon: -10 })).toBeNull();
  });
  it('frames a picked place above the phone sheet as Cesium does', () => {
    const c = liftedCenter({ lat: 0, lon: 23 }, 1200, 263, 823, Math.PI / 3);
    expect(c.lon).toBe(23);
    expect(c.lat).toBeLessThan(0);
    // the place really shows 263 px above the centre
    const at = project({ ...c, km: 1200 }, 412, 823, { lat: 0, lon: 23 })!;
    expect(Math.abs(at.y - (823 / 2 - 263))).toBeLessThan(0.5);
    expect(liftedCenter({ lat: 5, lon: 1 }, 1200, 0, 823, Math.PI / 3)).toEqual({ lat: 5, lon: 1 });
  });
  it('drags, zooms within its limits and flies the short way round', () => {
    const c = { lat: 10, lon: 175, km: 4300 };
    expect(dragged(c, 0, 1000, 412, 823).lat).toBeLessThanOrEqual(89.9);
    expect(dragged(c, -50, 0, 412, 823).lon).toBeLessThan(-170);
    expect(zoomed(c, 0.01, 2000).km).toBe(2000);
    expect(zoomed(c, 100, 2000).km).toBe(MAX_KM);
    expect(Math.abs(between(c, { lat: 10, lon: -175, km: 4300 }, 0.5).lon)).toBeCloseTo(180, 6);
    expect(minKm(412, 823, 2048)).toBeLessThan(minKm(412, 823, 1024));
    expect(minKm(412, 823, 1024)).toBeLessThan(START_KM.tall);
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
