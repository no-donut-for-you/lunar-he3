import { describe, expect, it } from 'vitest';
import { PRESETS, prospectScore } from './score';

describe('prospect score', () => {
  it('rich flat near-side mare scores high, far side lower', () => {
    const near = prospectScore({ point: { lat: 8, lon: 30 }, ppb: 25, regolithM: 5, slopeDeg: 1 }, PRESETS.balanced);
    const far = prospectScore({ point: { lat: 8, lon: 170 }, ppb: 25, regolithM: 5, slopeDeg: 1 }, PRESETS.balanced);
    expect(near.score!).toBeGreaterThan(80);
    expect(far.score!).toBeLessThan(near.score!);
  });
  it('steep ground is gated out', () => {
    const r = prospectScore({ point: { lat: 0, lon: 0 }, ppb: 25, slopeDeg: 20 }, PRESETS.balanced);
    expect(r.score).toBeNull();
    expect(r.blocked).toBe(true);
  });
  it('missing layers are listed, not silently scored', () => {
    const r = prospectScore({ point: { lat: 0, lon: 0 }, ppb: 10 }, PRESETS.balanced);
    expect(r.missing).toContain('terrain');
    expect(r.score).not.toBeNull();
  });
});
