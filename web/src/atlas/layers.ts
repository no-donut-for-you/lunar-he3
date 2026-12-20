import type { GridLayer, LayerId, Manifest } from './types';
import { HE3_MAX_LAT } from './reading';


/** Layers shown in the picker, in order. `grid` is the manifest id used for values; `ground` layers are listed under their own heading. */
export const LAYERS: Array<{ id: LayerId; grid: string | null; ground?: boolean }> = [
  { id: 'he3', grid: 'he3' },
  { id: 'tio2', grid: 'tio2' },
  { id: 'omat', grid: 'omat' },
  { id: 'elevation', grid: 'elevation' },
  { id: 'slope', grid: 'slope' },
  { id: 'illumination', grid: 'illumination' },
  { id: 'basemap', grid: null },
  { id: 'workable10', grid: 'workable10', ground: true },
  { id: 'workable5', grid: 'workable5', ground: true },
  { id: 'slope_median', grid: 'slope_median', ground: true },
  { id: 'rocks', grid: 'rocks', ground: true },
  { id: 'regolith', grid: 'regolith', ground: true },
];

export const LAYER_IDS: LayerId[] = LAYERS.map((l) => l.id);
export const isGround = (id: LayerId) => !!LAYERS.find((l) => l.id === id)?.ground;

/** Grids of the ground layers (and the distance to the nearest regolith estimate), loaded only for a full report, compare or screening. */
export const GROUND_GRIDS = ['workable10', 'workable5', 'slope_median', 'rocks', 'regolith', 'regolith_nearest'];

export function available(manifest: Manifest | null): LayerId[] {
  if (!manifest) return ['basemap'];
  return LAYERS.filter((l) => l.grid === null || manifest.layers[l.grid]?.tiles).map((l) => l.id);
}

export function gridFor(manifest: Manifest | null, id: string): GridLayer | null {
  return manifest?.layers[id] ?? null;
}

/** Content version of each tile set, keyed by its folder under /tiles (atlas/build/tileVersions.ts). */
export type TileVersions = Record<string, string>;

/**
 * Tile URL template. Tiles are cached for a year as immutable (set by the deploy); `?v=` changes with their content, so a
 * new model release is fetched fresh while unchanged tiles stay in the phone's cache.
 */
export function tileUrl(layer: Pick<GridLayer, 'id' | 'tiles'>, versions?: TileVersions): string {
  const dir = (layer.tiles ?? `tiles/${layer.id}`).replace(/^\//, '');
  return versioned(`/${dir}/{z}/{x}/{y}.webp`, versions);
}

/** Adds the content version to a /tiles/<set>/... URL template, when known. */
export function versioned(url: string, versions?: TileVersions): string {
  const v = versions?.[url.match(/\/tiles\/([^/]+)\//)?.[1] ?? ''];
  return v ? `${url}?v=${v}` : url;
}

export function legendGradient(layer: GridLayer): string {
  const stops = layer.stops ?? [];
  if (!stops.length) return 'linear-gradient(90deg, #222, #eee)';
  const span = layer.max - layer.min || 1;
  return `linear-gradient(90deg, ${stops.map((s) => `${s.color} ${(((s.value - layer.min) / span) * 100).toFixed(1)}%`).join(', ')})`;
}

/** #rrggbb as [r, g, b]. */
export const rgbOf = (c: string) => [1, 3, 5].map((i) => parseInt(c.slice(i, i + 2), 16));

/** Overlay opacity on the globe (Cesium) and in the poster, so both match. */
export const OVERLAY_ALPHA = 0.85;

/** The basemap drawn darker (design v2: a dark grey Moon under the helium-3 colours), on the globe and in the poster. */
export const BASE_BRIGHTNESS = 0.9;

export interface LowTint { color: string; alpha: number; maxLat: number }

/**
 * The wash for the band the tiles leave clear (He-3 below 1.5 ppb): neutral, a touch darker than the grey Moon, only
 * where the model makes an estimate, so very low soil stays grey and still differs from the poles, which have no estimate.
 */
export function lowTint(layer: GridLayer | null): LowTint | null {
  if (!layer?.lowBand || !layer.stops?.length) return null;
  return { color: '#0b0c0f', alpha: 0.18, maxLat: HE3_MAX_LAT };
}
