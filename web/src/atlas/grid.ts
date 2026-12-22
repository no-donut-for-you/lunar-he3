import type { GridLayer, Manifest, Point, Sample, Stats } from './types';
import { distanceKm, MOON_RADIUS_KM } from './geo';
import { fineOf, type RawFine } from './fine';
import { MANIFEST_URL, early } from './light/prefetch';
import { dataUrl } from './dataUrl';

const BASE = '/grids/';
let manifestPromise: Promise<Manifest> | null = null;
const grids = new Map<string, Promise<Int16Array>>();

/* Raw pipeline manifest (see pipeline/README.md); normalized into GridLayer entries. */
interface RawLayer {
  title?: string; units: string; source?: { title?: string; credit?: string; placeholder?: boolean };
  grid?: { file: string; scale: number; offset: number; nodata: number; stats?: { min: number; max: number }; lat_coverage?: [number, number] };
  legend?: { min: number; max: number; units: string; stops: Array<{ value: number; color: string }>; transparentBelow?: number; alphaRamp?: Array<[number, number]> };
  tiles?: { url: string; maximumLevel: number };
  model?: { id: string; placeholder?: boolean }; validation?: Sample[]; kind?: string; images?: string[];
}
interface RawManifest { grid: { width: number; height: number }; generated?: string; model?: string; layers: Record<string, RawLayer>; [k: string]: unknown }

/** The band the tiles leave clear (He-3 below 1.5 ppb): its top value and the ramp's opacity there. */
function lowBandOf(g: RawLayer['legend']): GridLayer['lowBand'] {
  if (!g?.transparentBelow) return undefined;
  return { below: Math.round((g.min + g.transparentBelow * (g.max - g.min)) * 100) / 100, alpha: g.alphaRamp?.[0]?.[1] ?? 0.12 };
}

/** Lowest and highest value of a grid as whole numbers around them. */
export const shownSpan = (s?: { min: number; max: number }): [number, number] | undefined => (s ? [Math.floor(s.min), Math.ceil(s.max)] : undefined);

export function normalizeManifest(raw: RawManifest): Manifest {
  const layers: Manifest['layers'] = {};
  for (const [id, l] of Object.entries(raw.layers)) {
    layers[id] = {
      id, file: l.grid?.file ?? '', width: raw.grid.width, height: raw.grid.height,
      scale: l.grid?.scale ?? 1, offset: l.grid?.offset ?? 0, nodata: l.grid?.nodata ?? -32768,
      units: l.legend?.units ?? l.units, min: l.legend?.min ?? 0, max: l.legend?.max ?? 1, stops: l.legend?.stops, shown: id === 'he3' ? shownSpan(l.grid?.stats) : undefined,
      tiles: l.tiles?.url.replace(/\/\{z\}.*$/, ''), maxZoom: l.tiles?.maximumLevel, credit: l.source?.credit, sourceTitle: l.source?.title,
      placeholder: !!(l.model?.placeholder ?? l.source?.placeholder), samples: l.validation, lowBand: lowBandOf(l.legend),
      kind: l.kind === 'measured from orbit' ? 'orbit' : l.kind === 'modelled' ? 'modelled' : undefined, images: !!l.images?.length,
    };
  }
  return { version: String(raw.model ?? (layers.he3?.placeholder ? 'placeholder' : 'dev')), generated: raw.generated, layers, fine: fineOf(raw.he3_fine as RawFine | undefined) };
}

export function loadManifest(): Promise<Manifest> {
  manifestPromise ??= early(dataUrl(MANIFEST_URL)).then((r) => {
    if (!r.ok) throw new Error(`manifest ${r.status}`);
    return r.json();
  }).then(normalizeManifest);
  return manifestPromise;
}

export function loadGrid(layer: GridLayer): Promise<Int16Array> {
  let p = grids.get(layer.id);
  if (!layer.file) return Promise.reject(new Error(`no grid for ${layer.id}`));
  if (!p) {
    p = fetch(dataUrl(`${BASE}${layer.file}`))
      .then((r) => {
        if (!r.ok) throw new Error(`grid ${layer.id} ${r.status}`);
        return r.arrayBuffer();
      })
      .then((b) => new Int16Array(b));
    grids.set(layer.id, p);
  }
  return p;
}

function cellOf(layer: GridLayer, p: Point): [number, number] {
  const col = Math.min(layer.width - 1, Math.max(0, Math.floor(((p.lon + 180) / 360) * layer.width)));
  const row = Math.min(layer.height - 1, Math.max(0, Math.floor(((90 - p.lat) / 180) * layer.height)));
  return [row, col];
}

function decode(layer: GridLayer, raw: number): number | null {
  return raw === layer.nodata ? null : raw * layer.scale + layer.offset;
}

export function sample(layer: GridLayer, data: Int16Array, p: Point): number | null {
  const [row, col] = cellOf(layer, p);
  return decode(layer, data[row * layer.width + col]);
}

/** Area-weighted statistics inside a circle (radius in km) around a point. */
/** Area statistics; cells poleward of `maxAbsLat` are left out (and the centre fallback too). */
export function regionStats(layer: GridLayer, data: Int16Array, center: Point, radiusKm: number, maxAbsLat = 90): Stats | null {
  const degLat = (radiusKm / MOON_RADIUS_KM) * (180 / Math.PI);
  const rowSize = 180 / layer.height;
  const colSize = 360 / layer.width;
  const values: Array<[number, number]> = [];
  const latMin = Math.max(-90, center.lat - degLat - rowSize);
  const latMax = Math.min(90, center.lat + degLat + rowSize);
  const r0 = Math.floor(((90 - latMax) / 180) * layer.height);
  const r1 = Math.min(layer.height - 1, Math.ceil(((90 - latMin) / 180) * layer.height));
  for (let row = r0; row <= r1; row++) {
    const lat = 90 - (row + 0.5) * rowSize;
    const cos = Math.cos((lat * Math.PI) / 180);
    const degLon = cos < 1e-3 ? 360 : Math.min(360, degLat / cos + colSize);
    const cStart = Math.floor(((center.lon - degLon + 180) / 360) * layer.width);
    const cEnd = Math.ceil(((center.lon + degLon + 180) / 360) * layer.width);
    for (let c = cStart; c <= cEnd; c++) {
      const col = ((c % layer.width) + layer.width) % layer.width;
      const lon = -180 + (col + 0.5) * colSize;
      if (Math.abs(lat) > maxAbsLat || distanceKm(center, { lat, lon }) > radiusKm) continue;
      const v = decode(layer, data[row * layer.width + col]);
      if (v !== null) values.push([v, cos]);
    }
    if (degLon >= 360) break;
  }
  if (!values.length) {
    if (Math.abs(center.lat) > maxAbsLat) return null;
    const v = sample(layer, data, center);
    return v === null ? null : { mean: v, min: v, max: v, p10: v, p90: v, count: 1 };
  }
  values.sort((a, b) => a[0] - b[0]);
  const wsum = values.reduce((s, [, w]) => s + w, 0);
  const mean = values.reduce((s, [v, w]) => s + v * w, 0) / wsum;
  const pct = (q: number) => {
    let acc = 0;
    for (const [v, w] of values) { acc += w; if (acc >= q * wsum) return v; }
    return values[values.length - 1][0];
  };
  return { mean, min: values[0][0], max: values[values.length - 1][0], p10: pct(0.1), p90: pct(0.9), count: values.length };
}

/** Area-weighted share of cells in the circle whose value is at most `max` (e.g. slope under 10 deg). */
export function fractionAtMost(layer: GridLayer, data: Int16Array, center: Point, radiusKm: number, max: number): number | null {
  const degLat = (radiusKm / MOON_RADIUS_KM) * (180 / Math.PI);
  const rowSize = 180 / layer.height, colSize = 360 / layer.width;
  const r0 = Math.max(0, Math.floor(((90 - Math.min(90, center.lat + degLat + rowSize)) / 180) * layer.height));
  const r1 = Math.min(layer.height - 1, Math.ceil(((90 - Math.max(-90, center.lat - degLat - rowSize)) / 180) * layer.height));
  let ok = 0, all = 0;
  for (let row = r0; row <= r1; row++) {
    const lat = 90 - (row + 0.5) * rowSize;
    const cos = Math.cos((lat * Math.PI) / 180);
    const degLon = cos < 1e-3 ? 360 : Math.min(360, degLat / cos + colSize);
    const cStart = Math.floor(((center.lon - degLon + 180) / 360) * layer.width);
    const cEnd = Math.ceil(((center.lon + degLon + 180) / 360) * layer.width);
    for (let c = cStart; c <= cEnd; c++) {
      const col = ((c % layer.width) + layer.width) % layer.width;
      if (distanceKm(center, { lat, lon: -180 + (col + 0.5) * colSize }) > radiusKm) continue;
      const v = decode(layer, data[row * layer.width + col]);
      if (v === null) continue;
      all += cos; if (v <= max) ok += cos;
    }
    if (degLon >= 360) break;
  }
  if (!all) { const v = sample(layer, data, center); return v === null ? null : v <= max ? 1 : 0; }
  return ok / all;
}
