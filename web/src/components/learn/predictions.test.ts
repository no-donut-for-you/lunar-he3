import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { describe, expect, it } from 'vitest';
import { normalizeManifest, regionStats } from '@/atlas/grid';
import data from '@/data/predictions.json';
import rules from '@/data/scoring-rules.json';
import en from '@/i18n/locales/en.json';
import { DESCRIBED, frozenSets, frozenSha, frozenValues, IM3_TIO2, independentRows, looRows, rmse, verification } from './predictions';

const DIR = join(__dirname, '../../../public/grids');
const raw = JSON.parse(readFileSync(join(DIR, 'manifest.json'), 'utf8'));
// Each frozen set is checked against the grids of the release it was registered with, up to that map's last latitude.
const RELEASES = [{ release: 'lha-1.1', maxLat: 70 }, { release: 'lha-1.3.2', maxLat: 65 }];
const mean = (release: string, maxLat: number) => {
  const dir = join(__dirname, '../../../../data/release', release, 'grids');
  const m = normalizeManifest(JSON.parse(readFileSync(join(dir, 'manifest.json'), 'utf8')));
  return (id: string, at: { lat: number; lon: number }, km: number) => {
    const b = readFileSync(join(dir, m.layers[id].file));
    return regionStats(m.layers[id], new Int16Array(b.buffer.slice(b.byteOffset, b.byteOffset + b.byteLength)), at, km, maxLat)!.mean;
  };
};

describe('prediction scoreboard', () => {
  it('shows the nested leave-one-out test of the published model, reproducing the central fit error', () => {
    expect(looRows()).toHaveLength(9);
    const ev = raw.layers.he3.validationLoo[`${raw.model} / 10 tests`];
    expect(rmse(looRows())).toBeCloseTo(ev.losoRmse, 2);
    // Scored on the published band, as every entry is: the coverage without the measurement's sigma.
    expect(`${looRows().filter((r) => r.inside).length}/9`).toBe(ev.coverageNoSigmaTruth);
  });
  it("counts Chang'e-5 once and does not score it; scores Chang'e-6 with the map's own range", () => {
    const r = independentRows();
    expect(r.map((x) => [x.measured, x.measured2])).toEqual([[3.74, 11.2], [4.45, undefined]]);
    expect(r.map((x) => x.inside)).toEqual([null, true]);
  });
  it('freezes every registered number as the area mean of the grids it names', () => {
    expect(data.registered).toBe('2026-12-20');
    expect(data.model).toBe('LHA-1.1');
    frozenSets.forEach((set, i) => {
      const { release, maxLat } = RELEASES[i];
      const of = mean(release, maxLat);
      for (const p of set.data.predictions) {
        if (p.status !== 'estimate') { expect([p.central, p.low, p.high]).toEqual([null, null, null]); continue; }
        const at = { lat: p.lat!, lon: p.lon! };
        expect(Math.abs(at.lat)).toBeLessThanOrEqual(maxLat);
        for (const [k, id] of [['central', 'he3'], ['low', 'he3_low'], ['high', 'he3_high']] as const) {
          expect(p[k]).toBeCloseTo(of(id, at, p.radiusKm!), 2);
        }
      }
    });
  });
  it('keeps the first set as registered and puts the second beside it', () => {
    // The file served since 2026-12-20: these bytes must never change.
    expect(frozenSha(data)).toBe('301bc4dd6e18ca11729c63ad3aa4619d74bc9cc7e17431e526f21dd355a5571a');
    expect(frozenSets.map((s) => [s.model, s.registered])).toEqual([['LHA-1.1', '2026-12-20'], ['LHA-1.3', '2026-12-22']]);
    expect(frozenValues('im3').map((v) => [v.central, v.low, v.high])).toEqual([[6.71, 1.38, 10.63], [3.39, 0.97, 6.49]]);
    expect(frozenValues('griffin1')).toEqual([]);
    const im3 = data.predictions.find((p) => p.id === 'im3')!;
    expect(verification(im3)).toMatchObject({ kind: 'estimate', frozen: { model: 'LHA-1.1', central: 6.71 }, alsoFrozen: [{ model: 'LHA-1.3', central: 3.39 }] });
    for (const f of Object.keys(rules.amendments[0].before).filter((k) => k.startsWith('rules.'))) expect(rules.rules.map((r) => `rules.${r.id}`)).toContain(f);
  });
  it('says a mission name in English exactly as it was registered', () => {
    const names = en.predict.mission as Record<string, string>;
    expect(Object.keys(names).sort()).toEqual([...DESCRIBED].sort());
    for (const id of DESCRIBED) expect(names[id]).toBe(data.predictions.find((p) => p.id === id)?.mission);
  });
  it("gives the titanium behind the two IM-3 values as each model's own formula reads it", () => {
    const at = { lat: 7.585, lon: -58.725 };
    // LHA-1.2 used the titanium of LHA-1.1 with C0 = 0.8246 + 1.4303 T; LHA-1.3 is C0 = 1.2071 + 0.998 T on the Kaguya maps.
    expect((mean('lha-1.2', 70)('he3', at, 30) - 0.8246) / 1.4303).toBeCloseTo(IM3_TIO2.before, 1);
    expect((mean('lha-1.3.2', 65)('he3', at, 30) - 1.2071) / 0.998).toBeCloseTo(IM3_TIO2.now, 1);
  });
});
