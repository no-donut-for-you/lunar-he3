import en from './locales/en.json';
import type { Locale } from './config';
import { deepMerge, type Dict } from './client';

const modules = import.meta.glob<{ default: Dict }>('./locales/*.json', { eager: true });

/** English merged with the locale, limited to the given top-level sections (for client islands). */
export function clientDict(locale: Locale, sections: string[]): Dict {
  const loc = modules[`./locales/${locale.code}.json`]?.default ?? {};
  const merged = deepMerge(en as Dict, loc);
  return Object.fromEntries(sections.map((s) => [s, merged[s]]));
}
