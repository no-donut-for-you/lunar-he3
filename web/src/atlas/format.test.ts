import { describe, expect, it } from 'vitest';
import { makeT } from '@/i18n/client';
import { LOCALES } from '@/i18n/config';
import { makeFormat } from './format';

const f = makeFormat('en');
const join = (a: string, b: string) => `${a} to ${b}`;

describe('format', () => {
  it('never mixes compact letters with units', () => {
    expect(f.mass(680_000_000)).toBe('680,000 t');
    expect(f.mass(4.2e9)).toBe('4.2 million t');
    expect(f.mass(0.5)).toBe('500 g');
    expect(f.energy(3900)).toBe('3.9 GWh');
    expect(f.energy(0.4)).toBe('400 kWh');
  });
  it('says the currency once in a range', () => {
    expect(f.usdRange(6.5e12, 7.8e12, join)).toBe('6.5 trillion to 7.8 trillion USD');
    expect(f.usdRange(2000, 3000, join)).toBe('$2,000 to $3,000');
  });
  it("writes a place with the page's decimal mark and directions", async () => {
    const said: Record<string, string> = {
      en: '7.59° N, 58.73° W', 'pt-BR': '7,59° N, 58,73° O', es: '7,59° N, 58,73° O', fr: '7,59° N, 58,73° O', de: '7,59° N, 58,73° W',
      ja: '北緯7.59°、西経58.73°', ko: '북위 7.59°, 서경 58.73°', 'zh-Hans': '北纬7.59°，西经58.73°',
    };
    for (const { code } of LOCALES) {
      const t = makeT((await import(`../i18n/locales/${code}.json`)).default);
      expect(makeFormat(code).coord(t, { lat: 7.585, lon: -58.725 })).toBe(said[code]);
    }
    expect(f.coord(makeT((await import('../i18n/locales/pt-BR.json')).default), { lat: -41.6, lon: 153.9 }, 1)).toBe('41.6° S, 153.9° L');
  });
});
