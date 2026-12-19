import { describe, expect, it } from 'vitest';
import { mine, MINING_DEFAULTS, releaseAt } from './mining';

describe('mining calculator', () => {
  it('reproduces the Wisconsin Mark II reference plant', () => {
    const r = mine({ ...MINING_DEFAULTS, ppb: 10, ratePerHour: 1258, hoursPerYear: 3942 });
    expect(r.he3Kg).toBeCloseTo(34.1, 0);
    expect(r.heatMWh / 1000).toBeCloseTo(48.6, 0);
    expect(r.areaKm2).toBeCloseTo(1.0, 1);
  });
  it('by-products scale with He-3 at 20 ppb (about 201 t/yr of hydrogen for one unit)', () => {
    const r = mine({ ...MINING_DEFAULTS, ppb: 20, ratePerHour: 1258, hoursPerYear: 3942 });
    expect(r.byproductsKg.H2 / 1000).toBeGreaterThan(380);
    expect(r.he3Kg).toBeCloseTo(68.3, 0);
  });
  it('release curve hits the published points', () => {
    expect(releaseAt(500)).toBe(0.5);
    expect(releaseAt(700)).toBe(0.85);
    expect(releaseAt(750)).toBeCloseTo(0.9);
  });
});
