import type { APIRoute } from 'astro';
import { frozenSets, frozenText } from '@/components/learn/predictions';

/** The second frozen prediction file (model LHA-1.3), as registered: never edited, only scored. */
export const GET: APIRoute = () => new Response(frozenText(frozenSets[1].data), { headers: { 'Content-Type': 'application/json' } });
