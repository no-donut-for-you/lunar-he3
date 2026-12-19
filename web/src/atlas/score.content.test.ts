import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { describe, expect, it } from 'vitest';
import { PRESETS } from './score';

// The method page documents the score; this keeps the page and the code from drifting apart.
const method = readFileSync(join(__dirname, '../../../content/en/methodology.md'), 'utf8');

describe('method page matches score.ts', () => {
  it('lists the balanced weights in the presets table', () => {
    const row = method.split('\n').find((l) => l.startsWith('| Balanced'));
    const cells = row?.split('|').slice(2, -1).map((c) => Number(c.trim()));
    expect(cells).toEqual(Object.values(PRESETS.balanced));
  });
  it('documents the 3 to 18 ppb grade ramp', () => {
    expect(method).toMatch(/\| Grade \|[^\n]*\| 3 ppb \| 18 ppb \|/);
  });
});
