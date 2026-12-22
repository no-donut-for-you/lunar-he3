import type { Locale } from '@/i18n/config';
import type { T } from '@/i18n/t';
import { href } from '@/i18n/paths';
import { getDoc } from '@/i18n/docs';
import { fmtBytes, loadRelease } from '@/components/data/release';
import { methodPage } from './methodHtml';
import { methodMinutes, methodSections } from './methodSections';
import { readMinutes } from './readTime';

const ABOUT_KEYS = ['what', 'why', 'whoBody', 'creditsLead', 'licenseBody', 'changesBody', 'contactBody'];

/** The five steps of Learn, in reading order, as numbered rows. The note at the end is the reading time (counted from the page's
 * own text) or, for the data, the size of the download. */
export async function hubRows(t: T, locale: Locale) {
  const faq = (await getDoc(locale, 'faq'))?.data.questions ?? [];
  const method = methodMinutes(methodSections(methodPage((await getDoc(locale, 'methodology'))?.rendered?.html ?? '').html));
  const r = loadRelease();
  const min = (n: number) => t('story.minShort', { n });
  return [
    { page: 'faq', title: t('learn.cards.faqTitle'), body: t('learn.cards.faq', { n: faq.length }), meta: min(readMinutes(faq.map((q) => `${q.q} ${q.a}`).join(' '))) },
    { page: 'method', title: t('learn.cards.methodTitle'), body: t('learn.cards.method'), meta: min(method.short) },
    { page: 'data', title: t('learn.cards.dataTitle'), body: t('learn.cards.data', { n: r.tiffs.length }), meta: r.zip?.bytes ? fmtBytes(r.zip.bytes, locale.code, 0) : undefined },
    { page: 'predictions', title: t('predict.title'), body: t('predict.hubLead') },
    { page: 'about', title: t('learn.cards.aboutTitle'), body: t('learn.cards.about'), meta: min(readMinutes(ABOUT_KEYS.map((k) => t(`about.${k}`)).join(' '))) },
  ].map(({ page, ...row }) => ({ ...row, href: href(locale, `learn/${page}`) }));
}
