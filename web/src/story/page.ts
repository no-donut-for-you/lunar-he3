import type { Locale } from '@/i18n/config';
import type { T } from '@/i18n/t';
import { href } from '@/i18n/paths';
import { layerImage, storyLegends } from './legends';
import { keyFigure, mapQuery, readSeconds, type ChapterIn, type KeyFigure } from './data';

export interface StoryChapter {
  n: number; id: string; title: string; body: string; secs: number; key?: KeyFigure; sources: string[];
  map: { href: string; text: string };
}

const LAYER: Record<string, string> = { 'he3-concentration': 'he3', 'he3-inventory': 'he3', maturity: 'tio2', uncertainty: 'illumination' };

/** The chapter whose globe view the hero shows. */
export const HERO_CHAPTER = 'best-spots';

/** Globe views and textures: the hero (view 0) and one view per chapter. */
export function globeSetup(chapters: ChapterIn[], t: T, locale: Locale) {
  const images: Record<string, string> = { basemap: '/images/basemap_2048.webp' };
  for (const l of ['he3', 'tio2', 'illumination']) { const p = layerImage(l); if (p) images[l] = p; }
  const layerOf = (l = '') => { const k = LAYER[l] ?? l; return images[k] ? k : 'basemap'; };
  const views = chapters.map((c) => ({ ...c.view, layer: layerOf(c.view?.layer) }));
  // The hero opens on the coloured helium-3 globe of "Where the best spots are" (chapter 4), on phones too.
  const at = chapters.findIndex((c) => c.id === HERO_CHAPTER);
  const hero = views[at] ?? views.find((v) => v.layer === 'he3') ?? { layer: 'basemap', lat: 6, lon: 12, zoom: 1 };
  views.unshift(hero);
  const legends = storyLegends(t, (n) => new Intl.NumberFormat(locale.code).format(n));
  return { images, views, legends };
}

/** Chapters with reading time, key figure, sources and the "See it on the map" link, ready to render. */
export function storyChapters(chapters: ChapterIn[], t: T, locale: Locale): StoryChapter[] {
  const range = (low: string, high: string) => t('inspect.range', { low, high });
  return chapters.map((c, i) => {
    const place = c.map?.site ? t(`sites.${c.map.site}.name`) : c.map?.label;
    return {
      n: i + 1, id: c.id, title: c.title, body: c.body,
      secs: readSeconds(c, locale.code),
      key: keyFigure(c, locale.code, range),
      sources: c.figure?.sources ?? [],
      map: {
        href: href(locale, 'atlas') + mapQuery(c.map),
        text: place ? t('story.map.place', { place }) : t('story.map.whole'),
      },
    };
  });
}

export const minutes = (secs: number) => Math.max(1, Math.round(secs / 60));
export const pad2 = (n: number) => String(n).padStart(2, '0');

/** Split a title around its emphasis phrase, so the phrase can sit in <em>. */
export function splitEm(title: string, em: string): [string, string, string] {
  const at = em ? title.indexOf(em) : -1;
  return at < 0 ? [title, '', ''] : [title.slice(0, at), em, title.slice(at + em.length)];
}
