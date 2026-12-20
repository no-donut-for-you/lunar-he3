import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { describe, expect, it } from 'vitest';
import { normalizeManifest, regionStats } from '@/atlas/grid';
import data from '@/data/predictions.json';
import { independentRows, looRows, rmse } from './predictions';

const DIR = join(__dirname, '../../../public/grids');
const raw = JSON.parse(readFileSync(join(DIR, 'manifest.json'), 'utf8'));
// The scoreboard is frozen with the model it was registered with: its numbers are checked against that release's grids.
const FROZEN = join(__dirname, '../../../../data/release/lha-1.1/grids');
const m = normalizeManifest(JSON.parse(readFileSync(join(FROZEN, 'manifest.json'), 'utf8')));
const grid = (id: string) => { const b = readFileSync(join(FROZEN, m.layers[id].file)); return new Int16Array(b.buffer.slice(b.byteOffset, b.byteOffset + b.byteLength)); };

describe('prediction scoreboard', () => {
  it('shows the nested leave-one-out test of the published model, reproducing the central fit error', () => {
    expect(looRows()).toHaveLength(9);
    expect(rmse(looRows())).toBeCloseTo(raw.layers.he3.fit.B.looRmse, 2);
    const ev = raw.layers.he3.validationLoo[`${raw.model} / 12 tests`];
    expect(`${looRows().filter((r) => r.inside).length}/9`).toBe(ev.coverageCalibrationLoo);
  });
  it("counts Chang'e-5 once and does not score it; scores Chang'e-6 with the map's own range", () => {
    const r = independentRows();
    expect(r.map((x) => [x.measured, x.measured2])).toEqual([[3.74, 11.2], [4.42, undefined]]);
    expect(r.map((x) => x.inside)).toEqual([null, false]);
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
