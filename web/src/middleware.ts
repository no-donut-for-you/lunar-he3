import { defineMiddleware } from 'astro:middleware';
import { typoHtml } from '@/lib/typo';

/** Every page gets its line breaks right on the way out (lib/typo). Runs at build time: the site is static. */
export const onRequest = defineMiddleware(async (_, next) => {
  const res = await next();
  if (!res.headers.get('content-type')?.startsWith('text/html')) return res;
  return new Response(typoHtml(await res.text()), res);
});
