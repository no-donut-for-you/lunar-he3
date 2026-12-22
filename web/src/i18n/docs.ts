import { getEntry } from 'astro:content';
import type { Locale } from './config';
import { bareUrlText } from '@/lib/urlText';
import { fillDeep, fillModel } from '@/lib/modelNumbers';
import { mapStrings, unfold } from '@/lib/typo';

/** A content doc in the locale, falling back to English. Bare URL links read without the scheme; {{model numbers}} come
 * from the grids manifest (lib/modelNumbers), in the locale's number format. Returns a copy: the cached entry keeps its tokens. */
export async function getDoc(locale: Locale, id: string) {
  const doc = (await getEntry('docs', `${locale.path}/${id}`)) ?? (await getEntry('docs', `en/${id}`));
  if (!doc) return doc;
  const html = doc.rendered?.html ? bareUrlText(fillModel(doc.rendered.html, locale.code)) : doc.rendered?.html;
  return { ...doc, data: mapStrings(fillDeep(doc.data, locale.code), unfold), rendered: doc.rendered && { ...doc.rendered, html: html ?? '' } };
}
