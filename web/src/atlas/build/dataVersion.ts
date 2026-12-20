import { createHash } from 'node:crypto';
import { existsSync, readFileSync, readdirSync, statSync } from 'node:fs';
import { join } from 'node:path';

const PUBLIC = join(process.cwd(), 'public');
let cached: string | undefined;

/**
 * One content version for the data the pages fetch (the manifest, the Int16 grids, the whole-globe and place images),
 * sent as `?v=` on every such URL (atlas/dataUrl.ts). A data release changes it, so returning visitors never mix a new
 * manifest with grids or images still in their cache; the files themselves can then be cached as immutable.
 */
export function dataVersion(): string {
  if (cached !== undefined) return cached;
  const h = createHash('sha1');
  const manifest = join(PUBLIC, 'grids', 'manifest.json');
  if (existsSync(manifest)) h.update(readFileSync(manifest));
  for (const dir of ['grids', 'images']) {
    const d = join(PUBLIC, dir);
    if (!existsSync(d)) continue;
    for (const f of readdirSync(d).sort()) {
      const s = statSync(join(d, f));
      if (s.isFile()) h.update(`${dir}/${f}:${s.size}:${s.mtimeMs}\n`);
    }
  }
  return (cached = h.digest('hex').slice(0, 10));
}

/** A data URL with the build's data version. */
export const withDataVersion = (url: string) => `${url}?v=${dataVersion()}`;
