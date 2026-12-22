import type { T } from '@/i18n/t';
import { HE3_MAX_LAT } from '@/atlas/reading';
import { manifest } from '@/story/legends';
import { fitSites, looPpb } from '@/story/data';
import { independentRows, looRows, scored, type ScoreRow } from './predictions';

interface Site { name: string; measured: number; modelled: number; independent?: boolean }
interface He3 { validation?: Site[]; he3UnconstrainedAboveLat?: number }

const he3 = () => (manifest().layers?.he3 ?? {}) as He3;

/** "Apollo 11" -> localized name; Chang'e has its own spelling in each language. */
function siteName(t: T, name: string) {
  const m = name.match(/^(Apollo|Luna|Chang'e-?)\s?(\d+)$/);
  if (!m) return name;
  if (m[1].startsWith('Chang')) return t(`learn.chart.change${m[2]}`);
  return t(`learn.chart.${m[1].toLowerCase()}`, { n: m[2] });
}

/** A soil in the chart: what the lab measured beside what the map says there. */
export interface ChartRow { name: string; measured: number; map: number; low: number; high: number; inside: boolean }

const byMeasured = (rows: ScoreRow[]) => [...rows].sort((a, b) => b.measured - a.measured);

/** The soils with a score, richest first. Each landing site is predicted by a map made without it (looRows); Chang'e-6 was
 * never in the fit. The same rows as the prediction scoreboard. */
export const chartRows = (t: T): ChartRow[] =>
  byMeasured(scored([...looRows(), ...independentRows()])).map((r) => ({ name: siteName(t, r.name), measured: r.measured, map: r.central, low: r.low, high: r.high, inside: !!r.inside }));

/** Rows of the table under the chart: the same, plus the site the chart leaves out because its two published values disagree.
 * `use`: the formula is fitted on the Apollo soils; the Luna sites are only tested, and Chang'e is an independent check. */
export const tableRows = (t: T) => byMeasured([...looRows(), ...independentRows()]).map((r) => ({
  ...r, name: siteName(t, r.name), use: r.test !== 'loo' ? 'no' as const : r.name.startsWith('Apollo') ? 'yes' as const : 'tested' as const,
}));

/** The row the map misses by the most (its values are written on the chart, like the richest one's). */
export const largestMiss = (rows: ChartRow[]) => rows.reduce((a, b) => (Math.abs(b.map - b.measured) > Math.abs(a.map - a.measured) ? b : a));

/** Fit numbers quoted around the chart: sites tested, leave-one-site-out error, Chang'e-6 ratio, latitude limit. */
export function calibrationFacts() {
  const h = he3();
  const v = h.validation ?? [];
  const ce6 = v.find((s) => /6$/.test(s.name) && s.independent);
  return {
    n: fitSites(),
    loo: looPpb(),
    ratio: ce6 ? ce6.modelled / ce6.measured : 0,
    maxLat: h.he3UnconstrainedAboveLat ?? HE3_MAX_LAT,
  };
}

/** Axis of the chart: 0 to the next multiple of 4 above every column, with a line every 4. */
export function chartScale(rows: ChartRow[]) {
  const max = Math.ceil(Math.max(4, ...rows.flatMap((r) => [r.measured, r.map])) / 4) * 4;
  return { max, ticks: Array.from({ length: max / 4 + 1 }, (_, i) => i * 4) };
}
