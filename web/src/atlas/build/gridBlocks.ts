import { createHash } from 'node:crypto';
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { BLOCK, BLOCK_LAYERS, blockKey, blockUrl } from '../blocks';

/** Build-time (Node) cutting of the place-panel grids into blocks (atlas/blocks.ts); the bytes are the grid's own cells. */
const PUBLIC = join(process.cwd(), 'public');
interface Raw { grid: { width: number; height: number }; layers: Record<string, { grid?: { file: string } }> }

const manifest = (): Raw | null => { try { return JSON.parse(readFileSync(join(PUBLIC, 'grids', 'manifest.json'), 'utf8')); } catch { return null; } };
const versions = new Map<string, string>();

/** A short content hash of each grid that has blocks: block URLs change with the grid, so blocks are cached for a year. */
export function blockVersions(): Record<string, string> {
  const m = manifest();
  const out: Record<string, string> = {};
  for (const id of BLOCK_LAYERS) {
    const file = m?.layers[id]?.grid?.file;
    if (!file) continue;
    if (!versions.has(id)) versions.set(id, createHash('sha1').update(readFileSync(join(PUBLIC, 'grids', file))).digest('hex').slice(0, 10));
    out[id] = versions.get(id)!;
  }
  return out;
}

/** One block of a grid as raw Int16 bytes, row-major, clipped at the grid edge. */
function cut(data: Buffer, W: number, H: number, by: number, bx: number): Buffer {
  const w = Math.min(BLOCK, W - bx * BLOCK), h = Math.min(BLOCK, H - by * BLOCK);
  const out = Buffer.alloc(w * h * 2);
  for (let r = 0; r < h; r++) data.copy(out, r * w * 2, ((by * BLOCK + r) * W + bx * BLOCK) * 2, ((by * BLOCK + r) * W + bx * BLOCK + w) * 2);
  return out;
}

/** Every block of every block layer, as { url path: bytes }. */
export function* allBlocks(): Generator<[string, Buffer]> {
  const m = manifest();
  if (!m) return;
  const { width: W, height: H } = m.grid;
  const v = blockVersions();
  for (const id of Object.keys(v)) {
    const data = readFileSync(join(PUBLIC, 'grids', m.layers[id].grid!.file));
    for (let by = 0; by * BLOCK < H; by++) for (let bx = 0; bx * BLOCK < W; bx++) yield [blockUrl(id, v[id], blockKey(by, bx)), cut(data, W, H, by, bx)];
  }
}

/** Writes the blocks under the built site (dist/gridblocks/...). */
export function writeBlocks(dist: string): number {
  let n = 0;
  for (const [url, bytes] of allBlocks()) {
    const file = join(dist, url);
    mkdirSync(join(file, '..'), { recursive: true });
    writeFileSync(file, bytes);
    n++;
  }
  return n;
}

/** The block at a URL path, for the dev server; null when there is none. */
export function blockAt(path: string): Buffer | null {
  for (const [url, bytes] of allBlocks()) if (url === path) return bytes;
  return null;
}
