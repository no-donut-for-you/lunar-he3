import type { Locale } from '@/i18n/config';
import type { T } from '@/i18n/t';
import { href } from '@/i18n/paths';
import { getDoc } from '@/i18n/docs';
import { fmtBytes, loadRelease } from '@/components/data/release';
import { methodPage } from './methodHtml';
import { methodMinutes, methodSections } from './methodSections';
import { readMinutes } from './readTime';

export interface HubCard { id: 'faq' | 'method' | 'data' | 'about'; n: number; href: string; title: string; body: string; meta: string }

const DATA_KEYS = ['lead', 'zipLead', 'api', 'filesLead', 'readTitle', 'grid', 'qgis1', 'qgis2', 'qgis3', 'qgis4', 'verify', 'citeTitle'];
const ABOUT_KEYS = ['what', 'why', 'whoBody', 'creditsLead', 'licenseBody', 'changesBody', 'contactBody'];
const keysText = (t: T, ns: string, keys: string[]) => keys.map((k) => t(`${ns}.${k}`)).join(' ');

/** The four steps of Learn, in reading order, with reading times computed from their content. */
export async function hubCards(t: T, locale: Locale): Promise<HubCard[]> {
  const faq = (await getDoc(locale, 'faq'))?.data.questions ?? [];
  const method = methodMinutes(methodSections(methodPage((await getDoc(locale, 'methodology'))?.rendered?.html ?? '').html));
  const r = loadRelease();
  const min = (n: number) => t('story.minRead', { n });
  const size = r.zip?.bytes ? ` · ${fmtBytes(r.zip.bytes, locale.code)}` : '';
  return [
    { id: 'faq', page: 'learn/faq', body: t('learn.cards.faq', { n: faq.length }), meta: min(readMinutes(faq.map((q) => `${q.q} ${q.a}`).join(' '))) },
    { id: 'method', page: 'learn/method', body: t('learn.cards.method'), meta: t('learn.time.method', { short: method.short, full: method.full }) },
    { id: 'data', page: 'learn/data', body: t('learn.cards.data', { n: r.tiffs.length }), meta: min(readMinutes(keysText(t, 'downloads', DATA_KEYS))) + size },
    { id: 'about', page: 'learn/about', body: t('learn.cards.about'), meta: min(readMinutes(keysText(t, 'about', ABOUT_KEYS))) },
  ].map((c, i) => ({
    id: c.id as HubCard['id'], n: i + 1, href: href(locale, c.page), body: c.body, meta: c.meta,
    title: t(`learn.cards.${c.id}Title`),
  }));
}
