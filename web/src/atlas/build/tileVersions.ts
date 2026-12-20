import { createHash } from 'node:crypto';
import { readdirSync, statSync } from 'node:fs';
import { join } from 'node:path';
import type { TileVersions } from '../layers';

const TILES = join(process.cwd(), 'public', 'tiles');
let cached: TileVersions | undefined;

/**
 * A short content version per tile set (path, size and modification time of every tile), for the `?v=` the globe adds
 * to tile URLs: tiles are cached as immutable, so a set the pipeline rewrites gets new URLs and the rest stay cached.
 */
export function tileVersions(): TileVersions {
  if (cached) return cached;
  const out: TileVersions = {};
  let sets: string[] = [];
  try { sets = readdirSync(TILES); } catch { return (cached = out); }
  for (const set of sets) {
    const h = createHash('sha1');
    const walk = (dir: string) => {
      for (const e of readdirSync(dir, { withFileTypes: true }).sort((a, b) => a.name.localeCompare(b.name))) {
        const p = join(dir, e.name);
        if (e.isDirectory() || (e.isSymbolicLink() && statSync(p).isDirectory())) walk(p);
        else if (e.name.endsWith('.webp')) { const s = statSync(p); h.update(`${p.slice(TILES.length)}:${s.size}:${s.mtimeMs}\n`); }
      }
    };
    try { if (statSync(join(TILES, set)).isDirectory()) { walk(join(TILES, set)); out[set] = h.digest('hex').slice(0, 10); } } catch { /* not a tile set */ }
  }
  return (cached = out);
}
