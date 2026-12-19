import sites from '@/data/sites.json';
import { placeValues } from '@/atlas/build/placeStats';
import { SUGGESTED } from '@/atlas/places';
import { makeFormat } from '@/atlas/format';
import type { Site } from '@/atlas/types';
import type { Kind } from './data';
import type { StoryChapter } from './page';

/** The atlas's suggested places with their area mean (the same build-time values as the atlas chips), one decimal. */
export function heroPlaces(locale: string): Array<{ id: string; ppb: string }> {
  const f = makeFormat(locale);
  const list = SUGGESTED.map((id) => (sites as Site[]).find((s) => s.id === id)).filter((s): s is Site => !!s);
  const values = new Map(placeValues(list).map((v) => [v.id, v.he3]));
  return list.flatMap((s) => { const v = values.get(s.id); return v == null ? [] : [{ id: s.id, ppb: f.ppb(v) }]; });
}

/** Story chapters whose key figure the hero quotes: the signed deal (claimed) and the soil per gram (modelled). */
const FACTS = [['who-wants-it', 'deal'], ['getting-it-out', 'soil']] as const;

export function heroFacts(chapters: StoryChapter[]): Array<{ key: string; n: number; kind: Kind; short: string }> {
  return FACTS.flatMap(([id, key]) => {
    const c = chapters.find((x) => x.id === id);
    return c?.key ? [{ key, n: c.n, kind: c.key.kind, short: c.key.short }] : [];
  });
}
