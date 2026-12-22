/**
 * Line breaks a reader never notices because they are right: a number stays with its unit, "helium-3" and "hélium 3" stay in
 * one piece, and Japanese and Chinese titles break between phrases, not inside a word. The pages get it from middleware.ts
 * (typoHtml), the atlas and the other islands from their dictionary (typo).
 */
const NBSP = '\u00a0';
const UNIT = /([\d}]) (?=(?:ppb|wt%|%|km²?|kg|t|m|L|°C)(?![A-Za-zÀ-ÿ\d]))/g;

/** The repairs a plain text can carry: spaces that must not break, "about" kept with its number, no space after CJK punctuation. */
export const typo = (s: string) => s
  .replace(UNIT, `$1${NBSP}`)
  .replace(/(hélium) (?=3)/gi, `$1${NBSP}`)
  .replace(/([約约])(?=\d)/g, '$1\u2060')
  .replace(/([、。！，：；？）」』]) +/g, '$1');

/** YAML folds long lines with a space, which Japanese and Chinese do not write. */
export const unfold = (s: string) => s.replace(/([\u3000-\u30ff\u3400-\u9fff\uff00-\uffef])\s+(?=[\u3000-\u30ff\u3400-\u9fff\uff00-\uffef])/g, '$1');

/** A function through every string of a parsed doc or dictionary. */
export function mapStrings<T>(x: T, fn: (s: string) => string): T {
  if (typeof x === 'string') return fn(x) as T;
  if (Array.isArray(x)) return x.map((y) => mapStrings(y, fn)) as T;
  if (x && typeof x === 'object' && !(x instanceof Date)) return Object.fromEntries(Object.entries(x).map(([k, y]) => [k, mapStrings(y, fn)])) as T;
  return x;
}

const HAN = '\\u3400-\\u9fff', KANA = '\\u3040-\\u30ff', CJK = new RegExp(`[${HAN}${KANA}]`);
const re = (s: string) => new RegExp(s, 'u');
/** What never starts a line: closing punctuation, spaces, a Chinese particle. */
const TAIL = re('^[\\s、。！，：；？）」』・…%°·-]+$'), TAIL_ZH = re('^[的了到着过们里上中下内吗呢来计]$');
/** What never ends one: an opening bracket, a currency sign, a short Chinese or Japanese word that leads the next. */
const HEAD = re('[（「『$第約约]$'), HEAD_ZH = re('^[还不没很最每这那一从在和与是有为对把被向至共]$');
/** After a case particle a longer hiragana word opens a new phrase, unless it is itself an ending. */
const PARTICLE = re('[がはをにでともへの]$'), ENDING = re('^(から|まで|より|だけ|など|です|ます|ない|では|には|とは|でも|にも)$');

function glued(prev: string, w: string, ja: boolean): boolean {
  if (TAIL.test(w) || HEAD.test(prev)) return true;
  if (/[\x21-\x7e\u00a0]$/.test(prev) && /^[\x21-\x7e]/.test(w)) return true;       // US$1,900, helium-3, &amp;
  if (/\d$/.test(prev) || (/[ァ-ヶー]$/.test(prev) && /^\d/.test(w))) return true;   // 9つ, 1リットル, ヘリウム3
  if (!ja) return TAIL_ZH.test(w) || HEAD_ZH.test(prev) || (re(`^[${HAN}]$`).test(prev) && re(`^[${HAN}]$`).test(w));
  return /^[ぁ-ゖ]+$/.test(w) && !/[、。！？]$/.test(prev) && !(PARTICLE.test(prev) && w.length > 1 && !ENDING.test(w));
}

/** A Japanese or Chinese title cut where a line may end. */
export function phrases(text: string): string[] {
  const ja = re(`[${KANA}]`).test(text), out: string[] = [];
  for (const { segment: w } of new Intl.Segmenter(ja ? 'ja' : 'zh', { granularity: 'word' }).segment(text)) {
    const prev = out.at(-1);
    if (prev !== undefined && glued(prev, w, ja)) out[out.length - 1] += w; else out.push(w);
  }
  return out;
}

const SKIP = 'head|script|style|textarea|select|svg|math|pre|code|astro-island';
const NODES = new RegExp(`<(${SKIP})\\b[\\s\\S]*?</\\1>|<!--[\\s\\S]*?-->|<(?:[^>"']|"[^"]*"|'[^']*')+>|[^<]+`, 'gi');
const NAME = /[A-Za-zÀ-ÿ'’]+-\d+(?:\.\d+)*|ヘリウム3|氦-3/g;

/** The same for a built page: its text only, never tags, code, formulas or islands. */
export function typoHtml(html: string): string {
  let title = false;
  return html.replace(NODES, (node) => {
    if (node[0] === '<') {
      const tag = /^<(\/?)h[1-3]\b/i.exec(node);
      if (tag) title = !tag[1];
      return node;
    }
    const text = typo(node);
    return title && CJK.test(text) ? phrases(text).join('<wbr>') : text.replace(NAME, '<span class="nb">$&</span>');
  });
}
