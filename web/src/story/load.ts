import type { Locale } from '@/i18n/config';
import type { T } from '@/i18n/t';
import { getDoc } from '@/i18n/docs';
import { href } from '@/i18n/paths';
import { sourceEntries, sourceIds } from './sources';
import { storyChapters } from './page';
import type { ChapterIn } from './data';

/** Build-time: the story's chapters in the locale, and its sources by id (linked to the method list where it has them). */
export async function loadStory(locale: Locale, t: T) {
  const story = await getDoc(locale, 'story');
  const chapters = storyChapters((story?.data.chapters ?? []) as ChapterIn[], t, locale);
  const method = await getDoc(locale, 'methodology');
  const sources = sourceEntries(story?.rendered?.html ?? '', { ids: sourceIds(method?.rendered?.html ?? ''), href: href(locale, 'learn/method'), label: t('home.inMethod') });
  return { chapters, sources };
}
