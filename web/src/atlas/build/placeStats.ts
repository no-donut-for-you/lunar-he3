import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { normalizeManifest, regionStats } from '../grid';
import { percentileOf, readRegion } from '../reading';
import { summarize, type PlaceSummary } from '../summary';
import { groundOf, type Ground } from '../ground';
import { GROUND_GRIDS } from '../layers';
import { HE3_MAX_LAT } from '../reading';
import type { GridLayer, Manifest, PlaceValue, Site, Stats } from '../types';

/** Build-time reads of the published grids (Node only): the same area means the browser computes, without its 6 MB download. */
const DIR = join(process.cwd(), 'public', 'grids');
let cache: { manifest: Manifest; grids: Record<string, Int16Array> } | null = null;

function load() {
  if (cache) return cache;
  const manifest = normalizeManifest(JSON.parse(readFileSync(join(DIR, 'manifest.json'), 'utf8')));
  const grids: Record<string, Int16Array> = {};
  for (const id of ['he3', 'he3_low', 'he3_high', ...GROUND_GRIDS]) {
    const l = manifest.layers[id];
    if (!l?.file) continue;
    const b = readFileSync(join(DIR, l.file));
    grids[id] = new Int16Array(b.buffer.slice(b.byteOffset, b.byteOffset + b.byteLength));
  }
  cache = { manifest, grids };
  return cache;
}

/** The point grids the atlas reads at a pick (conditions and how sure), read once when a place page first asks. */
const POINT = ['he3_quality', 'tio2', 'feo', 'elevation', 'slope', 'temp_max', 'temp_min', 'illumination'];
function loadPoint() {
  const c = load();
  for (const id of POINT) {
    const l = c.manifest.layers[id];
    if (c.grids[id] || !l?.file) continue;
    const b = readFileSync(join(DIR, l.file));
    c.grids[id] = new Int16Array(b.buffer.slice(b.byteOffset, b.byteOffset + b.byteLength));
  }
  return c;
}

/** A named place as the atlas panel sees it (summary, percentile) plus its region statistics for the place page. */
export function placeSummary(s: Site): { sum: PlaceSummary; percentile: number | null; region: Record<string, Stats | null> } {
  const { manifest, grids } = loadPoint();
  const samples = manifest.layers.he3?.samples ?? [];
  const sum = summarize(manifest, grids, s, s, s.radiusKm, samples);
  const percentile = sum.he3 != null ? percentileOf(manifest, grids, 'he3', sum.he3) : null;
  return { sum, percentile, region: readRegion(manifest, grids, s, s.radiusKm) };
}

/** He-3 central, low and high as area means over each named place (polar cells left out, as on the map). */
export function placeValues(sites: Site[]): PlaceValue[] {
  const { manifest, grids } = load();
  const mean = (id: string, s: Site) => {
    const l = manifest.layers[id], g = grids[id];
    return l && g ? regionStats(l, g, s, s.radiusKm, HE3_MAX_LAT)?.mean ?? null : null;
  };
  return sites.map((s) => ({ id: s.id, he3: mean('he3', s), low: mean('he3_low', s), high: mean('he3_high', s) }));
}

/** The He-3 grids of an earlier release (data/release/<id>/grids, served at /downloads/<id>/grids), read once. */
const older = new Map<string, { manifest: Manifest; grids: Record<string, Int16Array> } | null>();
function loadRelease(id: string) {
  if (older.has(id)) return older.get(id)!;
  const dir = join(process.cwd(), 'public', 'downloads', id, 'grids');
  let hit: { manifest: Manifest; grids: Record<string, Int16Array> } | null = null;
  try {
    const manifest = normalizeManifest(JSON.parse(readFileSync(join(dir, 'manifest.json'), 'utf8')));
    const grids: Record<string, Int16Array> = {};
    for (const k of ['he3', 'he3_low', 'he3_high']) {
      const l = manifest.layers[k];
      if (!l?.file) continue;
      const b = readFileSync(join(dir, l.file));
      grids[k] = new Int16Array(b.buffer.slice(b.byteOffset, b.byteOffset + b.byteLength));
    }
    hit = { manifest, grids };
  } catch { hit = null; }
  older.set(id, hit);
  return hit;
}

/** He-3 central, low and high as area means over any circle (the scoreboard's "now" columns): the live grids, or those
 * of an earlier release (`release`, e.g. 'lha-1.2'); null values when that release is not on disk. */
export function circleValues(at: { lat: number; lon: number }, radiusKm: number, release?: string) {
  const src = release ? loadRelease(release) : load();
  if (!src) return { central: null, low: null, high: null };
  const { manifest, grids } = src;
  const mean = (id: string) => { const l = manifest.layers[id], g = grids[id]; return l && g ? regionStats(l, g, at, radiusKm, HE3_MAX_LAT)?.mean ?? null : null; };
  return { central: mean('he3'), low: mean('he3_low'), high: mean('he3_high') };
}

/** Area-weighted median of the He-3 map below 70 degrees: what a typical patch of soil reads. */
export function soilMedian(): number | null {
  const { manifest, grids } = load();
  const l: GridLayer | undefined = manifest.layers.he3, g = grids.he3;
  if (!l || !g) return null;
  const bins = new Float64Array(4096);
  let total = 0;
  for (let row = 0; row < l.height; row++) {
    const lat = 90 - (row + 0.5) * (180 / l.height);
    if (Math.abs(lat) > HE3_MAX_LAT) continue;
    const w = Math.cos((lat * Math.PI) / 180);
    for (let col = 0; col < l.width; col++) {
      const raw = g[row * l.width + col];
      if (raw === l.nodata) continue;
      bins[Math.max(0, Math.min(4095, Math.round((raw * l.scale + l.offset) * 100)))] += w;
      total += w;
    }
  }
  let acc = 0;
  for (let i = 0; i < bins.length; i++) { acc += bins[i]; if (acc >= total / 2) return i / 100; }
  return null;
}

export const modelDate = (): string | null => load().manifest.generated ?? null;

/** The grids manifest, normalized as the atlas reads it. */
export const gridManifest = (): Manifest => load().manifest;

/** Ground numbers of a named place (area means over its circle), the same as the atlas report. */
export function placeGround(s: Site): Ground | null {
  const { manifest, grids } = load();
  return groundOf(manifest, grids, s, s.radiusKm);
}
