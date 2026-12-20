import { plainText, readSecs } from './readTime';
import { extHtml } from '@/lib/external';

/** One section of the method page: the short version (plain), a numbered technical section, or the sources. */
export interface MethodSection {
  id: string; depth: 2 | 3; num?: string; title: string; head: string; body: string; secs: number;
  technical: boolean; nav: boolean;
}

const HEAD = /(?:<span id="[^"]*" class="anchor-alias"><\/span>)?<h([23]) id="([^"]+)">([\s\S]*?)<\/h\1>/g;
const strip = (s: string) => s.replace(/<[^>]+>/g, '').replace(/&amp;/g, '&').trim();

/** Dataset cells "Name (Author year) [S26]. <a>url</a>" read as a linked name and a quiet reference. */
function cleanInputs(body: string) {
  return body.replace(/<table>[\s\S]*?<\/table>/, (table) => table.replace(
    /<td>([^<]*?)\s*(\([^)]*\))?\s*(\[[^\]]*\])?\.?\s*<a href="([^"]+)"[^>]*>[^<]*<\/a>\s*<\/td>/g,
    (_, name: string, ref = '', src = '', url: string) => `<td><a href="${url}"${extHtml(url)}>${name.trim()}</a> <span class="ref">${[ref, src].filter(Boolean).join(' ')}</span></td>`,
  ));
}

/** Splits the rendered method (after methodPage) into sections the page can wrap, index and link. */
export function methodSections(html: string): MethodSection[] {
  const heads = [...html.matchAll(HEAD)];
  return heads.map((m, i) => {
    const [whole, d, id, inner] = m;
    const end = i + 1 < heads.length ? heads[i + 1].index : html.length;
    let body = html.slice(m.index + whole.length, end);
    const num = d === '3' ? inner.match(/^(\d+)\.\s*/)?.[1] : undefined;
    const title = strip(num ? inner.replace(/^\d+\.\s*/, '') : inner);
    const head = whole.replace(inner, num ? `<span class="sec-n">${num.padStart(2, '0')}</span> ${inner.replace(/^\d+\.\s*/, '')}` : inner);
    if (id === 'data') body = cleanInputs(body);
    const technical = id !== 'short';
    const count = id === 'sources' ? (body.match(/<li[ >]/g) ?? []).length : 0;
    return {
      id, depth: Number(d) as 2 | 3, num, head, body, technical,
      title: count ? `${title} (${count})` : title,
      secs: readSecs(plainText(body)) + 5,
      nav: id !== 'technical',
    };
  });
}

/** Minutes for the plain reading (the short version) and the whole page. */
export function methodMinutes(sections: MethodSection[]) {
  const min = (s: number) => Math.max(1, Math.round(s / 60));
  const short = sections.filter((s) => !s.technical).reduce((a, s) => a + s.secs, 0);
  return { short: min(short), full: min(sections.reduce((a, s) => a + s.secs, 0)) };
}
