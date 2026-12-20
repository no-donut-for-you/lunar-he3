import { manifest } from '@/story/legends';

/** Model id and date for the header chip, from the grids manifest (pipeline/build.py), so the chip always names the
 * model the map shows (the release's CITATION.cff carries the dataset version, 1.2.0, not the model id). */
let cached: { version: string; date: string } | null = null;
export function modelInfo() {
  if (cached) return cached;
  const m = manifest() as { model?: string; modelDate?: string; generated?: string };
  cached = { version: m.model ?? 'LHA', date: m.modelDate ?? m.generated ?? '2026-12-20' };
  return cached;
}
