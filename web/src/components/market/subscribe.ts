import base from '../../data/market.json';
import { dateKey } from './format';
import { isFuture, type Ev } from './timeline';

/** Calendar (.ics, RFC 5545) and Atom feed of the market timeline, built at build time. */
export const SITE = 'https://helunar.com';
export interface SlugEv extends Ev { slug: string }
export interface Src { id: string; title: string; publisher?: string | null; url?: string | null }

/** Stable id from the English date and title, e.g. "2027-01-griffin-1-launch". */
export function slugOf(e: Pick<Ev, 'date' | 'title'>): string {
  const words = e.title.toLowerCase().normalize('NFKD').replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '');
  return `${e.date}-${words.slice(0, 48).replace(/-+$/, '')}`;
}

/** Localized timeline items (same order as market.json) with the slug of their English twin. */
export function withSlugs<E extends Ev>(items: E[]): Array<E & { slug: string }> {
  return items.map((e, i) => ({ ...e, slug: slugOf(base.timeline[i] ?? e) }));
}

export const futureOnly = <E extends Ev>(items: E[], today: string) => items.filter((e) => isFuture(e, today));

/** First day and the day after the end of a partial date ("2028", "2027-01", "2029-04-30"), as YYYYMMDD. */
export function dateSpan(d: string): { start: string; end: string; precision: 'day' | 'month' | 'year' } {
  const [y, m, day] = d.split('-').map(Number);
  const precision = day ? 'day' : m ? 'month' : 'year';
  const s = new Date(Date.UTC(y, (m ?? 1) - 1, day ?? 1));
  const e = new Date(Date.UTC(y, (m ?? 1) - 1, (day ?? 1) + 1));
  const f = (x: Date) => x.toISOString().slice(0, 10).replace(/-/g, '');
  return { start: f(s), end: f(e), precision };
}

/** RFC 5545 TEXT escaping. */
export const icsText = (s: string) => s.replace(/\\/g, '\\\\').replace(/;/g, '\\;').replace(/,/g, '\\,').replace(/\r?\n/g, '\\n');

/** Folds a content line at 75 octets (UTF-8), never inside a character. */
export function fold(line: string): string {
  const enc = new TextEncoder();
  const out: string[] = [];
  let cur = ''; let bytes = 0;
  for (const ch of line) {
    const n = enc.encode(ch).length;
    if (bytes + n > (out.length ? 74 : 75)) { out.push(cur); cur = ''; bytes = 0; }
    cur += ch; bytes += n;
  }
  out.push(cur);
  return out.join('\r\n ');
}

export interface CalText { name: string; precision: { month: string; year: string }; confidence: (level: string) => string; sources: string; page: (url: string) => string }

export function ics(items: SlugEv[], today: string, stamp: string, text: CalText, pageUrl: string, srcs: Src[]): string {
  const dtstamp = `${dateKey(stamp).replace(/-/g, '')}T000000Z`;
  const byId = new Map(srcs.map((s) => [s.id, s]));
  const lines = ['BEGIN:VCALENDAR', 'VERSION:2.0', 'PRODID:-//Helunar//Market timeline//EN', 'CALSCALE:GREGORIAN', 'METHOD:PUBLISH',
    `NAME:${icsText(text.name)}`, `X-WR-CALNAME:${icsText(text.name)}`];
  for (const e of items) {
    const span = dateSpan(e.date);
    const notes = [e.detail];
    if (span.precision !== 'day') notes.push(text.precision[span.precision]);
    if (e.confidence) notes.push(text.confidence(e.confidence));
    const refs = (e.sources ?? []).map((id) => byId.get(id)).filter((s): s is Src => !!s);
    if (refs.length) notes.push(`${text.sources}\n${refs.map((s) => `${s.title}${s.url ? ` ${s.url}` : ''}`).join('\n')}`);
    notes.push(text.page(pageUrl));
    lines.push('BEGIN:VEVENT', `UID:${e.slug}@helunar.com`, `DTSTAMP:${dtstamp}`, `DTSTART;VALUE=DATE:${span.start}`, `DTEND;VALUE=DATE:${span.end}`,
      `SUMMARY:${icsText(e.title)}`, `DESCRIPTION:${icsText(notes.join('\n\n'))}`, `URL:${pageUrl}`,
      `STATUS:${e.confidence === 'uncertain' ? 'TENTATIVE' : 'CONFIRMED'}`, 'TRANSP:TRANSPARENT');
    if (isFuture(e, today)) lines.push('BEGIN:VALARM', 'ACTION:DISPLAY', `DESCRIPTION:${icsText(e.title)}`, 'TRIGGER:-P7D', 'END:VALARM');
    lines.push('END:VEVENT');
  }
  lines.push('END:VCALENDAR');
  return lines.map(fold).join('\r\n') + '\r\n';
}

const xml = (s: string) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const iso = (d: string) => `${dateKey(d).replace(/-00/g, '-01')}T00:00:00Z`;

export interface FeedText { title: string; subtitle: string; lang: string; date: (d: string) => string; confidence: (level: string) => string; calendar: string }

/** Atom feed, newest first: future dates (updated = data update), then the past (updated = event date). */
export function atom(items: SlugEv[], today: string, updated: string, text: FeedText, urls: { self: string; page: string; ics: (slug: string) => string }, srcs: Src[]): string {
  const byId = new Map(srcs.map((s) => [s.id, s]));
  const when = (e: Ev) => (isFuture(e, today) ? iso(updated) : iso(e.date));
  const sorted = [...items].sort((a, b) => when(b).localeCompare(when(a)) || dateKey(b.date).localeCompare(dateKey(a.date)));
  const entries = sorted.map((e) => {
    const refs = (e.sources ?? []).map((id) => byId.get(id)).filter((s): s is Src => !!s);
    const head = [text.date(e.date), e.confidence ? text.confidence(e.confidence) : ''].filter(Boolean).join(' · ');
    const html = `<p>${xml(head)}</p><p>${xml(e.detail)}</p>`
      + (refs.length ? `<ul>${refs.map((s) => `<li>${s.url ? `<a href="${xml(s.url)}">${xml(s.title)}</a>` : xml(s.title)}${s.publisher ? `, ${xml(s.publisher)}` : ''}</li>`).join('')}</ul>` : '')
      + (isFuture(e, today) ? `<p><a href="${xml(urls.ics(e.slug))}">${xml(text.calendar)}</a></p>` : '');
    return `<entry><title>${xml(e.title)}</title><id>tag:helunar.com,2026:market/${e.slug}</id><link rel="alternate" type="text/html" href="${xml(urls.page)}"/>`
      + `<updated>${when(e)}</updated><summary type="text">${xml(`${head}. ${e.detail}`)}</summary><content type="html">${xml(html)}</content></entry>`;
  });
  return `<?xml version="1.0" encoding="utf-8"?>\n<feed xmlns="http://www.w3.org/2005/Atom" xml:lang="${xml(text.lang)}">`
    + `<title>${xml(text.title)}</title><subtitle>${xml(text.subtitle)}</subtitle>`
    + `<link rel="self" type="application/atom+xml" href="${xml(urls.self)}"/><link rel="alternate" type="text/html" href="${xml(urls.page)}"/>`
    + `<id>${xml(urls.self)}</id><updated>${iso(updated)}</updated><author><name>Helunar</name><uri>${SITE}/</uri></author>`
    + `${entries.join('')}</feed>\n`;
}
