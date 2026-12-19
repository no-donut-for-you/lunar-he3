import { describe, expect, it } from 'vitest';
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
});
