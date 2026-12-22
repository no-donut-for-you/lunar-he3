import { describe, expect, it } from 'vitest';
import market from '@/data/market.fr.json';
import { mapStrings } from '@/lib/typo';
import ui from './locales/fr.json';

/** French sets a thin space that never breaks before : ; ? ! » % and after «, and writes ’ (only Chang'e keeps its own mark). */
const WRONG = / [:;?!»%]|« |(?<!Chang)'/;

describe('French', () => {
  it.each([['interface', ui], ['market', market]])('spaces and apostrophes in the %s texts', (_name, texts) => {
    const bad: string[] = [];
    mapStrings(texts as unknown, (s) => { if (WRONG.test(s)) bad.push(s); return s; });
    expect(bad).toEqual([]);
  });
});
