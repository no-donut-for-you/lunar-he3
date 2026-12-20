import type { Locale } from '@/i18n/config';
import type { T } from '@/i18n/t';
import { href } from '@/i18n/paths';
import type { LegendSpec } from './Legend';
import type { StoryView } from './StoryGlobe';
import { layerImage, storyLegends } from './legends';
import { withDataVersion } from '@/atlas/build/dataVersion';
import { keyFigure, mapQuery, readSeconds, type ChapterIn, type KeyFigure } from './data';

export interface StoryChapter {
  n: number; id: string; title: string; claim: string; lead: string; body: string; secs: number; key?: KeyFigure;
  figure?: ChapterIn['figure']; sources: string[]; view: StoryView;
  map: { href: string; text: string };
}

const LAYER: Record<string, string> = { 'he3-concentration': 'he3', 'he3-inventory': 'he3', maturity: 'tio2', uncertainty: 'illumination' };

/** The chapter whose view the home hero shows (the coloured helium-3 globe of "Where the best spots are"). */
export const HERO_CHAPTER = 'best-spots';

/** A globe on one view: the view (layer resolved to an existing image), the textures it needs and its legend. */
export function globeFor(v: StoryView | undefined, t: T, locale: Locale) {
  const k = LAYER[v?.layer ?? ''] ?? v?.layer ?? 'basemap';
  const overlay = k !== 'basemap' ? layerImage(k) : undefined;
  const layer = overlay ? k : 'basemap';
  const images: Record<string, string> = { basemap: withDataVersion('/images/basemap_2048.webp'), ...(overlay ? { [layer]: overlay } : {}) };
  const legends: Record<string, LegendSpec> = storyLegends(t, (n) => new Intl.NumberFormat(locale.code).format(n));
  return { view: { ...v, layer }, images, legend: legends[layer] };
}

/** Chapters with reading time, key figure, sources and the atlas link, ready to render. */
export function storyChapters(chapters: ChapterIn[], t: T, locale: Locale): StoryChapter[] {
  const range = (low: string, high: string) => t('inspect.range', { low, high });
  return chapters.map((c, i) => {
    const place = c.map?.site ? t(`sites.${c.map.site}.name`) : c.map?.label;
    return {
      n: i + 1, id: c.id, title: c.title, claim: c.claim ?? c.title, lead: c.lead ?? '', body: c.body,
      secs: readSeconds(c, locale.code),
      key: keyFigure(c, locale.code, range),
      figure: c.figure,
      sources: c.figure?.sources ?? [],
      view: c.view ?? {},
      map: {
        href: href(locale, 'atlas') + mapQuery(c.map),
        text: place ? t('story.map.place', { place }) : t('story.map.whole'),
      },
    };
  });
}

/** Path of chapter n's page. */
export const chapterHref = (locale: Locale, n: number) => href(locale, `story/${n}`);
export const minutes = (secs: number) => Math.max(1, Math.round(secs / 60));
export const pad2 = (n: number) => String(n).padStart(2, '0');

/** Split a title around its emphasis phrase, so the phrase can sit in <em>. */
export function splitEm(title: string, em: string): [string, string, string] {
  const at = em ? title.indexOf(em) : -1;
  return at < 0 ? [title, '', ''] : [title.slice(0, at), em, title.slice(at + em.length)];
}
