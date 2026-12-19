/** Shared geometry for the range bar (Astro and Preact versions). */
export type MarkKind = 'measured' | 'published' | 'mean';
export interface Mark { value: number; kind: MarkKind; label?: string }
export interface RangeInput { low: number; central: number; high: number; min?: number; max?: number; marks?: Mark[] }

const clamp = (x: number) => Math.max(0, Math.min(100, x));

/** Positions in percent of the track. The scale covers the range and every mark, with a little air. */
export function rangeGeometry({ low, central, high, min, max, marks = [] }: RangeInput) {
  const values = [low, central, high, ...marks.map((m) => m.value)];
  const lo = min ?? Math.min(0, ...values);
  const hi = max ?? Math.max(...values) * 1.08;
  const pct = (v: number) => clamp(((v - lo) / (hi - lo || 1)) * 100);
  return {
    band: { left: pct(low), width: Math.max(0.8, pct(high) - pct(low)) },
    central: pct(central),
    marks: marks.map((m) => ({ ...m, at: pct(m.value) })),
  };
}
