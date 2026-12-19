import type { APIRoute } from 'astro';
import { POSTER_SIZES, START_KM, type Framing } from '@/atlas/poster';
import { posterWebp } from '@/atlas/posterImage';

/** Still images of the atlas opening view, /images/atlas-<wide|tall>-<size>.webp, painted before Cesium starts. */
export const getStaticPaths = () => (Object.keys(START_KM) as Framing[]).flatMap((framing) => POSTER_SIZES.map((size) => ({ params: { framing, size: String(size) } })));

export const GET: APIRoute = async ({ params }) => {
  const webp = await posterWebp(params.framing as Framing, Number(params.size));
  return new Response(new Uint8Array(webp), { headers: { 'Content-Type': 'image/webp' } });
};
