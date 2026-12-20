import type { APIRoute } from 'astro';
import { frozenText } from '@/components/learn/predictions';

/** The frozen prediction file, as registered: never edited, only scored. */
export const GET: APIRoute = () => new Response(frozenText(), { headers: { 'Content-Type': 'application/json' } });
