import type { APIRoute } from 'astro';
import rules from '@/data/scoring-rules.json';
import { frozenSha, registered, verification } from '@/components/learn/predictions';

/** The public scoring rules, with the exact condition of every registered entry and the checksum of the frozen file. */
export const GET: APIRoute = () => new Response(JSON.stringify({
  ...rules,
  predictionsSha256: frozenSha(),
  entries: registered.predictions.map((p) => ({ id: p.id, mission: p.mission, ...verification(p) })),
}, null, 2), { headers: { 'Content-Type': 'application/json' } });
