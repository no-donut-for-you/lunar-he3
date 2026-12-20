import sharp from 'sharp';
import { existsSync, mkdirSync, readFileSync, readdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

/**
 * Build-time (Node): the light globe's copies of the whole-globe images (data/images/<layer>_<size>.webp), encoded
 * lighter (WebP quality 75: about half the bytes, a mean error near 1 to 3 of 255 per channel). The light globe is on
 * screen for a few seconds before Cesium replaces it, so bytes matter more there than the last bit of fidelity.
 */
const IMAGES = join(process.cwd(), 'public', 'images');
export const LIGHT_DIR = '/images/light/';
const NAME = /^([a-z0-9_]+)_(1024|2048)\.webp$/;

/** Layer ids of the manifest that have whole-globe images. */
function layers(): Set<string> {
  try {
    const m = JSON.parse(readFileSync(join(process.cwd(), 'public', 'grids', 'manifest.json'), 'utf8')) as { layers: Record<string, { images?: string[] }> };
    return new Set(Object.entries(m.layers).filter(([, l]) => l.images?.length).map(([id]) => id));
  } catch { return new Set(); }
}

export const lightImage = (file: string): Promise<Buffer> => sharp(join(IMAGES, file)).webp({ quality: 75, alphaQuality: 70, effort: 5 }).toBuffer();

/** Writes every light copy under the built site; returns how many. */
export async function writeLightImages(dist: string): Promise<number> {
  const ids = layers();
  const files = existsSync(IMAGES) ? readdirSync(IMAGES).filter((f) => ids.has(f.match(NAME)?.[1] ?? '')) : [];
  const out = join(dist, LIGHT_DIR);
  mkdirSync(out, { recursive: true });
  await Promise.all(files.map(async (f) => writeFileSync(join(out, f), await lightImage(f))));
  return files.length;
}

/** The light copy at a URL path, for the dev server; null when there is none. */
export function lightImageAt(path: string): Promise<Buffer> | null {
  const f = path.startsWith(LIGHT_DIR) ? path.slice(LIGHT_DIR.length) : '';
  return NAME.test(f) && existsSync(join(IMAGES, f)) ? lightImage(f) : null;
}
