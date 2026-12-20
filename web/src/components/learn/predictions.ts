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

/** Least squares for two columns (closed form). */
function fit2(x1: number[], x2: number[], y: number[]): [number, number] {
  let a = 0, b = 0, c = 0, d = 0, e = 0;
  for (let i = 0; i < y.length; i++) { a += x1[i] * x1[i]; b += x1[i] * x2[i]; c += x2[i] * x2[i]; d += x1[i] * y[i]; e += x2[i] * y[i]; }
  const det = a * c - b * b;
  return [(d * c - b * e) / det, (a * e - b * d) / det];
}

/**
 * Leave-one-out predictions of calibration A at the nine sites, recomputed from the manifest's validation table
 * (measured value, map TiO2 and fluence at each site): C = (a + b T) Fn / Fref, Fref = mean Fn of the six Apollo sites.
 * Each site is predicted by the fit to the other eight. Its range is the map's own range at the site, moved with the central.
 */
export function looRows(): ScoreRow[] {
  const v = validation().filter((s) => !s.independent);
  if (!v.length) return [];
  const fRef = v.slice(0, 6).reduce((s, x) => s + x.fn, 0) / Math.min(6, v.length);
  const w = v.map((s) => s.fn / fRef);
  return v.map((s, i) => {
    const keep = v.map((_, j) => j).filter((j) => j !== i);
    const [a, b] = fit2(keep.map((j) => w[j]), keep.map((j) => v[j].tio2Map * w[j]), keep.map((j) => v[j].measured));
    const central = (a + b * s.tio2Map) * w[i];
    const low = Math.max(0, central - (s.modelled - s.low)), high = central + (s.high - s.modelled);
    return { name: s.name, test: 'loo' as const, central, low, high, measured: s.measured, inside: low <= s.measured && s.measured <= high };
  });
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
