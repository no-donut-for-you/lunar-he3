import type { APIRoute } from 'astro';
import { LOCALES, localeByPath } from '@/i18n/config';
import { marketFeeds } from '@/components/market/feeds';

/** One calendar file per future market date, e.g. /en/market/2027-01-griffin-1-launch.ics. */
export const getStaticPaths = () => LOCALES.flatMap((l) => marketFeeds(l).future.map((e) => ({ params: { locale: l.path, event: e.slug } })));
export const GET: APIRoute = ({ params }) => {
  const f = marketFeeds(localeByPath(String(params.locale)));
  const e = f.future.find((x) => x.slug === params.event);
  return e ? new Response(f.one(e), { headers: { 'Content-Type': 'text/calendar; charset=utf-8' } }) : new Response(null, { status: 404 });
};
