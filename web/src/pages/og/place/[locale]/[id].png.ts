import type { APIRoute } from 'astro';
import { makeFormat } from '@/atlas/format';
import { placeData, placeStaticPaths } from '@/components/place/place';
import { LOCALES, localeByPath } from '@/i18n/config';
import { translator } from '@/i18n/t';
import { ogPng } from '@/og/card';

/** Share card of a place page: its name, the helium-3 value with its range, and the model version. */
export const getStaticPaths = () => placeStaticPaths(LOCALES);

export const GET: APIRoute = async ({ params, site }) => {
  const locale = localeByPath(String(params.locale));
  const t = translator(locale);
  const f = makeFormat(locale.code);
  const d = placeData(String(params.id));
  const name = t(`sites.${d.site.id}.name`);
  const h = d.he3;
  const sub = h?.he3 != null && h.low != null && h.high != null
    ? t('place.ogSub', { c: f.ppb(h.he3), low: f.ppb(h.low), high: f.ppb(h.high), model: d.model })
    : t('place.ogSubNone', { model: d.model });
  const png = await ogPng({ kicker: t('meta.tagline'), title: name, sub, domain: site?.host ?? 'helunar.com', lang: locale.code });
  return new Response(new Uint8Array(png), { headers: { 'Content-Type': 'image/png', 'Cache-Control': 'public, max-age=86400' } });
};
