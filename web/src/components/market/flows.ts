/** Horizontal bars for "Supply and demand": liters of helium-3 a year, where the data gives a figure. */
export type BarKind = 'estimate' | 'potential' | 'claim' | 'below' | 'upTo';
/** Data kinds are plain strings in JSON; unknown kinds still draw, as solid bars. */
export interface BarSpec { kind: string; liters?: number; year?: number; from?: number }
interface WithBar { id: string; bar?: BarSpec; litersPerYear?: number | null; confidence?: string; sources?: string[] }
export interface Bar { id: string; name: string; liters: number; kind: string; spec: BarSpec; hatched: boolean; confidence?: string; sources?: string[] }

/** Claims and potentials are not current output: they are drawn hatched. */
export const HATCHED: ReadonlySet<string> = new Set<BarKind>(['potential', 'claim']);

export function toBars<T extends WithBar>(items: T[], name: (x: T) => string): Bar[] {
  return items.flatMap((x) => {
    const liters = x.bar?.liters ?? x.litersPerYear;
    if (!x.bar || liters == null) return [];
    return [{ id: x.id, name: name(x), liters, kind: x.bar.kind, spec: x.bar, hatched: HATCHED.has(x.bar.kind), confidence: x.confidence, sources: x.sources }];
  });
}

/** Width in percent of the largest bar across both groups, so supply and demand share one scale. */
export const widthOf = (bars: Bar[]) => {
  const max = Math.max(1, ...bars.map((b) => b.liters));
  return (b: Bar) => `${((b.liters / max) * 100).toFixed(2)}%`;
};
