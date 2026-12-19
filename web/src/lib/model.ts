import { existsSync, readFileSync } from 'node:fs';
import { join } from 'node:path';

/** Model version and release date for the header chip, read once from the release's CITATION.cff. */
let cached: { version: string; date: string } | null = null;
export function modelInfo() {
  if (cached) return cached;
  const p = join(process.cwd(), '..', 'data', 'release', 'lha-1.1', 'CITATION.cff');
  const txt = existsSync(p) ? readFileSync(p, 'utf8') : '';
  cached = {
    version: /^version:\s*"?([^"\n]+)"?/m.exec(txt)?.[1] ?? 'LHA-1.1',
    date: /^date-released:\s*"?([^"\n]+)"?/m.exec(txt)?.[1] ?? '2026-12-19',
  };
  return cached;
}
