import { distanceKm } from './geo';
import type { Mission, Point, Sample } from './types';

/** LRO launched in 2009; its camera titanium map is the main input of the model. */
export const LRO_YEAR = '2009';

export type PlaceEvent =
  | { kind: 'mission'; year: string; mission: Mission; sample: Sample | null }
  | { kind: 'lro'; year: string }
  | { kind: 'model'; year: string };

/** What happened at a place: missions that landed or plan to land inside it (with their soil value), the orbit map, then our model. */
export function placeTimeline(p: Point, radiusKm: number, missions: Mission[], samples: Sample[], modelDate: string | null): PlaceEvent[] {
  const reach = Math.max(radiusKm, 30);
  const ms = missions
    .filter((m) => distanceKm(p, m) <= reach)
    .map((m) => ({ kind: 'mission' as const, year: m.year, mission: m, sample: samples.find((s) => distanceKm(s, m) < 5) ?? null }));
  const done = ms.filter((e) => e.mission.status !== 'planned').sort((a, b) => a.year.localeCompare(b.year));
  const planned = ms.filter((e) => e.mission.status === 'planned').sort((a, b) => a.year.localeCompare(b.year));
  const before = done.filter((e) => e.year < LRO_YEAR), after = done.filter((e) => e.year >= LRO_YEAR);
  return [...before, { kind: 'lro', year: LRO_YEAR }, ...after, { kind: 'model', year: modelDate ?? '' }, ...planned];
}
