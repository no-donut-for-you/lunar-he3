import type { APIRoute } from 'astro';
import { exportJson } from '@/components/market/exportRows';

export const GET: APIRoute = () => new Response(JSON.stringify(exportJson(), null, 2), { headers: { 'Content-Type': 'application/json' } });
