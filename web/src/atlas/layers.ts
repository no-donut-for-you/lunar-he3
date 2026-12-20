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

export function tileUrl(layer: GridLayer): string {
  return `/${(layer.tiles ?? `tiles/${layer.id}`).replace(/^\//, '')}/{z}/{x}/{y}.webp`;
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

/** Opacity of the low-band wash: the ramp's own opacity there (about 0.1) disappears on the grey Moon, so the wash is stronger. */
const TINT_ALPHA = 0.3;

/**
 * The faint wash for the band the tiles leave clear (He-3 below 1.5 ppb): the ramp's first (dark red) stop above the band,
 * only where the model makes an estimate, so very low soil never looks like missing data.
 */
export function lowTint(layer: GridLayer | null): LowTint | null {
  if (!layer?.lowBand || !layer.stops?.length) return null;
  const below = layer.lowBand.below;
  return { color: (layer.stops.find((x) => x.value > below) ?? layer.stops[0]).color, alpha: Math.max(TINT_ALPHA, layer.lowBand.alpha * OVERLAY_ALPHA), maxLat: HE3_MAX_LAT };
}
