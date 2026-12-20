import { blockFor, inlineFor, mathml } from './equations';

/** Stable, locale-independent anchors: section number of an h3 -> id. The h2s are the short version, the technical part and the sources. */
const ANCHORS: Record<string, string> = {
  '1': 'mapped', '2': 'model', '3': 'data', '4': 'inventory', '5': 'calibration', '6': 'resolution',
  '7': 'uncertainty', '8': 'limitations', '9': 'score', '10': 'scenario', '11': 'reproducibility', '12': 'changes', '13': 'versions',
};
const H2 = ['short', 'technical'];

const decode = (s: string) => s.replace(/&#x([0-9a-f]+);/gi, (_, h) => String.fromCodePoint(parseInt(h, 16))).replace(/&#(\d+);/g, (_, d) => String.fromCodePoint(+d))
  .replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&quot;/g, '"').replace(/&amp;/g, '&');
const strip = (s: string) => decode(s.replace(/<[^>]+>/g, '')).trim();

function equations(html: string) {
  let n = 0;
  html = html.replace(/<pre[^>]*><code[^>]*>([\s\S]*?)<\/code><\/pre>/g, (whole, code: string) => {
    const rows = blockFor(decode(code.replace(/<[^>]+>/g, '')));
    if (!rows) return whole.replace('<pre', '<pre class="eq-text"');
    const body = rows.map((r) => {
      const num = r.numbered === false ? '' : String(++n);
      return `<div class="eq"${num ? ` id="eq-${num}"` : ''}><div class="eq-math">${mathml(r.tex, true)}</div><div class="eq-unit">${r.note ?? ''}</div><div class="eq-num">${num ? `(${num})` : ''}</div></div>`;
    }).join('');
    return `<div class="eqs">${body}</div>`;
  });
  return html.replace(/<code>([^<]*)<\/code>/g, (whole, code: string) => inlineFor(decode(code)) ?? whole);
}

/** Symbols in a "Symbol" column read as math. */
function symbols(html: string) {
  return html.replace(/<table>([\s\S]*?)<\/table>/g, (table) => {
    const head = table.match(/<thead>([\s\S]*?)<\/thead>/)?.[1] ?? '';
    const col = [...head.matchAll(/<th[^>]*>([\s\S]*?)<\/th>/g)].findIndex((m) => /^symbol$/i.test(strip(m[1])));
    if (col < 0) return table;
    return table.replace(/<tr>([\s\S]*?)<\/tr>/g, (row) => {
      let i = -1;
      return row.replace(/<td([^>]*)>([\s\S]*?)<\/td>/g, (cell, attrs, inner) => (++i === col ? `<td${attrs}><var class="sym">${inner}</var></td>` : cell));
    });
  });
}

/** Turns the rendered methodology into the page: MathML equations and stable anchors. */
export function methodPage(html: string) {
  let h2 = 0;
  const lastH2 = [...html.matchAll(/<h2 id="([^"]+)"/g)].pop()?.[1];
  html = html.replace(/<h1[^>]*>[\s\S]*?<\/h1>/, '');
  html = html.replace(/<h([23]) id="([^"]+)">([\s\S]*?)<\/h\1>/g, (_, d: string, id: string, inner: string) => {
    const text = strip(inner);
    const num = d === '3' ? text.match(/^(\d+)\./)?.[1] : undefined;
    const stable = (num && ANCHORS[num]) || (d === '2' ? (id === lastH2 ? 'sources' : H2[h2++]) : undefined);
    const finalId = stable ?? id;
    const alias = stable && stable !== id ? `<span id="${id}" class="anchor-alias"></span>` : '';
    return `${alias}<h${d} id="${finalId}">${inner}</h${d}>`;
  });
  // Source list items get stable anchors (#src-S1) so the story and FAQ can link to the same entry.
  const at = html.indexOf('<h2 id="sources"');
  if (at >= 0) html = html.slice(0, at) + html.slice(at).replace(/<li>(\s*<strong>([A-Za-z]+\d+[a-z]?)<\/strong>)/g, '<li id="src-$2">$1');
  return { html: symbols(equations(html)) };
}
