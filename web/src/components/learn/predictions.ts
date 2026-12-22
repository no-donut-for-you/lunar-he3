import { createHash } from 'node:crypto';
import data from '@/data/predictions.json';
import lha13 from '@/data/predictions-lha-1.3.json';
import rules from '@/data/scoring-rules.json';
import { manifest } from '@/story/legends';

/**
 * One returned soil, scored against what the map would have said without it. `inside` is null when the site is not
 * scored: one site with two published values that disagree (Chang'e-5) counts once and waits for a third measurement.
 */
export interface ScoreRow {
  name: string; test: 'loo' | 'independent'; central: number; low: number; high: number;
  measured: number; measured2?: number; source?: string; source2?: string; inside: boolean | null;
}

/** The one counting rule for a scored value: inside the range, ends included. A range that only overlaps a spread is not a hit. */
export const isInside = (r: { low: number; high: number }, v: number) => r.low <= v && v <= r.high;

interface V {
  name: string; measured: number; measuredHigh?: number; tio2Map: number; fn: number; modelled: number; low: number; high: number;
  independent?: boolean; authors?: string; year?: number; source?: string; measuredSource?: string; measuredHighSource?: string;
}

const validation = () => ((manifest().layers?.he3 as { validation?: V[] } | undefined)?.validation ?? []);

/** One leave-one-site-out row of the release test: the measured bulk-soil mean (truth), the predicted central and the
 * published band (productLow, productHigh); low/high are the scoring interval, widened by the measurement's sigma. */
interface LooRow { site: string; truth: number; central: number; productLow: number; productHigh: number }
const nested = () => {
  const m = manifest() as { model?: string; layers?: { he3?: { validationLoo?: Record<string, { rows?: LooRow[] }> } } };
  return m.layers?.he3?.validationLoo?.[`${m.model} / 10 tests`]?.rows ?? [];
};

/**
 * Leave-one-site-out predictions at the nine landing sites, as the pipeline computed them for the published model
 * (manifest he3.validationLoo, the test that decided the release): each site predicted by a fit without it,
 * coefficients and range widths refitted. Scored here, like every entry, against the published band.
 */
export function looRows(): ScoreRow[] {
  const names = new Set(validation().filter((s) => !s.independent).map((s) => s.name));
  return nested().filter((r) => names.has(r.site)).map((r) => {
    const band = { low: r.productLow, high: r.productHigh };
    return { name: r.site, test: 'loo' as const, central: r.central, ...band, measured: r.truth, inside: isInside(band, r.truth) };
  });
}

const shortRef = (text = '', year?: number) => `${text.match(/^([^,\s]+),/)?.[1] ?? ''} ${text.match(/\((\d{4})\)/)?.[1] ?? year ?? ''}`.trim();

/** Chang'e-5 and Chang'e-6, not in the fit: one row per site. Two published values that disagree are not scored. */
export function independentRows(): ScoreRow[] {
  return validation().filter((s) => s.independent).map((s) => {
    const two = s.measuredHigh != null && s.measuredHigh !== s.measured;
    const base = { name: s.name, test: 'independent' as const, central: s.modelled, low: s.low, high: s.high, measured: s.measured, source: shortRef(s.authors ?? s.measuredSource ?? s.source, s.year) };
    return two ? { ...base, measured2: s.measuredHigh, source2: shortRef(s.measuredHighSource), inside: null } : { ...base, inside: isInside(s, s.measured) };
  });
}

/** Rows that carry a score (not the unscored ones). */
export const scored = (rows: ScoreRow[]) => rows.filter((r) => r.inside !== null);

export const rmse = (rows: ScoreRow[]) => Math.sqrt(rows.reduce((s, r) => s + (r.central - r.measured) ** 2, 0) / (rows.length || 1));

export type Prediction = (typeof data.predictions)[number];
/** Entries whose name describes the mission: said in the page's language (predict.mission.<id>; the English is the registered text). */
export const DESCRIBED = ['griffin1', 'prospect', 'msolo'];
/** The list of missions, as first registered. */
export const registered = data;
/** The frozen sets, oldest first, each served at /<file> and never edited: a new model adds a set and replaces none. */
export const frozenSets = [
  { file: 'predictions.json', model: data.model, registered: data.registered, data },
  { file: 'predictions-lha-1.3.json', model: lha13.model, registered: lha13.registered, data: lha13 },
];

/** A frozen file as served, byte for byte, and its SHA-256 (shown on the scoreboard as proof of the freeze). */
export const frozenText = (d: unknown) => JSON.stringify(d, null, 2);
export const frozenSha = (d: unknown) => createHash('sha256').update(frozenText(d)).digest('hex');

/** The registered numbers of one entry, oldest model first; empty where no model gives one. */
export const frozenValues = (id: string) => frozenSets.flatMap(({ model, registered: date, data: d }) =>
  (d.predictions as Prediction[]).filter((p) => p.id === id && p.central != null && p.low != null && p.high != null)
    .map((p) => ({ model, registered: date, central: p.central!, low: p.low!, high: p.high! })));

/** Titanium dioxide (wt%) that each model read over the IM-3 circle, for the note on why its two values differ (checked in the tests). */
export const IM3_TIO2 = { before: 3.7, now: 2.2 };

/** How one registered entry gets scored: its kind of condition and, for an estimate, the circle and the frozen ranges. */
export function verification(p: Prediction) {
  const kind = p.status === 'estimate' ? 'estimate' : p.status === 'polar' ? 'polar' : 'notPublic';
  const text = rules.conditions[kind] + (kind === 'estimate' && p.measures === 'none' ? ` ${rules.conditions.noInstrument}` : '');
  const [frozen, ...alsoFrozen] = frozenValues(p.id);
  return {
    kind, condition: text,
    ...(kind === 'estimate' ? { area: { lat: p.lat, lon: p.lon, radiusKm: p.radiusKm }, frozen, alsoFrozen } : {}),
    selfMeasures: p.measures === 'direct' || p.measures === 'sample',
  };
}
