import { describe, expect, it } from 'vitest';
import { numberFormat } from './num';

describe('numberFormat', () => {
  it('groups German and Spanish numbers from five digits', () => {
    for (const code of ['de', 'es']) expect([2400, 10000].map((n) => numberFormat(code).format(n)), code).toEqual(['2400', '10.000']);
  });
  it('groups the other languages from four digits', () => {
    expect(['en', 'pt-BR', 'ja'].map((c) => numberFormat(c).format(2400))).toEqual(['2,400', '2.400', '2,400']);
  });
});
