import type { APIRoute } from 'astro';
import data from '@/data/predictions.json';

/** The frozen prediction file, as registered: never edited, only scored. */
export const GET: APIRoute = () => new Response(JSON.stringify(data, null, 2), { headers: { 'Content-Type': 'application/json' } });
