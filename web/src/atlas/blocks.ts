import { MOON_RADIUS_KM } from './geo';
import type { GridLayer, Point } from './types';

/**
 * The grids a place panel reads (He-3 central, low, high, quality and slope) are also published cut into blocks of
 * BLOCK x BLOCK cells (atlas/build/gridBlocks.ts), so a first pick reads a few tens of kB instead of whole 1 MB grids.
 * Values are the same cells, byte for byte. Area statistics, percentiles and the hover readout still use whole grids.
 */
export const BLOCK = 90;
export const BLOCK_LAYERS = ['he3', 'he3_low', 'he3_high', 'he3_quality', 'slope'];

type Dims = Pick<GridLayer, 'width' | 'height'>;
export const blockKey = (by: number, bx: number) => `${by}_${bx}`;

/** Every block holding a cell that regionStats (grid.ts) reads for this circle, the centre cell included. */
export function blocksFor(layer: Dims, center: Point, radiusKm: number): string[] {
  const { width: W, height: H } = layer;
  const out = new Set<string>();
  const add = (row: number, col: number) => out.add(blockKey(Math.floor(row / BLOCK), Math.floor((((col % W) + W) % W) / BLOCK)));
  add(Math.min(H - 1, Math.max(0, Math.floor(((90 - center.lat) / 180) * H))), Math.min(W - 1, Math.max(0, Math.floor(((center.lon + 180) / 360) * W))));
  const degLat = (radiusKm / MOON_RADIUS_KM) * (180 / Math.PI), rowSize = 180 / H, colSize = 360 / W;
  const r0 = Math.max(0, Math.floor(((90 - Math.min(90, center.lat + degLat + rowSize)) / 180) * H));
  const r1 = Math.min(H - 1, Math.ceil(((90 - Math.max(-90, center.lat - degLat - rowSize)) / 180) * H));
  for (let row = r0; row <= r1; row++) {
    const cos = Math.cos(((90 - (row + 0.5) * rowSize) * Math.PI) / 180);
    const degLon = cos < 1e-3 ? 360 : Math.min(360, degLat / cos + colSize);
    const c0 = degLon >= 360 ? 0 : Math.floor(((center.lon - degLon + 180) / 360) * W);
    const c1 = degLon >= 360 ? W - 1 : Math.ceil(((center.lon + degLon + 180) / 360) * W);
    for (let c = c0; c <= c1; c += Math.max(1, Math.min(BLOCK, c1 - c))) add(row, c);
    add(row, c1);
  }
  return [...out];
}

/** Copies one block (row-major Int16, BLOCK x BLOCK cells, clipped at the grid edge) into a whole-size grid. */
export function placeBlock(layer: Dims, grid: Int16Array, by: number, bx: number, block: Int16Array) {
  const w = Math.min(BLOCK, layer.width - bx * BLOCK), h = Math.min(BLOCK, layer.height - by * BLOCK);
  for (let r = 0; r < h; r++) grid.set(block.subarray(r * w, r * w + w), (by * BLOCK + r) * layer.width + bx * BLOCK);
}

/** A grid filled block by block as places are picked; `has` lists the blocks in it. */
export interface Sparse { grid: Int16Array; has: Set<string> }

export const blockUrl = (id: string, version: string, key: string) => `/gridblocks/${id}-${version}/${key}.i16`;
