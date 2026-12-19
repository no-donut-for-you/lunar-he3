import { readFile } from 'node:fs/promises';
import { join } from 'node:path';

/** Noto Sans package per CJK locale (OFL 1.1, bundled by @fontsource). */
const PKG: Record<string, string> = { 'zh-Hans': 'noto-sans-sc', ja: 'noto-sans-jp', ko: 'noto-sans-kr' };

type Range = [number, number];
const parseRanges = (s: string): Range[] =>
  s.split(',').map((r) => r.trim().replace(/^U\+/i, '')).map((r) => {
    const [a, b] = r.split('-');
    return [parseInt(a, 16), parseInt(b ?? a, 16)];
  });

/**
 * Satori needs whole font files, and Noto CJK ships as ~120 unicode subsets per weight.
 * Load only the subsets that hold the characters of this card.
 */
export async function cjkFonts(code: string, text: string, weights: number[]) {
  const pkg = PKG[code];
  if (!pkg) return [];
  const dir = join(process.cwd(), 'node_modules/@fontsource', pkg);
  const chars = [...new Set([...text].map((c) => c.codePointAt(0) ?? 0))];
  const out: { name: string; data: Buffer; weight: 400 | 600; style: 'normal' }[] = [];
  for (const w of weights) {
    const css = await readFile(join(dir, `${w}.css`), 'utf8');
    for (const block of css.split('@font-face').slice(1)) {
      const file = /files\/([^)'"]+\.woff)(?!2)/.exec(block)?.[1];
      const range = /unicode-range:\s*([^;]+);/.exec(block)?.[1];
      if (!file || !range) continue;
      const rs = parseRanges(range);
      if (chars.some((c) => rs.some(([a, b]) => c >= a && c <= b))) {
        out.push({ name: `Noto${file.split('-').at(-3)}`, data: await readFile(join(dir, 'files', file)), weight: w as 400 | 600, style: 'normal' });
      }
    }
  }
  return out;
}
