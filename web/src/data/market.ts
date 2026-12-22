import base from './market.json';

type Market = typeof base;
const overlays = import.meta.glob<{ default: Record<string, Record<string, Record<string, string>>> }>('./market.*.json', { eager: true });

/** English market data with translated text fields from market.<locale>.json, matched by id (or index for price history). */
export function marketFor(code: string): Market {
  const over = overlays[`./market.${code}.json`]?.default;
  if (!over) return base;
  const m: Market = structuredClone(base);
  const apply = <T extends Record<string, unknown>>(items: T[], key: string, idOf: (x: T, i: number) => string) =>
    items.forEach((x, i) => Object.assign(x, over[key]?.[idOf(x, i)] ?? {}));
  for (const k of ['supply', 'demand', 'contracts', 'companies', 'missions'] as const) apply(m[k] as Array<Record<string, unknown>>, k, (x) => String(x.id));
  apply(m.timeline as Array<Record<string, unknown>>, 'timeline', (x, i) => `${x.date}#${i}`);
  apply(m.price.history as Array<Record<string, unknown>>, 'history', (_, i) => String(i));
  // The price chart reads its years from the English label ("pre-2008"), so a translated label can say it in words.
  m.price.history.forEach((x, i) => Object.assign(x, { years: base.price.history[i].period }));
  if (over.price?.current) Object.assign(m.price.current, over.price.current);
  return m;
}

export function sourceIndex(m: Market) {
  const order = new Map(m.sources.map((s, i) => [s.id, i + 1]));
  return (ids: string[] = []) => ids.map((id) => ({ id, n: order.get(id) ?? 0 })).filter((x) => x.n > 0);
}
