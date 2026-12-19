import { useEffect, useState } from 'preact/hooks';
import { loadGrid, loadManifest } from './grid';
import type { Manifest } from './types';

export type Grids = Record<string, Int16Array>;

/** Grids read at a point or over an area (about 2 MB each). Other layers are tiles only. */
const HE3_LAYERS = ['he3', 'he3_low', 'he3_high', 'he3_quality'];
const POINT_LAYERS = [...HE3_LAYERS, 'tio2', 'feo', 'elevation', 'slope', 'temp_max', 'temp_min', 'illumination'];

/** 0: none yet; 1: the He-3 grids (hover readout); 2: every point grid (a pick, compare). */
export type DataLevel = 0 | 1 | 2;

/**
 * Loads the manifest at once and the point-query grids only when asked (first hover, first pick, compare),
 * so the globe paints without waiting for ~20 MB.
 */
export function useAtlasData(level: DataLevel) {
  const [manifest, setManifest] = useState<Manifest | null>(null);
  const [grids, setGrids] = useState<Grids>({});
  const [done, setDone] = useState<DataLevel>(0);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let alive = true;
    loadManifest().then((m) => alive && setManifest(m)).catch((e: Error) => alive && setError(e.message));
    return () => { alive = false; };
  }, []);

  useEffect(() => {
    if (!level || !manifest || done >= level) return;
    let alive = true;
    const layers = (level === 2 ? POINT_LAYERS : HE3_LAYERS).map((id) => manifest.layers[id]).filter((l) => l?.file);
    Promise.all(layers.map((l) => loadGrid(l).then((g) => [l.id, g] as const).catch(() => null))).then((entries) => {
      if (!alive) return;
      setGrids((g) => ({ ...g, ...Object.fromEntries(entries.filter((e): e is readonly [string, Int16Array] => !!e)) }));
      setDone(level);
    });
    return () => { alive = false; };
  }, [level, manifest]);

  return { manifest, grids, error, loading: level === 2 && done < 2 };
}
