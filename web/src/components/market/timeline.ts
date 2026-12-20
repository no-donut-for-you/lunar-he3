import { dateKey } from './format';

/** One dated item of the market timeline (market.json "timeline"). */
export interface Ev { date: string; title: string; detail: string; confidence?: string; sources?: string[]; /** id of our dated prediction for this mission (data/predictions.json) */ predict?: string }

const asc = (a: Ev, b: Ev) => dateKey(a.date).localeCompare(dateKey(b.date));
export const isFuture = (e: Ev, today: string) => dateKey(e.date) > today;

/** The dates to watch: the last `n` past events (oldest first) and the next `n` future ones (soonest first). */
export function threeDates<E extends Ev>(items: E[], today: string, n = 3) {
  const sorted = [...items].sort(asc);
  const past = sorted.filter((e) => !isFuture(e, today));
  return { past: past.slice(-n), future: sorted.filter((e) => isFuture(e, today)).slice(0, n) };
}

/** Every event, newest first, split at today (for the full list behind "All dates"). */
export function allDates<E extends Ev>(items: E[], today: string) {
  const desc = [...items].sort((a, b) => asc(b, a));
  return { future: desc.filter((e) => isFuture(e, today)), past: desc.filter((e) => !isFuture(e, today)) };
}
