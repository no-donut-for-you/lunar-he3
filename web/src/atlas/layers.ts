import type { GridLayer, LayerId, Manifest } from './types';

/** Layers shown in the picker, in order. `grid` is the manifest id used for values. */
export const LAYERS: Array<{ id: LayerId; grid: string | null }> = [
  { id: 'he3', grid: 'he3' },
  { id: 'tio2', grid: 'tio2' },
  { id: 'omat', grid: 'omat' },
  { id: 'elevation', grid: 'elevation' },
  { id: 'slope', grid: 'slope' },
  { id: 'illumination', grid: 'illumination' },
  { id: 'basemap', grid: null },
];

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
