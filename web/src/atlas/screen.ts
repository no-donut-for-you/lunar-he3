import { distanceKm, MOON_RADIUS_KM } from './geo';
import { HE3_MAX_LAT } from './reading';
import type { GridLayer, Manifest, Point, Site } from './types';

type Grids = Record<string, Int16Array>;

/** What a cell must pass in Screen sites. Shared in the link as ?screen=slope,rocks,he3,near. */
export interface Criteria { slope: 5 | 10; rocks: number; he3: number; near: boolean }

export const DEFAULT_CRITERIA: Criteria = { slope: 10, rocks: 1, he3: 8, near: true };
export const ROCK_STEPS = [0.5, 1, 2, 5];
export const HE3_MAX_MIN = 14;
/** A cell passes the slope limit when at least this share of its 237 m pixels is at or under the chosen slope. */
export const FLAT_SHARE = 50;
/** Groups smaller than this many cells (about 170 km² at the equator) stay on the map but not in the list. */
export const MIN_CELLS = 3;
export const TOP_N = 10;

export function readCriteria(q: URLSearchParams): Criteria | null {
  const raw = q.get('screen');
  if (raw == null) return null;
  const [s, r, h, n] = raw.split(',').map(Number);
  return {
    slope: s === 5 ? 5 : 10,
    rocks: ROCK_STEPS.includes(r) ? r : DEFAULT_CRITERIA.rocks,
    he3: Number.isFinite(h) && h >= 0 && h <= HE3_MAX_MIN ? h : DEFAULT_CRITERIA.he3,
    near: n === undefined || Number.isNaN(n) ? DEFAULT_CRITERIA.near : n === 1,
  };
}

export function writeCriteria(q: URLSearchParams, c: Criteria) {
  q.set('screen', [c.slope, c.rocks, c.he3, c.near ? 1 : 0].join(','));
}

/** One ranked place: a named site when the cells fall inside one, else a connected patch of cells named by its richest cell. */
export interface ScreenGroup {
  key: string; site: Site | null; point: Point; cells: number; areaKm2: number;
  he3: number; low: number; high: number; rocks: number; flat: number; slopeMedian: number | null; regolith: number | null;
}

export interface ScreenResult { mask: Uint8Array; width: number; height: number; cells: number; areaKm2: number; groups: ScreenGroup[] }

export const SCREEN_GRIDS = ['he3', 'he3_low', 'he3_high', 'rocks', 'workable5', 'workable10', 'slope_median', 'regolith'];

const CELL_KM = (0.25 * Math.PI / 180) * MOON_RADIUS_KM;

/** Every cell below 70 degrees that passes the criteria, grouped and ranked by mean He-3 central. Null until the grids are in. */
export function screenCells(manifest: Manifest | null, grids: Grids, c: Criteria, sites: Site[]): ScreenResult | null {
  if (!manifest) return null;
  const flatId = c.slope === 5 ? 'workable5' : 'workable10';
  const need = ['he3', 'he3_low', 'he3_high', 'rocks', flatId];
  if (need.some((id) => !grids[id] || !manifest.layers[id])) return null;
  const L = manifest.layers.he3 as GridLayer;
  const { width: W, height: H } = L;
  const dec = (id: string) => {
    const l = manifest.layers[id], g = grids[id];
    return l && g ? (i: number) => (g[i] === l.nodata ? null : g[i] * l.scale + l.offset) : () => null;
  };
  const he3 = dec('he3'), low = dec('he3_low'), high = dec('he3_high'), rocks = dec('rocks'), flat = dec(flatId), med = dec('slope_median'), reg = dec('regolith');
  const mask = new Uint8Array(W * H);
  const r0 = Math.ceil((90 - HE3_MAX_LAT) * (H / 180)), r1 = Math.floor((90 + HE3_MAX_LAT) * (H / 180));
  let cells = 0, areaKm2 = 0;
  for (let row = r0; row < r1; row++) {
    for (let col = 0; col < W; col++) {
      const lon = -180 + (col + 0.5) * (360 / W);
      if (c.near && Math.abs(lon) > 90) continue;
      const i = row * W + col;
      const h = he3(i), r = rocks(i), fl = flat(i);
      if (h == null || r == null || fl == null || h < c.he3 || r > c.rocks || fl < FLAT_SHARE) continue;
      mask[i] = 1; cells++;
      areaKm2 += CELL_KM * CELL_KM * Math.cos(((90 - (row + 0.5) * (180 / H)) * Math.PI) / 180);
    }
  }
  const latOf = (row: number) => 90 - (row + 0.5) * (180 / H);
  const lonOf = (col: number) => -180 + (col + 0.5) * (360 / W);
  const eligible = sites.filter((s) => Math.abs(s.lat) <= HE3_MAX_LAT);
  // Each passing cell belongs to the smallest named place whose circle holds it, or to a patch of touching cells.
  const owner = new Int32Array(W * H).fill(-1);
  const bySite = new Map<string, number[]>();
  for (let i = 0; i < mask.length; i++) {
    if (!mask[i]) continue;
    const p = { lat: latOf(Math.floor(i / W)), lon: lonOf(i % W) };
    let best: Site | null = null;
    for (const s of eligible) if (distanceKm(p, s) <= s.radiusKm && (!best || s.radiusKm < best.radiusKm)) best = s;
    if (best) { owner[i] = -2; (bySite.get(best.id) ?? bySite.set(best.id, []).get(best.id)!).push(i); }
  }
  const patches: number[][] = [];
  for (let i = 0; i < mask.length; i++) {
    if (!mask[i] || owner[i] !== -1) continue;
    const patch: number[] = [];
    const stack = [i];
    owner[i] = patches.length;
    while (stack.length) {
      const k = stack.pop()!;
      patch.push(k);
      const row = Math.floor(k / W), col = k % W;
      for (let dr = -1; dr <= 1; dr++) for (let dc = -1; dc <= 1; dc++) {
        const rr = row + dr;
        if ((!dr && !dc) || rr < 0 || rr >= H) continue;
        const n = rr * W + ((col + dc + W) % W);
        if (mask[n] && owner[n] === -1) { owner[n] = patches.length; stack.push(n); }
      }
    }
    patches.push(patch);
  }
  const summarize = (key: string, site: Site | null, idx: number[]): ScreenGroup => {
    let w = 0, sh = 0, sl = 0, shi = 0, sr = 0, sf = 0, sm = 0, wm = 0, sg = 0, wg = 0, best = idx[0];
    for (const i of idx) {
      const a = Math.cos((latOf(Math.floor(i / W)) * Math.PI) / 180);
      w += a; sh += a * he3(i)!; sl += a * (low(i) ?? 0); shi += a * (high(i) ?? 0); sr += a * rocks(i)!; sf += a * flat(i)!;
      const m = med(i); if (m != null) { sm += a * m; wm += a; }
      const g = reg(i); if (g != null) { sg += a * g; wg += a; }
      if (he3(i)! > he3(best)!) best = i;
    }
    const point = site ? { lat: site.lat, lon: site.lon } : { lat: latOf(Math.floor(best / W)), lon: lonOf(best % W) };
    return {
      key, site, point, cells: idx.length, areaKm2: w * CELL_KM * CELL_KM,
      he3: sh / w, low: sl / w, high: shi / w, rocks: sr / w, flat: sf / w, slopeMedian: wm ? sm / wm : null, regolith: wg ? sg / wg : null,
    };
  };
  const groups = [
    ...[...bySite].map(([id, idx]) => summarize(id, eligible.find((s) => s.id === id)!, idx)),
    ...patches.map((idx, n) => summarize(`patch-${n}`, null, idx)),
  ].filter((g) => g.cells >= MIN_CELLS).sort((a, b) => b.he3 - a.he3 || b.areaKm2 - a.areaKm2);
  return { mask, width: W, height: H, cells, areaKm2, groups };
}

/** CSV of every ranked group, with the criteria and the model in the header. */
export function screenCsv(r: ScreenResult, c: Criteria, name: (g: ScreenGroup) => string, model: string): string {
  const q = (v: string) => (/[",\n]/.test(v) ? `"${v.replace(/"/g, '""')}"` : v);
  const n = (v: number | null, d = 3) => (v == null ? '' : String(Math.round(v * 10 ** d) / 10 ** d));
  const head = `# Helunar site screening, model ${model}. Criteria: at least ${FLAT_SHARE}% of each cell at most ${c.slope} deg, rock cover at most ${c.rocks}%, He-3 central at least ${c.he3} ppb${c.near ? ', near side only' : ''}; below 70 deg latitude; groups of at least ${MIN_CELLS} cells. Grid 0.25 deg: a screening aid, not a landing-site check. He-3 is a model estimate; slope and rocks are measured from orbit; regolith is modelled (Rajsic et al. 2026). Method: https://helunar.com/en/learn/method/ Licence: CC BY 4.0\n`;
  const rows = [['rank', 'place', 'lat', 'lon', 'cells', 'area_km2', 'he3_ppb', 'he3_low_ppb', 'he3_high_ppb', `flat_le_${c.slope}deg_pct`, 'slope_median_deg', 'rocks_pct', 'regolith_m']];
  r.groups.forEach((g, i) => rows.push([String(i + 1), name(g), g.point.lat.toFixed(3), g.point.lon.toFixed(3), String(g.cells), n(g.areaKm2, 0), n(g.he3), n(g.low), n(g.high), n(g.flat, 1), n(g.slopeMedian, 2), n(g.rocks), n(g.regolith, 2)]));
  return head + rows.map((x) => x.map(q).join(',')).join('\n') + '\n';
}
