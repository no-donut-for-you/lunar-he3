import type { Mark } from '@/components/ui/range';
import { distanceKm } from './geo';
import { HE3_MAX_LAT } from './reading';
import { factorScores } from './score';
import type { Point, Sample } from './types';

/** A measured sample counts as "nearby" up to this far beyond the place's edge. */
export const NEAR_SAMPLE_KM = 600;

export type SureLevel = 'medium' | 'low' | 'veryLow' | 'none';
export type SampleWhere = 'inside' | 'near' | 'far';

export function nearestSample(p: Point, samples: Sample[]): { s: Sample; km: number } | null {
  let best: { s: Sample; km: number } | null = null;
  for (const s of samples) { const km = distanceKm(p, s); if (!best || km < best.km) best = { s, km }; }
  return best;
}

export interface Sure { level: SureLevel; ti: 'cam' | 'lp'; where: SampleWhere; sample: Sample | null; km: number | null }

/**
 * How sure the map is at a place, in words. It reads the same ground-truth factor as the prospect score
 * (input quality and distance to the nearest measured soil) and never says "high": the model's own
 * leave-one-site-out error is about 1 ppb at the landing sites, and those are optimistic. `empty`: the map has no value there.
 */
export function sureOf(p: Point, radiusKm: number, quality: number | null, samples: Sample[], empty = false): Sure {
  const n = nearestSample(p, samples);
  const km = n?.km ?? null;
  const where: SampleWhere = km == null ? 'far' : km <= Math.max(radiusKm, 25) ? 'inside' : km <= radiusKm + NEAR_SAMPLE_KM ? 'near' : 'far';
  const ti = quality != null && quality >= 0.5 ? 'lp' : 'cam';
  if (empty || Math.abs(p.lat) > HE3_MAX_LAT) return { level: 'none', ti, where, sample: n?.s ?? null, km };
  const c = factorScores({ point: p, ppb: null, quality: quality ?? 0, sampleKm: km }).confidence ?? 0;
  const level: SureLevel = c >= 0.75 ? 'medium' : c >= 0.35 ? 'low' : 'veryLow';
  return { level, ti, where, sample: where === 'far' ? null : n?.s ?? null, km };
}

/** Range-bar marks for a measured sample: one tick, or both ends of its measured span (Chang'e-5). */
export function sampleMarks(s: Sample | null, label: string): Mark[] {
  if (!s) return [];
  if (s.measuredHigh != null) return [{ value: s.measuredLow ?? s.measured, kind: 'measured', label }, { value: s.measuredHigh, kind: 'measured' }];
  return [{ value: s.measured, kind: 'measured', label }];
}

/** Short text of a sample's value: "15.1" or "3.7 and 11.2". */
export function sampleValue(s: Sample, one: (n: number) => string, and: (a: string, b: string) => string): string {
  return s.measuredHigh != null ? and(one(s.measuredLow ?? s.measured), one(s.measuredHigh)) : one(s.measured);
}
