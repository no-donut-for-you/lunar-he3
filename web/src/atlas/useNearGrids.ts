import { useEffect, useRef, useState } from 'preact/hooks';
import { BLOCK_LAYERS, blockUrl, blocksFor, placeBlock, type Sparse } from './blocks';
import type { Grids } from './useAtlasData';
import type { Manifest, Point } from './types';

/** Which pick and radius a block request was for. */
export const nearKey = (p: Point | null, radiusKm: number) => (p ? `${p.lat},${p.lon},${radiusKm}` : '');

/**
 * The place-panel grids around the picked place, block by block (blocks.ts), while the whole grids are still on their
 * way. `grids` holds a layer only once every block the circle reads is in; `done` is the nearKey whose blocks are in
 * (or failed): until it matches the pick, the whole grids wait so they do not take the blocks' bandwidth.
 */
export function useNearGrids(manifest: Manifest | null, pick: Point | null, radiusKm: number, full: Grids, versions?: Record<string, string>) {
  const sparse = useRef(new Map<string, Sparse>());
  const [grids, setGrids] = useState<Grids>({});
  const [done, setDone] = useState('');

  useEffect(() => {
    const layers = BLOCK_LAYERS.map((id) => manifest?.layers[id]).filter((l) => l?.file && versions?.[l.id] && !full[l.id]);
    const key = nearKey(pick, radiusKm);
    if (!pick || !layers.length) { setDone(key); return; }
    let alive = true;
    const need = layers.map((l) => {
      let s = sparse.current.get(l!.id);
      if (!s) { s = { grid: new Int16Array(l!.width * l!.height).fill(l!.nodata), has: new Set() }; sparse.current.set(l!.id, s); }
      return { l: l!, s, keys: blocksFor(l!, pick, radiusKm) };
    });
    const show = () => setGrids(Object.fromEntries(need.filter(({ s, keys }) => keys.every((k) => s.has.has(k))).map(({ l, s }) => [l.id, s.grid])));
    show();
    const jobs = need.flatMap(({ l, s, keys }) => keys.filter((k) => !s.has.has(k)).map((k) =>
      fetch(blockUrl(l.id, versions![l.id], k), { priority: 'high' }).then((r) => { if (!r.ok) throw new Error(String(r.status)); return r.arrayBuffer(); }).then((b) => {
        const [by, bx] = k.split('_').map(Number);
        placeBlock(l, s.grid, by, bx, new Int16Array(b));
        s.has.add(k);
      })));
    if (!jobs.length) { setDone(key); return; }
    Promise.allSettled(jobs).then(() => { if (alive) { show(); setDone(key); } });
    return () => { alive = false; };
  }, [manifest, pick?.lat, pick?.lon, radiusKm]);

  return { grids, done };
}
