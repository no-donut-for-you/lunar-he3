import { getEntry } from 'astro:content';
import type { Locale } from './config';
import { bareUrlText } from '@/lib/urlText';

/** A content doc in the locale, falling back to English. Bare URL links read without the scheme. */
export async function getDoc(locale: Locale, id: string) {
  const doc = (await getEntry('docs', `${locale.path}/${id}`)) ?? (await getEntry('docs', `en/${id}`));
  if (doc?.rendered?.html) doc.rendered.html = bareUrlText(doc.rendered.html);
  return doc;
}
