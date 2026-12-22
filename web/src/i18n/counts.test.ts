import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { describe, expect, it } from 'vitest';

// The interface spells these counts out ("Nine short chapters", "Fifteen questions"), so a new chapter or question must change the text too.
const LANGS = ['en', 'de', 'es', 'fr', 'ja', 'ko', 'pt-br', 'zh-hans'];
const items = (lang: string, doc: string, list: string) => {
  const text = readFileSync(join(__dirname, `../../../content/${lang}/${doc}.md`), 'utf8');
  return text.slice(text.indexOf(`\n${list}:`)).match(/^ {2}- id: /gm)?.length ?? 0;
};

describe('counts written in the interface', () => {
  it.each(LANGS)('%s has nine chapters and fifteen questions', (lang) => {
    expect(items(lang, 'story', 'chapters')).toBe(9);
    expect(items(lang, 'faq', 'questions')).toBe(15);
  });
});
