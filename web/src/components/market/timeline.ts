import { dateKey } from './format';

/** One dated item of the market timeline (market.json "timeline"). */
export interface Ev { date: string; title: string; detail: string; confidence?: string; sources?: string[]; /** id of our dated prediction for this mission (data/predictions.json) */ predict?: string }
/** "near" labels sit next to the axis, "far" labels one tier away, so neighbours never overlap. */
export type Tier = 'near' | 'far';
export type Placed<E extends Ev = Ev> = E & { col: number; tier: Tier; future: boolean };

const asc = (a: Ev, b: Ev) => dateKey(a.date).localeCompare(dateKey(b.date));
export const isFuture = (e: Ev, today: string) => dateKey(e.date) > today;

/**
 * Splits the timeline at today. Events are spaced by order, not by time: each one gets a grid column.
 * Recent past events take columns 1..P (oldest first), TODAY takes P + 1, future events follow.
 * Tiers alternate outward from TODAY, so the two events next to TODAY sit near the axis.
 */
export function placeTimeline<E extends Ev>(items: E[], today: string, recent = 6) {
  const sorted = [...items].sort(asc);
  const past = sorted.filter((e) => !isFuture(e, today));
  const shown = past.slice(-recent);
  const earlier = past.slice(0, past.length - shown.length);
  const P = shown.length;
  const tier = (distance: number): Tier => (distance % 2 === 0 ? 'near' : 'far');
  const before: Placed<E>[] = shown.map((e, i) => ({ ...e, col: i + 1, tier: tier(P - 1 - i), future: false }));
  const after: Placed<E>[] = sorted.filter((e) => isFuture(e, today)).map((e, j) => ({ ...e, col: P + 2 + j, tier: tier(j), future: true }));
  // One spare column at the end: every label spans two columns.
  return { before, after, earlier, todayCol: P + 1, cols: P + after.length + 2 };
}

/** Past events newer than a stamp, newest first (for "Since your last visit"). */
export function recentPast(items: Ev[], today: string, count = 10): Ev[] {
  return [...items].filter((e) => !isFuture(e, today)).sort(asc).slice(-count).reverse();
}
