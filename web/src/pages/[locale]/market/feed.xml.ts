import type { APIRoute } from 'astro';
import { LOCALES, localeByPath } from '@/i18n/config';
import { marketFeeds } from '@/components/market/feeds';

/** Atom feed of the market timeline, one per locale. */
export const getStaticPaths = () => LOCALES.map((l) => ({ params: { locale: l.path } }));
export const GET: APIRoute = ({ params }) => new Response(marketFeeds(localeByPath(String(params.locale))).feed(), {
  headers: { 'Content-Type': 'application/atom+xml; charset=utf-8' },
});
