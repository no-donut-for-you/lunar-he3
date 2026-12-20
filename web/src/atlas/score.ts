/** Transparent prospect score. Spec: research/prospecting-engineering.md section 3.1. */
import type { Point } from './types';

export type FactorId = 'grade' | 'depth' | 'terrain' | 'confidence' | 'comms' | 'power';
export type Weights = Record<FactorId, number>;

/**
 * Depth weighs 0 in every preset: the only global thickness layer (Rajšić et al. 2026, interpolated between 67 points)
 * is at least 2.5 m everywhere, so its factor sits between 0.75 and 1 and cannot tell places apart.
 */
export const PRESETS: Record<string, Weights> = {
  balanced: { grade: 35, depth: 0, terrain: 30, confidence: 10, comms: 10, power: 5 },
  grade: { grade: 100, depth: 0, terrain: 0, confidence: 0, comms: 0, power: 0 },
  lander: { grade: 25, depth: 0, terrain: 50, confidence: 10, comms: 10, power: 0 },
  harvester: { grade: 40, depth: 0, terrain: 35, confidence: 0, comms: 15, power: 0 },
};

/** Rock cover (Diviner, % of area): score 1 at or below GOOD, 0 at or above POOR; no score above GATE. */
export const ROCKS = { good: 0.5, poor: 2, gate: 5 };
/** Workable share (ground at most WORKABLE_DEG): score 0 at or below LOW, 1 at or above HIGH; no score below GATE. */
export const WORKABLE = { low: 0.3, high: 0.9, gate: 0.2 };

const ramp = (x: number, x0: number, x1: number) => Math.max(0, Math.min(1, (x - x0) / (x1 - x0)));

export interface ScoreInputs {
  point: Point; ppb: number | null; ppbLow?: number | null; ppbHigh?: number | null;
  regolithM?: number | null; slopeDeg?: number | null; rocksPct?: number | null; sunlightPct?: number | null;
  /** Share of the circle flat enough to work (slope at most WORKABLE_DEG): the area mean of workable10 / 100, else from the mean-slope cells. */
  workableFrac?: number | null;
  /** Mean He-3 input quality code (0 camera titanium, 1 Lunar Prospector, 2 above 70 deg). */
  quality?: number | null;
  /** Distance to the nearest site with a measured He-3 soil value. */
  sampleKm?: number | null;
}

export const WORKABLE_DEG = 10;

/** 0..1 score per factor; null when the input layer is missing (the factor is then left out and said so). */
export function factorScores(i: ScoreInputs): Record<FactorId, number | null> {
  const slopePart = i.workableFrac != null ? ramp(i.workableFrac, WORKABLE.low, WORKABLE.high) : i.slopeDeg != null ? 1 - ramp(i.slopeDeg, 2, 10) : null;
  const terrainParts = [slopePart, i.rocksPct != null ? 1 - ramp(i.rocksPct, ROCKS.good, ROCKS.poor) : null].filter((v): v is number => v != null);
  const lon = Math.abs(i.point.lon);
  return {
    grade: i.ppb != null ? ramp(i.ppb, 3, 18) : null, // 18 ppb = highest measured bulk soil; above is extrapolation
    depth: i.regolithM != null ? ramp(Math.min(i.regolithM, 3), 1, 3) : null,
    terrain: terrainParts.length ? Math.min(...terrainParts) : null,
    // Ground truth, not grade: what fed the titanium input and how far the nearest measured soil is.
    confidence: i.quality != null ? (i.quality < 0.5 ? 1 : i.quality < 1.5 ? 0.5 : 0) * (i.sampleKm != null ? 1 - 0.7 * ramp(i.sampleKm, 100, 1500) : 1) : null,
    comms: lon <= 80 ? 1 : lon <= 100 ? 0.5 : 0,
    power: i.sunlightPct != null && Math.abs(i.point.lat) > 60 ? ramp(i.sunlightPct / 100, 0.4, 0.9) : null,
  };
}

export interface Gate { id: 'slope' | 'rocks' | 'regolith'; failed: boolean }

export function gates(i: ScoreInputs): Gate[] {
  return [
    { id: 'slope' as const, failed: i.workableFrac != null ? i.workableFrac < WORKABLE.gate : i.slopeDeg != null && i.slopeDeg > 15 },
    { id: 'rocks' as const, failed: i.rocksPct != null && i.rocksPct > ROCKS.gate },
    { id: 'regolith' as const, failed: i.regolithM != null && i.regolithM < 1 },
  ];
}

export function prospectScore(i: ScoreInputs, w: Weights) {
  const s = factorScores(i);
  const used = (Object.keys(w) as FactorId[]).filter((k) => w[k] > 0 && s[k] != null);
  const total = used.reduce((a, k) => a + w[k], 0);
  const parts = used.map((k) => ({ id: k, share: w[k] / (total || 1), score: s[k] as number }));
  const g = gates(i);
  const blocked = g.some((x) => x.failed);
  // No He-3 estimate (poles, no data): no He-3 prospect score at all.
  const unconstrained = s.grade == null;
  const score = !total || blocked || unconstrained ? null : Math.round(100 * parts.reduce((a, p) => a + p.share * p.score, 0));
  const missing = (Object.keys(w) as FactorId[]).filter((k) => w[k] > 0 && s[k] == null);
  return { score, parts, missing, gates: g, blocked, unconstrained };
}
