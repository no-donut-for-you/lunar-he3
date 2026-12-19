import type { APIRoute } from 'astro';
import { LOCALES, localeByPath } from '@/i18n/config';
import { translator } from '@/i18n/t';
import { ogPng } from '@/og/card';

/** Per-locale share image at /og/<locale>.png (CJK text set in Noto Sans). */
export const getStaticPaths = () => LOCALES.map((l) => ({ params: { locale: l.path } }));

export const GET: APIRoute = async ({ params, site }) => {
  const locale = localeByPath(String(params.locale));
  const t = translator(locale);
  const png = await ogPng({ kicker: t('meta.tagline'), title: t('home.ogTitle'), domain: site?.host ?? 'helunar.com', lang: locale.code });
  return new Response(new Uint8Array(png), { headers: { 'Content-Type': 'image/png', 'Cache-Control': 'public, max-age=86400' } });
};
