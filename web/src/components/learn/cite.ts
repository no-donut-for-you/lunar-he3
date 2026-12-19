import type { Locale } from '@/i18n/config';
import type { T } from '@/i18n/t';
import { href } from '@/i18n/paths';
import { manifest } from '@/story/legends';

const SITE = 'https://helunar.com';

/** "2026-12-19" in the reader's language, e.g. "19. Dezember 2026". */
export function localDate(iso: string, locale: Locale): string {
  const d = new Date(`${iso}T00:00:00Z`);
  return Number.isNaN(d.getTime()) ? iso : new Intl.DateTimeFormat(locale.code, { dateStyle: 'long', timeZone: 'UTC' }).format(d);
}

export const todayIso = () => new Date().toISOString().slice(0, 10);

/** Citation for a page of the atlas: Helunar (2026). Lunar helium-3 atlas, model LHA-1.1. <url> (accessed <date>). */
export function pageCitation(t: T, locale: Locale, page: string) {
  const m = manifest();
  const accessed = todayIso();
  const year = (m.generated ?? accessed).slice(0, 4);
  const url = new URL(href(locale, page), SITE).toString();
  return { text: t('learn.cite.method', { year, work: t('learn.cite.work'), model: m.model ?? '', url, date: accessed }), accessed };
}
