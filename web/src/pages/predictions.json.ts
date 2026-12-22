import type { APIRoute } from 'astro';
import { frozenSets, frozenText } from '@/components/learn/predictions';

/** The first frozen prediction file, as registered: never edited, only scored. */
export const GET: APIRoute = () => new Response(frozenText(frozenSets[0].data), { headers: { 'Content-Type': 'application/json' } });
