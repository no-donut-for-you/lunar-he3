import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { describe, expect, it } from 'vitest';
import { normalizeManifest, regionStats } from '@/atlas/grid';
import data from '@/data/predictions.json';
import { independentRows, looRows, rmse } from './predictions';

const DIR = join(__dirname, '../../../public/grids');
const raw = JSON.parse(readFileSync(join(DIR, 'manifest.json'), 'utf8'));
const m = normalizeManifest(raw);
const grid = (id: string) => { const b = readFileSync(join(DIR, m.layers[id].file)); return new Int16Array(b.buffer.slice(b.byteOffset, b.byteOffset + b.byteLength)); };

describe('prediction scoreboard', () => {
  it('reproduces the published leave-one-out error from the validation table', () => {
    expect(looRows()).toHaveLength(9);
    expect(rmse(looRows())).toBeCloseTo(raw.layers.he3.fit.A.looRmse, 2);
  });
  it("scores Chang'e-5 twice and Chang'e-6 once, with the map's own range", () => {
    const r = independentRows();
    expect(r.map((x) => x.measured)).toEqual([3.74, 11.2, 4.42]);
    expect(r.map((x) => x.inside)).toEqual([false, true, false]);
  });
  it('freezes every registered number as the area mean of the grids it names', () => {
    expect(data.registered).toBe('2026-12-20');
    expect(data.model).toBe('LHA-1.1');
    for (const p of data.predictions) {
      if (p.status !== 'estimate') { expect([p.central, p.low, p.high]).toEqual([null, null, null]); continue; }
      const at = { lat: p.lat!, lon: p.lon! };
      expect(Math.abs(at.lat)).toBeLessThanOrEqual(70);
      for (const [k, id] of [['central', 'he3'], ['low', 'he3_low'], ['high', 'he3_high']] as const) {
        expect(p[k]).toBeCloseTo(regionStats(m.layers[id], grid(id), at, p.radiusKm!, 70)!.mean, 2);
      }
    }
  });
});
