import { describe, expect, it } from 'vitest';
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { normalizeManifest } from './grid';
import { lowTint } from './layers';

const manifest = normalizeManifest(JSON.parse(readFileSync(join(process.cwd(), 'public/grids/manifest.json'), 'utf8')));

describe('He-3 low band', () => {
  it('reads the clear band from the manifest (1.5 ppb)', () => {
    expect(manifest.layers.he3.lowBand?.below).toBe(1.5);
  });
  it('washes it with a visible dark red only below 70 degrees', () => {
    const t = lowTint(manifest.layers.he3);
    expect(t?.color).toMatch(/^#[0-9a-f]{6}$/);
    expect(t?.alpha).toBeGreaterThanOrEqual(0.3);
    expect(t?.maxLat).toBe(70);
  });
  it('has no wash for layers without a clear band', () => {
    expect(lowTint(manifest.layers.tio2)).toBeNull();
  });
});
