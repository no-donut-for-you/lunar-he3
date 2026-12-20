import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { describe, expect, it } from 'vitest';
import { PRESETS, ROCKS } from './score';

// The method page documents the score in 8 languages; this keeps the pages and the code from drifting apart.
const LANGS = ['en', 'de', 'es', 'fr', 'ja', 'ko', 'pt-br', 'zh-hans'];
const method = (l: string) => readFileSync(join(__dirname, `../../../content/${l}/methodology.md`), 'utf8');
const section9 = (s: string) => s.slice(s.indexOf('### 9.'), s.indexOf('### 10.'));
const num = (n: number) => `${n}`.replace('.', '[.,]');
const pct = (n: number) => new RegExp(`(^|[^\\d.,])${num(n)}\\s?%`);

describe('method page matches score.ts', () => {
  it.each(LANGS)('%s lists the preset weights', (l) => {
    const rows = section9(method(l)).split('\n').filter((r) => /^\|[^|]+\| \d+ \| \d+ \| \d+ \| \d+ \| \d+ \| \d+ \|$/.test(r));
    const cells = rows.map((r) => r.split('|').slice(2, -1).map((c) => Number(c.trim())));
    expect(cells).toEqual(Object.values(PRESETS).map((w) => Object.values(w)));
  });
  it('documents the 3 to 18 ppb grade ramp', () => {
    expect(method('en')).toMatch(/\| Grade \|[^\n]*\| 3 ppb \| 18 ppb \|/);
  });
  it.each(LANGS)('%s documents the rock ramp, the rock gate and the terrain weight', (l) => {
    const s = section9(method(l));
    const terrain = s.split('\n').find((r) => r.startsWith('|') && r.includes('S54')) ?? '';
    expect(terrain).toMatch(pct(ROCKS.good));
    expect(terrain).toMatch(pct(ROCKS.poor));
    expect(terrain.split('|')[5].trim()).toBe(String(PRESETS.balanced.terrain));
    expect(s.split('\n').find((r) => r.startsWith('**') && r.includes('20'))).toMatch(pct(ROCKS.gate));
  });
});
