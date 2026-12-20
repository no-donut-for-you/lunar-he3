import data from '@/data/predictions.json';
import { manifest } from '@/story/legends';

/** One returned soil, scored against what the map would have said without it. */
export interface ScoreRow {
  name: string; test: 'loo' | 'independent'; central: number; low: number; high: number;
  measured: number; source?: string; inside: boolean;
}

interface V {
  name: string; measured: number; measuredHigh?: number; tio2Map: number; fn: number; modelled: number; low: number; high: number;
  independent?: boolean; authors?: string; year?: number; measuredHighSource?: string;
}

const validation = () => ((manifest().layers?.he3 as { validation?: V[] } | undefined)?.validation ?? []);

interface LooRow { site: string; measured: number | number[]; central: number; low: number; high: number; inside: boolean }
const nested = () => {
  const m = manifest() as { model?: string; layers?: { he3?: { validationLoo?: Record<string, { rows: LooRow[] }> } } };
  return m.layers?.he3?.validationLoo?.[`${m.model} / 12 tests`]?.rows ?? [];
};

/**
 * Nested leave-one-out predictions at the nine calibration sites, as the pipeline computed them for the published model
 * (manifest he3.validationLoo, the test that decided the release): each site predicted by a fit to the other eight,
 * coefficients and range widths refitted without it.
 */
export function looRows(): ScoreRow[] {
  const names = new Set(validation().filter((s) => !s.independent).map((s) => s.name));
  return nested().filter((r) => names.has(r.site)).map((r) => ({
    name: r.site, test: 'loo' as const, central: r.central, low: r.low, high: r.high, measured: r.measured as number, inside: r.inside,
  }));
}

const shortRef = (text = '', year?: number) => `${text.match(/^([^,\s]+),/)?.[1] ?? ''} ${text.match(/\((\d{4})\)/)?.[1] ?? year ?? ''}`.trim();

/** Chang'e-5 (both published values) and Chang'e-6: never used to tune the map. */
export function independentRows(): ScoreRow[] {
  return validation().filter((s) => s.independent).flatMap((s) => {
    const values = s.measuredHigh != null && s.measuredHigh !== s.measured
      ? [[s.measured, shortRef(s.authors, s.year)], [s.measuredHigh, shortRef(s.measuredHighSource)]] as const
      : [[s.measured, shortRef(s.authors, s.year)]] as const;
    return values.map(([m, src]) => ({ name: s.name, test: 'independent' as const, central: s.modelled, low: s.low, high: s.high, measured: m, source: src, inside: s.low <= m && m <= s.high }));
  });
}

export const rmse = (rows: ScoreRow[]) => Math.sqrt(rows.reduce((s, r) => s + (r.central - r.measured) ** 2, 0) / (rows.length || 1));

export type Prediction = (typeof data.predictions)[number];
export const registered = data;
