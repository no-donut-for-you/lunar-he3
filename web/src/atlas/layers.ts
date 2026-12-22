import type { GridLayer, LayerId, Manifest } from './types';
import { HE3_MAX_LAT } from './reading';

/** Layers of the picker, in order. `grid`: the manifest id used for values; `main`: always listed, the others open with "More"; `ground`: slope, rocks and soil depth, with a note on how they are measured; `polar`: mapped only from this latitude to the poles. */
export const LAYERS: Array<{ id: LayerId; grid: string | null; main?: boolean; ground?: boolean; polar?: number }> = [
  { id: 'he3', grid: 'he3', main: true },
  { id: 'tio2', grid: 'tio2', main: true },
  { id: 'illumination', grid: 'illumination', main: true, polar: 65 },
  { id: 'slope', grid: 'slope', main: true },
  { id: 'rocks', grid: 'rocks', main: true, ground: true },
  { id: 'basemap', grid: null, main: true },
  { id: 'omat', grid: 'omat' },
  { id: 'elevation', grid: 'elevation' },
  { id: 'workable10', grid: 'workable10', ground: true },
  { id: 'workable5', grid: 'workable5', ground: true },
  { id: 'slope_median', grid: 'slope_median', ground: true },
  { id: 'regolith', grid: 'regolith', ground: true },
];

export const LAYER_IDS: LayerId[] = LAYERS.map((l) => l.id);
/** Top of the helium-3 scale until the manifest is in. */
export const HE3_TOP = 18;
export const isGround = (id: LayerId) => !!LAYERS.find((l) => l.id === id)?.ground;
export const polarOf = (id: LayerId) => LAYERS.find((l) => l.id === id)?.polar;
export const isMain = (id: LayerId) => !!LAYERS.find((l) => l.id === id)?.main;

/** Grids of the ground layers (and the distance to the nearest regolith estimate), loaded only for a full report, compare or screening. */
export const GROUND_GRIDS = ['workable10', 'workable5', 'slope_median', 'rocks', 'regolith', 'regolith_nearest'];

/** Layers with tiles; all of them until the manifest is in. */
export function available(manifest: Manifest | null): LayerId[] {
  if (!manifest) return LAYER_IDS;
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

/** What the legend of a layer covers: its colour scale, or for helium-3 the part of it that is on the map. */
export const legendSpan = (layer: Pick<GridLayer, 'min' | 'max' | 'shown'>): [number, number] => layer.shown ?? [layer.min, layer.max];

/** The colours between two values; stops outside them fall off the ends. */
export const rampCss = (stops: NonNullable<GridLayer['stops']>, [min, max]: [number, number]) =>
  `linear-gradient(90deg, ${stops.map((s) => `${s.color} ${(((s.value - min) / (max - min || 1)) * 100).toFixed(1)}%`).join(', ')})`;

export const legendGradient = (layer: GridLayer): string =>
  layer.stops?.length ? rampCss(layer.stops, legendSpan(layer)) : 'linear-gradient(90deg, #222, #eee)';

/** #rrggbb as [r, g, b]. */
export const rgbOf = (c: string) => [1, 3, 5].map((i) => parseInt(c.slice(i, i + 2), 16));

/** How an overlay is mixed over the grey Moon. */
export interface Look { alpha: number; saturation: number }
/** Helium-3 lets the craters show through, with the colour made up for (as in the design's renders); other layers stay close to their legend. */
export const lookOf = (id: string): Look => (id === 'he3' ? { alpha: 0.5, saturation: 1.5 } : { alpha: 0.85, saturation: 1 });

/** The grey Moon, light highlands and dark plains, in the order Cesium applies it to the photo mosaic: gamma, brightness, contrast. */
export const BASE_TONE = { gamma: 3, brightness: 0.95, contrast: 1.9 };
/** A faint warm cast over the neutral mosaic. */
export const WARM = { color: '#ffcd78', alpha: 0.042 };
/** One channel of the mosaic (0 to 255) as the globe draws it. */
export const toned = (v: number) => Math.min(1, Math.max(0, ((v / 255) ** (1 / BASE_TONE.gamma) * BASE_TONE.brightness - 0.5) * BASE_TONE.contrast + 0.5)) * 255;

export interface LowTint { color: string; alpha: number; maxLat: number }

/**
 * The wash for the band the tiles leave clear (He-3 below 1.5 ppb): neutral, a touch darker than the grey Moon, only
 * where the model makes an estimate, so very low soil stays grey and still differs from the poles, which have no estimate.
 */
export function lowTint(layer: GridLayer | null): LowTint | null {
  if (!layer?.lowBand || !layer.stops?.length) return null;
  return { color: '#0a0a0a', alpha: 0.11, maxLat: HE3_MAX_LAT };
}
