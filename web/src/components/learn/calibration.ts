import type { T } from '@/i18n/t';
import { manifest } from '@/story/legends';

/** One row of the calibration chart: the map's range and central value at a site, and what the soil measured. */
export interface CalRow {
  name: string; low: number; central: number; high: number;
  measured: number[]; sources: string[]; independent: boolean;
}

interface Site {
  name: string; measured: number; measuredLow?: number; measuredHigh?: number; modelled: number; low: number; high: number;
  independent?: boolean; authors?: string; year?: number; measuredHighSource?: string;
}
interface Fit { r2?: number; looRmse?: number }
interface He3 { validation?: Site[]; fit?: { n?: number; A?: Fit; B?: Fit }; he3UnconstrainedAboveLat?: number }

const he3 = () => (manifest().layers?.he3 ?? {}) as He3;

/** "Apollo 11" -> localized name; Chang'e has its own spelling in each language. */
function siteName(t: T, name: string) {
  const m = name.match(/^(Apollo|Luna|Chang'e-?)\s?(\d+)$/);
  if (!m) return name;
  if (m[1].startsWith('Chang')) return t(`learn.chart.change${m[2]}`);
  return t(`learn.chart.${m[1].toLowerCase()}`, { n: m[2] });
}

/** "Li, Junjie; ..." and 2023 -> "Li 2023"; "Zhang, X. et al. (2024) ..." -> "Zhang 2024". */
const shortRef = (authors = '', year?: number) => {
  const name = authors.match(/^([^,\s]+),/)?.[1] ?? '';
  return `${name} ${authors.match(/\((\d{4})\)/)?.[1] ?? year ?? ''}`.trim();
};

/** Rows for the chart, from the manifest's validation table (the same numbers as the method's section 5). */
export function calibrationRows(t: T): CalRow[] {
  return (he3().validation ?? []).map((s) => {
    const two = s.measuredHigh != null && s.measuredLow != null && s.measuredHigh !== s.measuredLow;
    return {
      name: siteName(t, s.name), low: s.low, central: s.modelled, high: s.high, independent: !!s.independent,
      measured: two ? [s.measuredLow!, s.measuredHigh!] : [s.measured],
      sources: two ? [shortRef(s.authors, s.year), shortRef(s.measuredHighSource)] : [],
    };
  });
}

/** Fit numbers quoted around the chart: sites used, leave-one-out error, R², Chang'e-6 ratio, latitude limit. */
export function calibrationFacts() {
  const h = he3();
  const v = h.validation ?? [];
  const ce6 = v.find((s) => /6$/.test(s.name) && s.independent);
  return {
    n: h.fit?.n ?? v.filter((s) => !s.independent).length,
    // The central map is B since LHA-1.2 (A, with the fluence term, is the declared alternative).
    loo: h.fit?.B?.looRmse ?? 0,
    r2: h.fit?.B?.r2 ?? 0,
    ratio: ce6 ? ce6.modelled / ce6.measured : 0,
    maxLat: h.he3UnconstrainedAboveLat ?? 70,
  };
}

/** Scale end: the next multiple of 3 above every value, with ticks every 3. */
export function chartScale(rows: CalRow[]) {
  const top = Math.max(3, ...rows.flatMap((r) => [r.high, ...r.measured]));
  const max = Math.ceil(top / 3) * 3 + (top % 3 === 0 ? 3 : 0);
  return { max, ticks: Array.from({ length: max / 3 + 1 }, (_, i) => i * 3) };
}
