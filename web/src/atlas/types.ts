export type LayerId = 'he3' | 'tio2' | 'omat' | 'elevation' | 'slope' | 'temperature' | 'illumination' | 'basemap'
  | 'workable10' | 'workable5' | 'slope_median' | 'rocks' | 'regolith';

/** What kind of number a layer holds (manifest `kind`): seen from orbit, or a model between points. */
export type LayerKind = 'orbit' | 'modelled';

export interface ColorStop { value: number; color: string }

/** One entry of /grids/manifest.json (written by the pipeline). */
export interface GridLayer {
  id: string;
  file: string;
  width: number;
  height: number;
  scale: number;
  offset: number;
  nodata: number;
  units: string;
  min: number;
  max: number;
  /** He-3 layer only: the values the map really holds, rounded outwards, so the legend shows no colour that is nowhere on it. */
  shown?: [number, number];
  stops?: ColorStop[];
  tiles?: string;
  maxZoom?: number;
  credit?: string;
  sourceTitle?: string;
  placeholder?: boolean;
  kind?: LayerKind;
  /** A whole-globe image exists (data/images/<id>_{1024,2048}.webp), so the light globe can draw the layer. */
  images?: boolean;
  /** He-3 layer only: soil samples with a measured value (calibration sites and independent checks). */
  samples?: Sample[];
  /** He-3 layer only: values below `below` are left clear in the tiles; the client washes them with a faint tint at `alpha`. */
  lowBand?: { below: number; alpha: number };
}

export interface Rect { west: number; south: number; east: number; north: number }

/** The near-side He-3 product (manifest he3_fine): the current model with titanium at its native ~400 m, tiles only (no grid yet). */
export interface FineProduct { url: string; minZoom: number; maxZoom: number; rect: Rect; meters: number }

export interface Manifest {
  version: string;
  generated?: string;
  layers: Record<string, GridLayer>;
  fine?: FineProduct;
}

export interface Point { lat: number; lon: number }

export interface Site extends Point {
  id: string;
  kind: 'mare' | 'highland' | 'polar' | 'landing';
  radiusKm: number;
  /** Name of the returned soil sample measured here (manifest he3.validation), if any. */
  sample?: string;
}

export interface Mission extends Point {
  id: string;
  name: string;
  agency: string;
  year: string;
  status: 'landed' | 'planned' | 'crashed';
}

export interface Stats { mean: number; min: number; max: number; p10: number; p90: number; count: number }

/** He-3 area mean of a named place, computed at build time from the published grids (atlas/build/placeStats.ts). */
export interface PlaceValue { id: string; he3: number | null; low: number | null; high: number | null }

/** A soil sample with a measured He-3 value (manifest he3.validation). Chang'e-5 carries its measured span. */
export interface Sample extends Point { name: string; measured: number; measuredLow?: number; measuredHigh?: number }

/** Build-time facts for the atlas: place values, the soil median of the map and the model date. */
export interface AtlasFacts {
  places: PlaceValue[]; median: number | null; generated: string | null; gridsHref: string; gridsBytes: number | null;
  /** Which he3_fine tiles exist (atlas/build/fineTiles.ts): all-clear highland tiles were not written, so the globe never asks for them. */
  fineTiles?: FineTiles;
  /** Content version per tile set (atlas/build/tileVersions.ts), added to tile URLs as `?v=`. */
  tileVersions?: Record<string, string>;
  /** Content version per grid cut into blocks (atlas/build/gridBlocks.ts), part of the block URLs. */
  blockVersions?: Record<string, string>;
  /** Content version of the data files (atlas/build/dataVersion.ts), the `?v=` of every data URL. */
  dataVersion?: string;
}

/** Per zoom, a base64 bitmap over the tiles the fine rectangle touches (row-major, x fastest). */
export type FineTiles = Record<string, string>;
