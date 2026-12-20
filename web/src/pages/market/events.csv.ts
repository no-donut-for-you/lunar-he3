import type { APIRoute } from 'astro';
import { exportCsv } from '@/components/market/exportRows';

export const GET: APIRoute = () => new Response(exportCsv(), { headers: { 'Content-Type': 'text/csv; charset=utf-8' } });
