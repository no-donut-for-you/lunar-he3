import { dateKey } from './format';

/** One dated item of the market timeline (market.json "timeline"). */
export interface Ev { date: string; title: string; detail: string; confidence?: string; sources?: string[]; /** id of our dated prediction for this mission (data/predictions.json) */ predict?: string }

const asc = (a: Ev, b: Ev) => dateKey(a.date).localeCompare(dateKey(b.date));
export const isFuture = (e: Ev, today: string) => dateKey(e.date) > today;

/** The dates to watch: the next `n` events, soonest first. */
export const nextDates = <E extends Ev>(items: E[], today: string, n = 3) => [...items].sort(asc).filter((e) => isFuture(e, today)).slice(0, n);

/** Every event, newest first, split at today (for the full list behind "All dates"). */
export function allDates<E extends Ev>(items: E[], today: string) {
  const desc = [...items].sort((a, b) => asc(b, a));
  return { future: desc.filter((e) => isFuture(e, today)), past: desc.filter((e) => !isFuture(e, today)) };
}
