import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import sites from '@/data/sites.json';
import { placeValues } from '@/atlas/build/placeStats';
import type { Site } from '@/atlas/types';
import { manifest } from '@/story/legends';
import { formatTonnes } from '@/story/data';

/**
 * Build-time only. Every model number the copy quotes, read from the grids manifest (pipeline/build.py), so the story,
 * method, FAQ, glossary and UI strings never hold a hard-coded model value. Copy writes {{name}}; fillModel puts the
 * number in, in the reader's number format. Unknown names stay as written, so a typo shows on the page and in tests.
 */
type Num = number | null | undefined;
interface Site11 { name: string; measured: number; modelled: number; low: number; high: number; altA?: number; tio2Map?: number; counterfactual?: { modelled: number; shareOfMissFromTio2: number | null } }
interface LooEval { coverage: string; coverageCalibrationLoo: string; coverageIndependent: string; meanIntervalScore: number }
interface Fit { coef: number[]; r2: number; rmse: number; looRmse: number }
interface He3Entry {
  validation?: Site11[]; validationLoo?: Record<string, LooEval>; rangeWidenPpb?: number;
  fit?: { A: Fit; B: Fit; n: number };
  inventory?: {
    tonnesTop3m: { low: number; central: number; high: number }; altATonnesTop3m: number; shareHighland: number;
    floor: { floorPpb: number; lowAreaAtFloorShare: number; lowWithoutFloorTonnes: number; floorShareOfLow: number; alternative: { floorPpb: number; lowTonnesTop3m: number } };
    interceptSensitivity: { tonnesTop3m: [number, number] }; medianPpb: Record<string, number>;
    overflow: { shareOfArea: number; maxPpb: number; maxAt: [number, number] };
  };
}
interface Previous {
  id: string; date: string; rangeWidenPpb: number; looRmseCentral: number;
  tonnesTop3m: { low: number; central: number; high: number }; tonnesTop3mBelow70: { low: number; central: number; high: number };
  medianPpb: Record<string, number>; shareHighland: number; interceptSensitivity: [number, number]; sites: Record<string, number>;
  intervalScore: Record<string, number>; coverage: Record<string, string>;
}
interface Model { model?: string; modelDate?: string; previousModel?: Previous; he3Model?: { fRef?: number; floorPpb?: number; floorAlternativePpb?: number } }

const SITE_KEYS: Record<string, string> = {
  'Apollo 11': 'a11', 'Apollo 12': 'a12', 'Apollo 14': 'a14', 'Apollo 15': 'a15', 'Apollo 16': 'a16', 'Apollo 17': 'a17',
  'Luna 16': 'l16', 'Luna 20': 'l20', 'Luna 24': 'l24', "Chang'e-5": 'ce5', "Chang'e-6": 'ce6',
};
const REGION_KEYS: Record<string, string> = { 'Mare Tranquillitatis': 'tranq', 'Western Oceanus Procellarum': 'proc', 'Far-side highlands': 'far' };
const RECOVERY = 0.69;          // overall recovery of the default scenario (methodology section 10)

/** Raw numbers and texts (not yet formatted) under their token names. */
function raw(): Record<string, [Num | string, string]> {
  const m = manifest() as ReturnType<typeof manifest> & Model;
  const he3 = (m.layers?.he3 ?? {}) as He3Entry;
  const inv = he3.inventory;
  const p = m.previousModel;
  const out: Record<string, [Num | string, string]> = {};
  const put = (k: string, v: Num | string, f = 'n1') => { out[k] = [v, f]; };
  put('model', m.model, 's'); put('modelDate', m.modelDate, 'date');
  put('prevModel', p?.id, 's'); put('prevDate', p?.date, 'date');
  if (inv) {
    const t = inv.tonnesTop3m;
    put('t.central', t.central, 't'); put('t.low', t.low, 't'); put('t.high', t.high, 't'); put('t.altA', inv.altATonnesTop3m, 't');
    put('t.lowFloorAlt', inv.floor.alternative.lowTonnesTop3m, 't'); put('t.lowNoFloor', inv.floor.lowWithoutFloorTonnes, 't');
    put('t.icptLow', inv.interceptSensitivity.tonnesTop3m[0], 't'); put('t.icptHigh', inv.interceptSensitivity.tonnesTop3m[1], 't');
    put('floor', inv.floor.floorPpb, 'n2'); put('floorAlt', inv.floor.alternative.floorPpb, 'n2');
    put('floorShare', 100 * inv.floor.floorShareOfLow, 'n0'); put('floorArea', 100 * inv.floor.lowAreaAtFloorShare, 'n0');
    put('highland', 100 * inv.shareHighland, 'n0');
    for (const [name, v] of Object.entries(inv.medianPpb)) { const k = REGION_KEYS[name]; if (k) { put(`med.${k}`, v); put(`med.${k}0`, v, 'n0'); } }
    const tranq = inv.medianPpb['Mare Tranquillitatis'];
    if (tranq) put('kg.tranq', tranq * 1e-9 * 1660 * 3 * 1e6, 'n0');
    if (tranq) put('dig.tranq', Math.round(1 / (tranq * 1e-9 * RECOVERY) / 1e6 / 10) * 10, 'n0');
    put('over.share', 100 * inv.overflow.shareOfArea, 'sig1'); put('over.max', inv.overflow.maxPpb, 'n0');
    put('over.lat', inv.overflow.maxAt[0], 'lat'); put('over.lon', inv.overflow.maxAt[1], 'lon');
  }
  if (he3.fit) {
    const { A, B } = he3.fit;
    put('w', he3.rangeWidenPpb, 'n2'); put('w1', he3.rangeWidenPpb);
    put('looB', B.looRmse, 'n2'); put('looB1', B.looRmse); put('looA', A.looRmse, 'n2'); put('looA1', A.looRmse);
    put('r2B', B.r2, 'n2'); put('rmseB', B.rmse, 'n2'); put('r2A', A.r2, 'n2'); put('rmseA', A.rmse, 'n2');
    put('fitN', he3.fit.n, 'n0');
    // Formula coefficients stay in the code-block notation (point decimals) in every language.
    put('fx.B0', B.coef[0], 'c3'); put('fx.B1', B.coef[1], 'c3'); put('fx.A0', A.coef[0], 'c3'); put('fx.A1', A.coef[1], 'c3');
    put('fx.fRef', m.he3Model?.fRef ?? null, 'c3');
  }
  for (const s of he3.validation ?? []) {
    const k = SITE_KEYS[s.name];
    if (!k) continue;
    put(`s.${k}.c`, s.modelled); put(`s.${k}.lo`, s.low); put(`s.${k}.hi`, s.high); put(`s.${k}.a`, s.altA); put(`s.${k}.ti`, s.tio2Map);
    put(`s.${k}.hi2`, s.high, 'n2'); put(`s.${k}.ratio`, s.modelled / s.measured);
    put(`e.${k}`, Math.abs(s.modelled - s.measured));
    if (s.counterfactual) { put(`s.${k}.cf`, s.counterfactual.modelled); put(`s.${k}.cfShare`, 100 * (s.counterfactual.shareOfMissFromTio2 ?? 0), 'n0'); }
  }
  const loo = he3.validationLoo;
  const ev = loo?.[`${m.model} / 11 tests`], ev12 = loo?.[`${m.model} / 12 tests`];
  const prev11 = p && loo?.[`${p.id} / 11 tests`], prev12 = p && loo?.[`${p.id} / 12 tests`];
  const frac = (k: string, s?: string) => { const [a, b] = (s ?? '').split('/'); put(k, a ? +a : null, 'n0'); put(`${k}N`, b ? +b : null, 'n0'); };
  if (ev && ev12) {
    frac('cov.cal', ev.coverageCalibrationLoo); frac('cov.ind', ev.coverageIndependent); frac('cov.all', ev.coverage);
    const [ci, cn] = ev.coverageCalibrationLoo.split('/').map(Number);
    put('cov.calPct', cn ? (100 * ci) / cn : null, 'n0');
    frac('cov12.ind', ev12.coverageIndependent); frac('cov12.all', ev12.coverage);
    put('score', ev.meanIntervalScore, 'n2'); put('score12', ev12.meanIntervalScore, 'n2');
  }
  if (prev11 && prev12) { put('p.score', prev11.meanIntervalScore, 'n2'); put('p.score12', prev12.meanIntervalScore, 'n2'); }
  if (p) {
    put('p.t.central', p.tonnesTop3m.central, 't'); put('p.t.low', p.tonnesTop3m.low, 't'); put('p.t.high', p.tonnesTop3m.high, 't');
    put('p.t70.central', p.tonnesTop3mBelow70.central, 't'); put('p.t70.low', p.tonnesTop3mBelow70.low, 't'); put('p.t70.high', p.tonnesTop3mBelow70.high, 't');
    put('p.w', p.rangeWidenPpb, 'n2'); put('p.loo1', p.looRmseCentral); put('p.highland', 100 * p.shareHighland, 'n0');
    put('p.t.icptLow', p.interceptSensitivity[0], 't'); put('p.t.icptHigh', p.interceptSensitivity[1], 't');
    for (const [name, v] of Object.entries(p.medianPpb)) { const k = REGION_KEYS[name]; if (k) put(`p.med.${k}`, v); }
    for (const [name, v] of Object.entries(p.sites)) { const k = SITE_KEYS[name]; if (k) put(`p.s.${k}.c`, v); }
    frac('p.cov.cal', p.coverage.calibrationLoo); frac('p.cov.ind', p.coverage.independent11);
  }
  for (const v of placeValues(sites as Site[])) if (v.he3 != null) put(`place.${v.id}`, v.he3);
  put('a11.cell', gridCell('he3', 0.674, 23.473));
  return out;
}

/** The single 0.25 deg cell of a published grid that holds a point (what a GIS reads from the GeoTIFF). */
function gridCell(id: string, lat: number, lon: number): number | null {
  const l = (manifest().layers?.[id] ?? {}) as { grid?: { file: string; scale: number; offset: number; nodata: number } };
  if (!l.grid) return null;
  try {
    const b = readFileSync(join(process.cwd(), 'public', 'grids', l.grid.file));
    const raw = b.readInt16LE(2 * (Math.floor((90 - lat) * 4) * 1440 + (Math.floor((lon + 180) * 4) % 1440)));
    return raw === l.grid.nodata ? null : raw * l.grid.scale + l.grid.offset;
  } catch { return null; }
}

let cache: Record<string, [Num | string, string]> | null = null;
const filled = new Map<string, Record<string, string>>();

function fmt(code: string, v: Num | string, f: string): string {
  if (v == null || (typeof v === 'number' && !Number.isFinite(v))) return '';
  if (typeof v === 'string') {
    if (f !== 'date') return v;
    const d = new Date(`${v}T00:00:00Z`);
    return Number.isNaN(d.getTime()) ? v : new Intl.DateTimeFormat(code, { dateStyle: 'long', timeZone: 'UTC' }).format(d);
  }
  const nf = (o: Intl.NumberFormatOptions) => new Intl.NumberFormat(code, o).format(v);
  switch (f) {
    case 't': return formatTonnes(v, code);
    case 'n0': return nf({ maximumFractionDigits: 0 });
    case 'n2': return nf({ minimumFractionDigits: 2, maximumFractionDigits: 2 });
    case 'c3': return v.toFixed(3);
    case 'sig1': return nf({ maximumSignificantDigits: 1 });
    case 'lat': return `${Math.round(Math.abs(v))}° ${v < 0 ? 'S' : 'N'}`;
    case 'lon': return `${Math.round(Math.abs(v))}° ${v < 0 ? 'W' : 'E'}`;
    default: return nf({ minimumFractionDigits: 1, maximumFractionDigits: 1 });
  }
}

/** Every token, formatted for a locale (BCP 47 code). */
export function modelVars(code: string): Record<string, string> {
  const hit = filled.get(code);
  if (hit) return hit;
  cache ??= raw();
  const out = Object.fromEntries(Object.entries(cache).map(([k, [v, f]]) => [k, fmt(code, v, f)]));
  filled.set(code, out);
  return out;
}

const TOKEN = /\{\{\s*([\w.]+)\s*\}\}/g;

const fillWith = (s: string, code: string) => {
  const v = modelVars(code);
  return s.replace(TOKEN, (whole, k: string) => v[k] || whole);
};

/** Replaces {{name}} with the model number in the locale's format; code blocks keep the decimal point. */
export function fillModel(s: string, code: string): string {
  if (!s.includes('{{')) return s;
  return s
    .split(/(<pre[\s>][\s\S]*?<\/pre>)/)
    .map((part) => fillWith(part, part.startsWith('<pre') ? 'en' : code))
    .join('');
}

/** The same, through every string of a parsed doc or dictionary. */
export function fillDeep<T>(x: T, code: string): T {
  if (typeof x === 'string') return fillModel(x, code) as T;
  if (Array.isArray(x)) return x.map((y) => fillDeep(y, code)) as T;
  if (x && typeof x === 'object' && !(x instanceof Date)) return Object.fromEntries(Object.entries(x).map(([k, y]) => [k, fillDeep(y, code)])) as T;
  return x;
}

/** Tokens left unresolved in a text (for tests). */
export const unresolved = (s: string) => [...s.matchAll(TOKEN)].map((m) => m[1]);
