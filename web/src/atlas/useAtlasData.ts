import { useEffect, useRef, useState } from 'preact/hooks';
import { loadGrid, loadManifest } from './grid';
import { GROUND_GRIDS } from './layers';
import type { Manifest } from './types';

export type Grids = Record<string, Int16Array>;

/** Grids read at a point or over an area (about 2 MB each). Other layers are tiles only. */
const HE3_LAYERS = ['he3', 'he3_low', 'he3_high', 'he3_quality'];
const POINT_LAYERS = [...HE3_LAYERS, 'tio2', 'feo', 'elevation', 'slope', 'temp_max', 'temp_min', 'illumination'];

/** 0: none yet; 1: the He-3 grids (hover readout); 2: every point grid (a pick, compare). */
export type DataLevel = 0 | 1 | 2;

/**
 * Loads the manifest at once and the point-query grids only when asked (first hover, first pick, compare),
 * so the globe paints without waiting for ~20 MB. The ground grids (slope share, rocks, regolith) come only
 * with `ground`: the full report, compare or site screening.
 */
/** `extra`: further point grids, fetched once each when first asked (site screening reads TiO2 and night temperature). */
export function useAtlasData(level: DataLevel, ground = false, extra: string[] = []) {
  const [manifest, setManifest] = useState<Manifest | null>(null);
  const [grids, setGrids] = useState<Grids>({});
  const [done, setDone] = useState<DataLevel>(0);
  const [groundDone, setGroundDone] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let alive = true;
    loadManifest().then((m) => alive && setManifest(m)).catch((e: Error) => alive && setError(e.message));
    return () => { alive = false; };
  }, []);

  const fetchInto = (ids: string[], m: Manifest, onDone: () => void, alive: () => boolean) => {
    const layers = ids.map((id) => m.layers[id]).filter((l) => l?.file);
    Promise.all(layers.map((l) => loadGrid(l).then((g) => [l.id, g] as const).catch(() => null))).then((entries) => {
      if (!alive()) return;
      setGrids((g) => ({ ...g, ...Object.fromEntries(entries.filter((e): e is readonly [string, Int16Array] => !!e)) }));
      onDone();
    });
  };

  useEffect(() => {
    if (!level || !manifest || done >= level) return;
    let alive = true;
    fetchInto(level === 2 ? POINT_LAYERS : HE3_LAYERS, manifest, () => setDone(level), () => alive);
    return () => { alive = false; };
  }, [level, manifest]);

  useEffect(() => {
    if (!ground || !manifest || groundDone) return;
    let alive = true;
    fetchInto(GROUND_GRIDS, manifest, () => setGroundDone(true), () => alive);
    return () => { alive = false; };
  }, [ground, manifest]);

  const asked = useRef(new Set<string>());
  const extraKey = extra.join(',');
  useEffect(() => {
    if (!manifest) return;
    const ids = extra.filter((id) => !asked.current.has(id) && !(level === 2 && POINT_LAYERS.includes(id)));
    if (!ids.length) return;
    ids.forEach((id) => asked.current.add(id));
    fetchInto(ids, manifest, () => {}, () => true);
  }, [extraKey, manifest]);

  return { manifest, grids, error, loading: level === 2 && done < 2, groundLoading: ground && !groundDone };
}
