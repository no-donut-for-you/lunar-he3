import type { APIRoute } from 'astro';
import { SITES } from '@/components/place/place';
import { PLACE_SIZES } from '@/components/place/placeMap';
import { placeWebp } from '@/atlas/build/placeImage';

/** The map cropped to each place, /images/place/<id>-<size>.webp, for the place page. */
export const getStaticPaths = () => SITES.flatMap((s) => PLACE_SIZES.map((size) => ({ params: { file: `${s.id}-${size}` }, props: { site: s, size } })));

export const GET: APIRoute = async ({ props }) => {
  const webp = await placeWebp(props.site, props.size);
  return new Response(new Uint8Array(webp), { headers: { 'Content-Type': 'image/webp' } });
};
