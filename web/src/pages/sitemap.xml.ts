import type { APIRoute } from 'astro';
import { LOCALES } from '@/i18n/config';
import { href, PAGES } from '@/i18n/paths';
import sites from '@/data/sites.json';

export const GET: APIRoute = ({ site }) => {
  const abs = (p: string) => new URL(p, site).toString();
  const pages = [...PAGES, ...sites.map((x) => `place/${x.id}`)];
  const urls = pages.flatMap((page) => LOCALES.map((l) => {
    const alts = LOCALES.map((a) => `<xhtml:link rel="alternate" hreflang="${a.code}" href="${abs(href(a, page))}"/>`).join('');
    return `<url><loc>${abs(href(l, page))}</loc>${alts}<xhtml:link rel="alternate" hreflang="x-default" href="${abs(href(LOCALES[0], page))}"/></url>`;
  }));
  const body = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">${urls.join('')}</urlset>`;
  return new Response(body, { headers: { 'Content-Type': 'application/xml' } });
};
