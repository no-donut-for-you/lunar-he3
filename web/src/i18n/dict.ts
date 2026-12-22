import en from './locales/en.json';
import type { Locale } from './config';
import { deepMerge, type Dict } from './client';
import { fillDeep } from '@/lib/modelNumbers';
import { mapStrings, typo } from '@/lib/typo';

const modules = import.meta.glob<{ default: Dict }>('./locales/*.json', { eager: true });

/** English merged with the locale, limited to the given top-level sections (for client islands), model numbers filled in and safe line breaks (lib/typo). */
export function clientDict(locale: Locale, sections: string[]): Dict {
  const loc = modules[`./locales/${locale.code}.json`]?.default ?? {};
  const merged = deepMerge(en as Dict, loc);
  return mapStrings(fillDeep(Object.fromEntries(sections.map((s) => [s, merged[s]])), locale.code), typo);
}
