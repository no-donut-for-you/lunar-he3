import { describe, expect, it } from 'vitest';
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { normalizeManifest } from './grid';
import { lowTint } from './layers';
import { fadeOf } from './fade';
import { HE3_MAX_LAT } from './reading';

const manifest = normalizeManifest(JSON.parse(readFileSync(join(process.cwd(), 'public/grids/manifest.json'), 'utf8')));

describe('He-3 low band', () => {
  it('reads the clear band from the manifest (1.5 ppb)', () => {
    expect(manifest.layers.he3.lowBand?.below).toBe(1.5);
  });
  it('washes it with a neutral, slightly darker grey up to where the map ends', () => {
    const t = lowTint(manifest.layers.he3);
    const [r, g, b] = [1, 3, 5].map((i) => parseInt(t!.color.slice(i, i + 2), 16));
    expect(Math.max(r, g, b) - Math.min(r, g, b)).toBeLessThan(8);
    expect(t?.alpha).toBeGreaterThan(0);
    expect(t?.maxLat).toBe(HE3_MAX_LAT);
  });
  it('fades the faint end of the Helio ramp into the grey Moon and keeps the strong end', () => {
    const rgb = (c: string) => [1, 3, 5].map((i) => parseInt(c.slice(i, i + 2), 16)) as [number, number, number];
    const stops = manifest.layers.he3.stops ?? [];
    const at = (v: number) => fadeOf(...rgb(stops.reduce((a, s) => (s.value <= v ? s : a)).color));
    expect(at(0)).toBe(0);
    expect(at(3.6)).toBe(0);
    expect(at(7.2)).toBe(1);
    expect(at(18)).toBe(1);
  });
  it('has no wash for layers without a clear band', () => {
    expect(lowTint(manifest.layers.tio2)).toBeNull();
  });
});
