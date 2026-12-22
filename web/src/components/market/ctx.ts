import type { Locale } from '@/i18n/config';
import { translator } from '@/i18n/t';
import { href } from '@/i18n/paths';
import { marketFor, sourceIndex } from '@/data/market';
import { dateFormatter } from './format';
import { feedUrls } from './feeds';
import { spanOf } from './chartGeom';
import { numberFormat } from '@/lib/num';

export const SUBPAGES = ['prices', 'supply', 'companies'] as const;
export type Sub = (typeof SUBPAGES)[number];

/** Everything a market page formats with, built once per locale: market data, citation numbers, money, dates. */
export function marketCtx(locale: Locale) {
  const t = translator(locale);
  const m = marketFor(locale.code);
  const money = numberFormat(locale.code, { style: 'currency', currency: 'USD', maximumFractionDigits: 0 });
  const num = numberFormat(locale.code);
  const fmt = (n: number) => money.format(n);
  const first = m.price.history[0];
  // Conservative ratio: today's low against the oldest high, rounded down to the tens.
  const times = first ? Math.floor(m.price.current.low / first.high / 10) * 10 : 0;
  return {
    t, m, fmt, code: locale.code, cite: sourceIndex(m), num: (n: number) => num.format(n), date: dateFormatter(locale.code), month: dateFormatter(locale.code, 'month'),
    range: (a: string, b: string) => t('inspect.range', { low: a, high: b }),
    today: new Date().toISOString().slice(0, 10), urls: feedUrls(locale),
    priceGrowth: { times, year: first ? spanOf(first)[1] : 0 },
    sub: (s: Sub) => href(locale, `market/${s}`),
  };
}
export type MarketCtx = ReturnType<typeof marketCtx>;

/** Source ids cited by a list of items, in first-cited order, without repeats. */
export const citedIds = (...groups: Array<Array<{ sources?: string[] } | undefined>>) =>
  [...new Set(groups.flat().flatMap((x) => x?.sources ?? []))];

/** Title, one line and link text of a market subpage, for the link columns and the "Next" bands. */
export const linkText = (c: MarketCtx, s: Sub) => ({
  title: c.t(`market.sub.${s}.title`, { n: c.m.companies.length }),
  body: c.t(`market.sub.${s}.body`, { n: c.priceGrowth.times, year: c.priceGrowth.year }),
  cta: c.t(`market.sub.${s}.cta`),
});
