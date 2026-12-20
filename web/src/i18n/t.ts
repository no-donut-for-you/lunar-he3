import en from './locales/en.json';
import type { Locale } from './config';
import { fillModel } from '@/lib/modelNumbers';

type Dict = typeof en;
const modules = import.meta.glob<{ default: Partial<Dict> }>('./locales/*.json', { eager: true });

function dictFor(code: string): Partial<Dict> {
  return modules[`./locales/${code}.json`]?.default ?? {};
}

function lookup(dict: unknown, key: string): string | undefined {
  const v = key.split('.').reduce<unknown>((o, k) => (o && typeof o === 'object' ? (o as Record<string, unknown>)[k] : undefined), dict);
  return typeof v === 'string' ? v : undefined;
}

/** Returns a translator for a locale; falls back to English, then to the key. {{model numbers}} first, then {vars}. */
export function translator(locale: Locale) {
  const dict = dictFor(locale.code);
  return (key: string, vars: Record<string, string | number> = {}) => {
    const raw = fillModel(lookup(dict, key) ?? lookup(en, key) ?? key, locale.code);
    return raw.replace(/\{(\w+)\}/g, (_, name) => String(vars[name] ?? `{${name}}`));
  };
}

export type T = ReturnType<typeof translator>;
