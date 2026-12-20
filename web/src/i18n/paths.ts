import { LOCALES, type Locale } from './config';

export const PAGES = ['', 'atlas', 'story', 'market', 'market/prices', 'market/supply', 'market/companies', 'learn', 'learn/method', 'learn/predictions', 'learn/glossary', 'learn/faq', 'learn/data', 'learn/about'] as const;
export type Page = (typeof PAGES)[number];

export function href(locale: Locale, page: Page | string = ''): string {
  return `/${locale.path}/${page ? `${page}/` : ''}`;
}

/** Page path without the locale prefix, e.g. "/pt-br/atlas/" -> "atlas". */
export function pageOf(pathname: string): string {
  return pathname.replace(/^\/[^/]+\/?/, '').replace(/\/$/, '');
}

export function alternates(pathname: string, site: URL | undefined) {
  const page = pageOf(pathname);
  return LOCALES.map((l) => ({ hreflang: l.code, url: new URL(href(l, page), site).toString() }));
}
