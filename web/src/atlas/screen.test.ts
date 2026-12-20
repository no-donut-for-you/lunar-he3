import { describe, expect, it } from 'vitest';
import { DEFAULT_CRITERIA, readCriteria, screenCells, writeCriteria } from './screen';
import type { GridLayer, Manifest, Site } from './types';

const W = 1440, H = 720;
const layer = (id: string): GridLayer => ({ id, file: `${id}.i16`, width: W, height: H, scale: 0.01, offset: 0, nodata: -32768, units: '', min: 0, max: 1 });
const ids = ['he3', 'he3_low', 'he3_high', 'rocks', 'workable5', 'workable10', 'slope_median', 'regolith'];
const manifest: Manifest = { version: 'test', layers: Object.fromEntries(ids.map((id) => [id, layer(id)])) };
const cell = (lat: number, lon: number) => Math.floor((90 - lat) * 4) * W + (Math.floor((lon + 180) * 4) % W);

function grids(pass: Array<[number, number]>) {
  const g = Object.fromEntries(ids.map((id) => [id, new Int16Array(W * H)]));
  g.rocks.fill(300); // 3% everywhere: fails a 1% limit
  for (const [lat, lon] of pass) {
    const i = cell(lat, lon);
    g.he3[i] = 1000; g.he3_low[i] = 500; g.he3_high[i] = 1500; g.rocks[i] = 50; g.workable10[i] = 9000; g.workable5[i] = 4000; g.slope_median[i] = 200; g.regolith[i] = 500;
  }
  return g;
}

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
});
