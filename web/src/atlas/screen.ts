import { distanceKm, MOON_RADIUS_KM } from './geo';
import { HE3_MAX_LAT } from './reading';
import type { GridLayer, Manifest, Point, Site } from './types';

type Grids = Record<string, Int16Array>;

/** What a cell must pass in Screen sites. Shared in the link as ?screen=slope,rocks,he3,near. */
export interface Criteria { slope: 5 | 10; rocks: number; he3: number; near: boolean }

export const DEFAULT_CRITERIA: Criteria = { slope: 10, rocks: 1, he3: 8, near: true };
export const ROCK_STEPS = [0.5, 1, 2, 5];
/** Top of the helium-3 limit: the richest cell of the map holds just under 13 ppb. */
export const HE3_MAX_MIN = 12;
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

/** One ranked place: a named site when the cells fall inside one, else the passing cells of one block of about 50 km, named by its richest cell. */
export interface ScreenGroup {
  key: string; site: Site | null; point: Point; cells: number; areaKm2: number;
  he3: number; low: number; high: number; rocks: number; flat: number; slopeMedian: number | null;
  /** Null when no cell is within REGOLITH_MAX_KM of a measured crater (regolithFar then says why). */
  regolith: number | null; regolithFar: boolean; tio2: number | null; tempMin: number | null;
  /** Level 1, 2, ...: places in one level have overlapping ranges, so the model cannot order them. */
  tier: number;
}

export interface ScreenResult { mask: Uint8Array; width: number; height: number; cells: number; areaKm2: number; groups: ScreenGroup[] }

/** Grids the screen reads beyond the He-3 and ground sets (TiO2 and the Diviner night minimum, shown per place). */
export const SCREEN_EXTRA = ['tio2', 'temp_min'];
/** Unnamed cells are grouped in blocks of this many 0.25 deg cells a side (1.75 deg, about 53 km at the equator). */
export const BLOCK_CELLS = 7;
/** Regolith depth is left out where its nearest crater-based estimate is farther than this. */
export const REGOLITH_MAX_KM = 200;

const CELL_KM = (0.25 * Math.PI / 180) * MOON_RADIUS_KM;

/** Ranked by the low end of the range (central, then area, break ties); a new level starts where a place's high end is below the level leader's low end. */
export function rankGroups(groups: ScreenGroup[]): ScreenGroup[] {
  const out = [...groups].sort((a, b) => b.low - a.low || b.he3 - a.he3 || b.areaKm2 - a.areaKm2);
  let tier = 0, leader: ScreenGroup | null = null;
  for (const g of out) {
    if (!leader || g.high < leader.low) { tier++; leader = g; }
    g.tier = tier;
  }
  return out;
}

/** Every cell of the He-3 map whose He-3 central reaches the limit and that passes the ground limits, grouped and ranked. Null until the grids are in. */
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
  const he3 = dec('he3'), low = dec('he3_low'), high = dec('he3_high'), rocks = dec('rocks'), flat = dec(flatId), med = dec('slope_median');
  const reg = dec('regolith'), regNear = dec('regolith_nearest'), tio2 = dec('tio2'), tmin = dec('temp_min');
  const mask = new Uint8Array(W * H);
  const r0 = Math.ceil((90 - HE3_MAX_LAT) * (H / 180)), r1 = Math.floor((90 + HE3_MAX_LAT) * (H / 180));
  const latOf = (row: number) => 90 - (row + 0.5) * (180 / H);
  const lonOf = (col: number) => -180 + (col + 0.5) * (360 / W);
  let cells = 0, areaKm2 = 0;
  for (let row = r0; row < r1; row++) {
    for (let col = 0; col < W; col++) {
      if (c.near && Math.abs(lonOf(col)) > 90) continue;
      const i = row * W + col;
      const h = he3(i), r = rocks(i), fl = flat(i);
      if (h == null || r == null || fl == null || h < c.he3 || r > c.rocks || fl < FLAT_SHARE) continue;
      mask[i] = 1; cells++;
      areaKm2 += CELL_KM * CELL_KM * Math.cos((latOf(row) * Math.PI) / 180);
    }
  }
  const eligible = sites.filter((s) => Math.abs(s.lat) <= HE3_MAX_LAT);
  // Each passing cell belongs to the smallest named place whose circle holds it, else to its 50 km block.
  const buckets = new Map<string, { site: Site | null; idx: number[] }>();
  for (let i = 0; i < mask.length; i++) {
    if (!mask[i]) continue;
    const row = Math.floor(i / W), col = i % W, p = { lat: latOf(row), lon: lonOf(col) };
    let best: Site | null = null;
    for (const s of eligible) if (distanceKm(p, s) <= s.radiusKm && (!best || s.radiusKm < best.radiusKm)) best = s;
    const key = best ? best.id : `block-${Math.floor(row / BLOCK_CELLS)}-${Math.floor(col / BLOCK_CELLS)}`;
    (buckets.get(key) ?? buckets.set(key, { site: best, idx: [] }).get(key)!).idx.push(i);
  }
  const mean = () => { let s = 0, w = 0; return { add: (v: number | null, a: number) => { if (v != null) { s += a * v; w += a; } }, get: () => (w ? s / w : null) }; };
  const summarize = (key: string, site: Site | null, idx: number[]): ScreenGroup => {
    const m = { he3: mean(), low: mean(), high: mean(), rocks: mean(), flat: mean(), med: mean(), reg: mean(), ti: mean(), tmin: mean() };
    let w = 0, best = idx[0], regSeen = false;
    for (const i of idx) {
      const a = Math.cos((latOf(Math.floor(i / W)) * Math.PI) / 180);
      w += a;
      m.he3.add(he3(i), a); m.low.add(low(i) ?? 0, a); m.high.add(high(i) ?? 0, a); m.rocks.add(rocks(i), a); m.flat.add(flat(i), a);
      m.med.add(med(i), a); m.ti.add(tio2(i), a); m.tmin.add(tmin(i), a);
      const g = reg(i), d = regNear(i);
      if (g != null) { regSeen = true; if (d == null || d <= REGOLITH_MAX_KM) m.reg.add(g, a); }
      if (he3(i)! > he3(best)!) best = i;
    }
    const point = site ? { lat: site.lat, lon: site.lon } : { lat: latOf(Math.floor(best / W)), lon: lonOf(best % W) };
    const regolith = m.reg.get();
    return {
      key, site, point, cells: idx.length, areaKm2: w * CELL_KM * CELL_KM,
      he3: m.he3.get()!, low: m.low.get()!, high: m.high.get()!, rocks: m.rocks.get()!, flat: m.flat.get()!, slopeMedian: m.med.get(),
      regolith, regolithFar: regolith == null && regSeen, tio2: m.ti.get(), tempMin: m.tmin.get(), tier: 0,
    };
  };
  const groups = rankGroups([...buckets].map(([key, b]) => summarize(key, b.site, b.idx)).filter((g) => g.cells >= MIN_CELLS));
  return { mask, width: W, height: H, cells, areaKm2, groups };
}

/** CSV of every ranked group. The criteria, model and licence sit in a last "notes" column of the first row, so pandas and spreadsheets read it with default settings. */
export function screenCsv(r: ScreenResult, c: Criteria, name: (g: ScreenGroup) => string, model: string): string {
  const q = (v: string) => (/[",\n]/.test(v) ? `"${v.replace(/"/g, '""')}"` : v);
  const n = (v: number | null, d = 3) => (v == null ? '' : String(Math.round(v * 10 ** d) / 10 ** d));
  const notes = `Helunar site screening, model ${model}. Criteria: at least ${FLAT_SHARE}% of each cell at most ${c.slope} deg, rock cover at most ${c.rocks}%, He-3 central at least ${c.he3} ppb${c.near ? ', near side only' : ''}; below ${HE3_MAX_LAT} deg latitude; unnamed cells grouped in blocks of ${BLOCK_CELLS} x ${BLOCK_CELLS} cells (about 50 km); groups of at least ${MIN_CELLS} cells. Ranked by the low end of the He-3 range; places in one tier have overlapping ranges and the model cannot order them. Regolith left blank where the nearest crater-based estimate is over ${REGOLITH_MAX_KM} km away. Grid 0.25 deg: a screening aid, not a landing-site check. He-3 is a model estimate; slope, rocks, TiO2 and night temperature are measured from orbit; regolith is modelled (Rajsic et al. 2026). Method: https://helunar.com/en/learn/method/ Licence: CC BY 4.0`;
  const rows = [['rank', 'tier', 'place', 'lat', 'lon', 'cells', 'area_km2', 'he3_low_ppb', 'he3_ppb', 'he3_high_ppb', `flat_le_${c.slope}deg_pct`, 'slope_median_deg', 'rocks_pct', 'regolith_m', 'tio2_wt_pct', 'temp_min_k', 'notes']];
  r.groups.forEach((g, i) => rows.push([String(i + 1), String(g.tier), name(g), g.point.lat.toFixed(3), g.point.lon.toFixed(3), String(g.cells), n(g.areaKm2, 0), n(g.low), n(g.he3), n(g.high), n(g.flat, 1), n(g.slopeMedian, 2), n(g.rocks), n(g.regolith, 2), n(g.tio2, 2), n(g.tempMin, 0), i ? '' : notes]));
  return rows.map((x) => x.map(q).join(',')).join('\n') + '\n';
}
