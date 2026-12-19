import { marketFor } from '@/data/market';
import { href } from '@/i18n/paths';
import { translator } from '@/i18n/t';
import type { Locale } from '@/i18n/config';
import { dateFormatter } from './format';
import { atom, futureOnly, ics, SITE, withSlugs, type SlugEv } from './subscribe';

/** URLs of the market calendar and feed of a locale (site-relative). */
export const feedUrls = (locale: Locale) => {
  const page = href(locale, 'market');
  return { page, feed: `${page}feed.xml`, calendar: `${page}calendar.ics`, event: (slug: string) => `${page}${slug}.ics` };
};

/** Everything the .ics and Atom endpoints of one locale need, at build time. */
export function marketFeeds(locale: Locale) {
  const t = translator(locale);
  const m = marketFor(locale.code);
  const today = new Date().toISOString().slice(0, 10);
  const items: SlugEv[] = withSlugs(m.timeline);
  const u = feedUrls(locale);
  const abs = (p: string) => new URL(p, SITE).toString();
  const pageUrl = `${abs(u.page)}#timeline`;
  const conf = (level: string) => t(`market.cal.confidence`, { level: t(`market.confidence.${level}`) });
  const calText = { name: t('market.cal.name'), precision: { month: t('market.cal.month'), year: t('market.cal.year') }, confidence: conf, sources: t('market.cal.sources'), page: (url: string) => t('market.cal.page', { url }) };
  const calendar = (list: SlugEv[]) => ics(list, today, m.updated, calText, pageUrl, m.sources);
  return {
    items, future: futureOnly(items, today),
    all: () => calendar(items),
    one: (e: SlugEv) => calendar([e]),
    feed: () => atom(items, today, m.updated,
      { title: t('market.feed.title'), subtitle: t('market.lead'), lang: locale.htmlLang, date: dateFormatter(locale.code), confidence: (l) => t(`market.confidence.${l}`), calendar: t('market.tl.calendar') },
      { self: abs(u.feed), page: pageUrl, ics: (s) => abs(u.event(s)) }, m.sources),
  };
}
