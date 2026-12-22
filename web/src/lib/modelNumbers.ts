import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import sites from '@/data/sites.json';
import { placeValues } from '@/atlas/build/placeStats';
import type { Site } from '@/atlas/types';
import { manifest } from '@/story/legends';
import { formatTonnes } from '@/story/data';
import { mapStrings } from './typo';
import { numberFormat } from '@/lib/num';

/**
 * Build-time only. Every model number the copy quotes, read from the grids manifest (pipeline/build.py), so the story,
 * method, FAQ, glossary and UI strings never hold a hard-coded model value. Copy writes {{name}}; fillModel puts the
 * number in, in the reader's number format. Unknown names stay as written, so a typo shows on the page and in tests.
 */
type Num = number | null | undefined;
interface Lha12 { modelled: number; low: number; high: number; residualOldTruth?: number; residualNewTruth?: number }
interface Site13 {
  name: string; measured: number; measuredHigh?: number; measuredOld?: number; sigmaTruth?: number; modelled: number; low: number; high: number;
  altA?: number; tio2Map?: number; lha12?: Lha12;
}
interface Ce6 { central: number; low: number; high: number; productLow: number; productHigh: number; err: number; is: number }
interface Eval13 { losoRmse: number; coverage: string; coverageNoSigmaTruth: string; meanIS10: number; meanIS9Sites: number; ce6: Ce6; ce5: { central: number } }
interface Beta { beta: [number, number]; bWithin?: number; tau2?: number }
interface He3Entry {
  validation?: Site13[]; validationLoo?: Record<string, unknown>;
  fit?: { between: Beta; reml: Beta; pooled: Beta; siteOls: Beta; nFitSamples: number };
  inventory?: {
    tonnesTop3m: { low: number; central: number; high: number }; altATonnesTop3m: number; shareHighland: number;
    centralRangeOverRelations: [number, number]; byRelation: Record<string, { he3: number }>;
    leaveOneSiteOutCentralRange: { between: [number, number]; reml: [number, number] };
    floor: { floorPpb: number; lowAreaAtFloorShare: number; lowWithoutFloorTonnes: number; floorShareOfLow: number };
    noShortyGlass: { central: number; centralRangeOverRelations: [number, number] };
    medianPpb: Record<string, number>; overflow: { shareOfArea: number; aboveCentralPpb: number };
    previous: { he3_low: number; he3: number; he3_high: number };
  };
}
interface Previous { id: string; date: string; medianPpb: Record<string, number>; shareHighland: number; sites: Record<string, number> }
interface Fine { meanPpb?: Record<string, number>; consistency?: { candidate?: Record<string, number> } }
/** The dataset 1.3.2 cut (pipeline/cut_rule.py). */
interface Cut { dataset: string; stepPpb: number; windowDeg: number; polarTonnes: number; gapCells: number; gapTonnes: number; filledCellsBefore: number; highestLeftOutPpb: number; highestAroundPpb: number; centralTonnesBefore: number }
interface Model { model?: string; modelDate?: string; dataset?: string; he3UnconstrainedAboveLat?: number; previousModel?: Previous; he3_fine?: Fine; he3Model?: { tio2?: string; cut?: Cut } }

const SITE_KEYS: Record<string, string> = {
  'Apollo 11': 'a11', 'Apollo 12': 'a12', 'Apollo 14': 'a14', 'Apollo 15': 'a15', 'Apollo 16': 'a16', 'Apollo 17': 'a17',
  'Luna 16': 'l16', 'Luna 20': 'l20', 'Luna 24': 'l24', "Chang'e-5": 'ce5', "Chang'e-6": 'ce6',
};
const REGION_KEYS: Record<string, string> = { 'Mare Tranquillitatis': 'tranq', 'Western Oceanus Procellarum': 'proc', 'Far-side highlands': 'far' };
const RECOVERY = 0.69;          // overall recovery of the default scenario (methodology section 10)
const KG_PER_KM2 = 1e-9 * 1660 * 3 * 1e6; // kg of helium-3 per km2 to 3 m, for each ppb
/** Crawford (2015): 500 km2 a year of 20 ppb soil for a tenth of the world's electricity in 2040; the area at another grade, to the hundred. */
const fusionKm2 = (ppb: number) => Math.round((500 * 20) / ppb / 100) * 100;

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
  put('dataset', m.dataset, 's'); put('maxLat', m.he3UnconstrainedAboveLat, 'n0');
  const cut = m.he3Model?.cut;
  if (cut) {
    put('cut.t', cut.polarTonnes + cut.gapTonnes, 't'); put('cut.before', cut.centralTonnesBefore, 't');
    put('cut.cells', cut.gapCells, 'n0'); put('cut.filled', cut.filledCellsBefore, 'n0'); put('cut.kept', cut.filledCellsBefore - cut.gapCells, 'n0');
    put('cut.step', cut.stepPpb, 'n0'); put('cut.window', cut.windowDeg, 'n0'); put('cut.top', cut.highestLeftOutPpb); put('cut.around', cut.highestAroundPpb);
  }
  if (inv) {
    const t = inv.tonnesTop3m;
    put('t.central', t.central, 't'); put('t.low', t.low, 't'); put('t.high', t.high, 't'); put('t.altA', inv.altATonnesTop3m, 't');
    put('t.lowNoFloor', inv.floor.lowWithoutFloorTonnes, 't');
    put('t.rangeLo', inv.centralRangeOverRelations[0], 't'); put('t.rangeHi', inv.centralRangeOverRelations[1], 't');
    put('t.pooled', inv.byRelation.pooled?.he3, 't'); put('t.siteOls', inv.byRelation.siteOls?.he3, 't');
    const lso = inv.leaveOneSiteOutCentralRange;
    put('t.lsoLo', lso.between[0], 't'); put('t.lsoHi', lso.between[1], 't'); put('t.lsoRemlLo', lso.reml[0], 't'); put('t.lsoRemlHi', lso.reml[1], 't');
    put('t.shorty', inv.noShortyGlass.central, 't'); put('t.shortyHi', inv.noShortyGlass.centralRangeOverRelations[1], 't');
    put('floor', inv.floor.floorPpb, 'n2');
    put('floorShare', 100 * inv.floor.floorShareOfLow, 'n0'); put('floorArea', 100 * inv.floor.lowAreaAtFloorShare, 'n0');
    put('highland', 100 * inv.shareHighland, 'n0');
    for (const [name, v] of Object.entries(inv.medianPpb)) { const k = REGION_KEYS[name]; if (k) { put(`med.${k}`, v); put(`med.${k}0`, v, 'n0'); } }
    for (const name of ['Mare Tranquillitatis', 'Western Oceanus Procellarum']) {
      const v = inv.medianPpb[name], k = REGION_KEYS[name];
      if (v) { put(`kg.${k}`, v * KG_PER_KM2, 'n0'); put(`km2.${k}`, fusionKm2(v), 'n0'); }
    }
    const tranq = inv.medianPpb['Mare Tranquillitatis'];
    if (tranq) put('dig.tranq', Math.round(1 / (tranq * 1e-9 * RECOVERY) / 1e6 / 10) * 10, 'n0');
    put('over.share', 100 * inv.overflow.shareOfArea, 'sig1');
    put('p.t.central', inv.previous.he3, 't'); put('p.t.low', inv.previous.he3_low, 't'); put('p.t.high', inv.previous.he3_high, 't');
  }
  if (he3.fit) {
    const { between, reml, pooled, siteOls } = he3.fit;
    // Formula coefficients stay in the code-block notation (point decimals) in every language.
    put('fx.c0', between.beta[0], 'c3'); put('fx.c1', between.beta[1], 'c3');
    put('fx.r0', reml.beta[0], 'c3'); put('fx.r1', reml.beta[1], 'c3');
    put('fx.p0', pooled.beta[0], 'c3'); put('fx.p1', pooled.beta[1], 'c3');
    put('fx.o0', siteOls.beta[0], 'c3'); put('fx.o1', siteOls.beta[1], 'c3');
    put('fx.bw', between.bWithin, 'n2'); put('tau', Math.sqrt(between.tau2 ?? 0), 'n2');
    put('fitSoils', he3.fit.nFitSamples, 'n0');
  }
  const cal = (he3.validation ?? []).filter((s) => !(s as { independent?: boolean }).independent);
  // The error of a blind guess at each site: the mean of the other sites. The leave-one-site-out error is read against it.
  const sum = cal.reduce((a, s) => a + s.measured, 0);
  if (cal.length > 1) put('looGuess', Math.sqrt(cal.reduce((a, s) => a + ((sum - s.measured) / (cal.length - 1) - s.measured) ** 2, 0) / cal.length));
  put('fitN', cal.length, 'n0');
  put('fitSites', cal.filter((s) => s.name.startsWith('Apollo')).length, 'n0');
  for (const s of he3.validation ?? []) {
    const k = SITE_KEYS[s.name];
    if (!k) continue;
    put(`s.${k}.c`, s.modelled); put(`s.${k}.lo`, s.low); put(`s.${k}.hi`, s.high); put(`s.${k}.a`, s.altA); put(`s.${k}.ti`, s.tio2Map);
    put(`s.${k}.c2`, s.modelled, 'n2'); put(`s.${k}.ratio`, s.modelled / s.measured);
    put(`s.${k}.m`, s.measured, 'n2'); put(`s.${k}.old`, s.measuredOld, 'n1'); put(`s.${k}.sig`, s.sigmaTruth, 'n1');
    put(`e.${k}`, Math.abs(s.modelled - s.measured), 'n2');
    if (s.lha12) {
      put(`p.s.${k}.c`, s.lha12.modelled, 'n2'); put(`p.s.${k}.lo`, s.lha12.low); put(`p.s.${k}.hi`, s.lha12.high);
      put(`p.e.${k}`, s.lha12.residualNewTruth, 'sgn'); put(`p.eOld.${k}`, s.lha12.residualOldTruth, 'sgn');
    }
  }
  // Chang'e-5 against Chang'e-6, as one laboratory measured both and as the map reads them.
  const [ce5, ce6] = ["Chang'e-5", "Chang'e-6"].map((n) => (he3.validation ?? []).find((s) => s.name === n));
  if (ce5?.measuredHigh && ce6) { put('ce56.lab', ce5.measuredHigh / ce6.measured); put('ce56.map', ce5.modelled / ce6.modelled); }
  const loo = he3.validationLoo ?? {};
  const ev = loo[`${m.model} / 10 tests`] as Eval13 | undefined;
  const evFine = loo[`${m.model} fine / 10 tests`] as Eval13 | undefined;
  const ev12 = p && (loo[`${p.id} / 10 tests on T*v2`] as Eval13 | undefined);
  const evRf = p && (loo[`${p.id} form refit / 10 tests on T*v2`] as Eval13 | undefined);
  const frac = (k: string, s?: string) => { const [a, b] = (s ?? '').split('/'); put(k, a ? +a : null, 'n0'); put(`${k}N`, b ? +b : null, 'n0'); };
  if (ev) {
    frac('cov.cal', ev.coverage); frac('cov.ns', ev.coverageNoSigmaTruth);
    const [ci, cn] = ev.coverage.split('/').map(Number);
    put('cov.calPct', cn ? (100 * ci) / cn : null, 'n0');
    put('looB', ev.losoRmse, 'n2'); put('looB1', ev.losoRmse);
    put('score', ev.meanIS10, 'n2'); put('score9', ev.meanIS9Sites, 'n2');
    put('ce6.sLo', ev.ce6.low); put('ce6.sHi', ev.ce6.high); put('ce6.err', ev.ce6.err, 'sgn');
  }
  if (evFine) { put('scoreFine', evFine.meanIS10, 'n2'); put('score9Fine', evFine.meanIS9Sites, 'n2'); frac('cov.fineNs', evFine.coverageNoSigmaTruth); }
  if (ev12) { put('p.score', ev12.meanIS10, 'n2'); put('p.score9', ev12.meanIS9Sites, 'n2'); put('p.loo', ev12.losoRmse, 'n2'); put('p.ce6.err', ev12.ce6.err, 'sgn'); }
  if (evRf) { put('rf.score', evRf.meanIS10, 'n2'); put('rf.score9', evRf.meanIS9Sites, 'n2'); put('rf.loo', evRf.losoRmse, 'n2'); put('rf.score9Fine', evRf.meanIS9Sites, 'n2'); }
  if (ev && evRf) put('margin', evRf.meanIS10 - ev.meanIS10, 'n2');
  const shorty = (loo.noShortyGlass as Record<string, { meanIS10: number }> | undefined)?.[m.model ?? ''] ?? (loo.noShortyGlass as Record<string, { meanIS10: number }> | undefined)?.['C-MI'];
  if (shorty) put('shorty.score', shorty.meanIS10, 'n2');
  for (const [k, v] of Object.entries((loo.alternatives ?? {}) as Record<string, { losoRmse: number; meanIS10: number }>)) {
    const [, rel, prod] = k.match(/, (\w+) \/ (\w+)$/) ?? [];
    if (rel && prod === 'g4') { put(`alt.${rel}.score`, v.meanIS10, 'n2'); put(`alt.${rel}.loo`, v.losoRmse, 'n2'); }
    if (rel && prod === 'fine') put(`alt.${rel}.scoreFine`, v.meanIS10, 'n2');
  }
  const sig = (he3.validation ?? []).find((s) => s.name === "Chang'e-6")?.sigmaTruth;
  put('ce6.sig', sig, 'n2');
  if (p) {
    put('p.highland', 100 * p.shareHighland, 'n0');
    for (const [name, v] of Object.entries(p.medianPpb)) { const k = REGION_KEYS[name]; if (k) put(`p.med.${k}`, v); }
  }
  const tio2 = m.he3Model?.tio2 ?? '';
  put('sigT', +(tio2.match(/sigma_T ([\d.]+) wt% \(0\.25/)?.[1] ?? NaN), 'n2');
  put('sigTFine', +(tio2.match(/, ([\d.]+) wt% \(400 m/)?.[1] ?? NaN), 'n2');
  put('p.floor', (p as { floorPpb?: number } | undefined)?.floorPpb, 'n2');
  const fine = m.he3_fine;
  put('fine.mean', fine?.meanPpb?.he3_fine, 'n2');
  put('fine.share', fine?.consistency?.candidate?.['share|d|<0.5'] != null ? 100 * fine.consistency.candidate['share|d|<0.5'] : null, 'n1');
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
  const nf = (o: Intl.NumberFormatOptions) => numberFormat(code, o).format(v);
  switch (f) {
    case 't': return formatTonnes(v, code);
    case 'n0': return nf({ maximumFractionDigits: 0 });
    case 'n2': return nf({ minimumFractionDigits: 2, maximumFractionDigits: 2 });
    case 'c3': return v.toFixed(3);
    case 'sgn': return `${v > 0 ? '+' : v < 0 ? '-' : ''}${numberFormat(code, { minimumFractionDigits: 2, maximumFractionDigits: 2 }).format(Math.abs(v))}`;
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
export const fillDeep = <T>(x: T, code: string): T => mapStrings(x, (s) => fillModel(s, code));

/** Tokens left unresolved in a text (for tests). */
export const unresolved = (s: string) => [...s.matchAll(TOKEN)].map((m) => m[1]);
