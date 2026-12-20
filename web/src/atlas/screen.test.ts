import { describe, expect, it } from 'vitest';
import { BLOCK_CELLS, DEFAULT_CRITERIA, readCriteria, screenCells, screenCsv, writeCriteria } from './screen';
import type { GridLayer, Manifest, Site } from './types';

const W = 1440, H = 720;
const layer = (id: string): GridLayer => ({ id, file: `${id}.i16`, width: W, height: H, scale: 0.01, offset: 0, nodata: -32768, units: '', min: 0, max: 1 });
const ids = ['he3', 'he3_low', 'he3_high', 'rocks', 'workable5', 'workable10', 'slope_median', 'regolith', 'regolith_nearest', 'tio2', 'temp_min'];
const manifest: Manifest = { version: 'test', layers: Object.fromEntries(ids.map((id) => [id, layer(id)])) };
const cell = (lat: number, lon: number) => Math.floor((90 - lat) * 4) * W + (Math.floor((lon + 180) * 4) % W);

/** Passing cells, each optionally with its own [central, low, high] in ppb. */
function grids(pass: Array<[number, number, number?, number?, number?]>) {
  const g = Object.fromEntries(ids.map((id) => [id, new Int16Array(W * H)]));
  g.rocks.fill(300); // 3% everywhere: fails a 1% limit
  for (const [lat, lon, c = 10, lo = 5, hi = 15] of pass) {
    const i = cell(lat, lon);
    g.he3[i] = c * 100; g.he3_low[i] = lo * 100; g.he3_high[i] = hi * 100; g.rocks[i] = 50; g.workable10[i] = 9000; g.workable5[i] = 4000;
    g.slope_median[i] = 200; g.regolith[i] = 500; g.regolith_nearest[i] = 5000; g.tio2[i] = 700; g.temp_min[i] = 9500;
  }
  return g;
}
/** n x n passing cells starting at the corner of block (br, bc) of the 50 km block grid, all with the same values. */
const square = (br: number, bc: number, n: number, v: [number, number, number]) =>
  Array.from({ length: n * n }, (_, k) => {
    const row = br * BLOCK_CELLS + Math.floor(k / n), col = bc * BLOCK_CELLS + (k % n);
    return [90 - (row + 0.5) / 4, -180 + (col + 0.5) / 4, ...v] as [number, number, number, number, number];
  });

describe('screen sites', () => {
  it('round-trips the criteria through the link', () => {
    const q = new URLSearchParams();
    writeCriteria(q, { slope: 5, rocks: 2, he3: 6.5, near: false });
    expect(readCriteria(new URLSearchParams(q.toString()))).toEqual({ slope: 5, rocks: 2, he3: 6.5, near: false });
    expect(readCriteria(new URLSearchParams('screen=7,9,99'))).toEqual({ ...DEFAULT_CRITERIA, rocks: DEFAULT_CRITERIA.rocks });
    expect(readCriteria(new URLSearchParams(''))).toBeNull();
  });
  it('groups passing cells into a named place or a patch, and drops tiny patches from the list', () => {
    const site: Site = { id: 'a', kind: 'mare', lat: 10, lon: 20, radiusKm: 40 };
    const patch: Array<[number, number]> = [[10.1, 20.1], [10.1, 20.35], [10.35, 20.1]];
    const lone: Array<[number, number]> = [[-30.1, -40.1]];
    const r = screenCells(manifest, grids([...patch, ...lone, [0.1, 150.1]]), DEFAULT_CRITERIA, [site])!;
    expect(r.cells).toBe(4); // the far-side cell is left out (near side only)
    expect(r.groups).toHaveLength(1);
    expect(r.groups[0].site?.id).toBe('a');
    expect(r.groups[0].he3).toBeCloseTo(10);
    expect(r.groups[0].flat).toBeCloseTo(90);
  });
  it('uses the 5 degree share when asked', () => {
    const r = screenCells(manifest, grids([[10.1, 20.1]]), { ...DEFAULT_CRITERIA, slope: 5 }, [])!;
    expect(r.cells).toBe(0); // only 40% of the cell is at most 5 degrees
  });
  it('ranks by the low end and puts overlapping ranges in one level', () => {
    // Block-aligned squares far apart: A has the higher central, B the higher low end, C does not overlap B.
    const a = square(50, 100, 3, [14, 6, 20]), b = square(45, 105, 3, [12, 9, 16]), cc = square(40, 110, 3, [6, 4, 8]);
    const r = screenCells(manifest, grids([...a, ...b, ...cc]), { ...DEFAULT_CRITERIA, he3: 5 }, [])!;
    expect(r.groups.map((g) => g.he3)).toEqual([expect.closeTo(12), expect.closeTo(14), expect.closeTo(6)]);
    expect(r.groups.map((g) => g.tier)).toEqual([1, 1, 2]);
    expect(r.groups[0].tio2).toBeCloseTo(7);
    expect(r.groups[0].tempMin).toBeCloseTo(95);
  });
  it('splits one large patch into blocks of about 50 km', () => {
    // A 14 x 14 patch aligned to the block grid falls into exactly four blocks of 7 x 7 cells.
    const r = screenCells(manifest, grids(square(46, 106, 14, [10, 5, 15])), DEFAULT_CRITERIA, [])!;
    expect(r.cells).toBe(196);
    expect(r.groups).toHaveLength(4);
    expect(r.groups.every((g) => g.cells === BLOCK_CELLS * BLOCK_CELLS)).toBe(true);
  });
  it('leaves regolith out far from a measured crater and writes a CSV pandas reads', () => {
    const g = grids(square(50, 100, 2, [10, 5, 15]));
    for (let i = 0; i < g.regolith_nearest.length; i++) if (g.regolith_nearest[i]) g.regolith_nearest[i] = 30000; // 300 km
    const r = screenCells(manifest, g, DEFAULT_CRITERIA, [])!;
    expect(r.groups[0].regolith).toBeNull();
    expect(r.groups[0].regolithFar).toBe(true);
    const csv = screenCsv(r, DEFAULT_CRITERIA, () => 'x', 'LHA-test');
    const [head, row] = csv.split('\n');
    expect(head.startsWith('rank,tier,')).toBe(true);
    expect(csv).not.toMatch(/^#/m);
    expect(row).toContain('Licence: CC BY 4.0');
  });
});
