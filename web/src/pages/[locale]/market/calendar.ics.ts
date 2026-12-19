import type { APIRoute } from 'astro';
import { LOCALES, localeByPath } from '@/i18n/config';
import { marketFeeds } from '@/components/market/feeds';

/** Every market timeline date in one calendar file (future dates carry a reminder a week before). */
export const getStaticPaths = () => LOCALES.map((l) => ({ params: { locale: l.path } }));
export const GET: APIRoute = ({ params }) => new Response(marketFeeds(localeByPath(String(params.locale))).all(), {
  headers: { 'Content-Type': 'text/calendar; charset=utf-8' },
});
