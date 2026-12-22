import { describe, expect, it } from 'vitest';
import ja from '@/i18n/locales/ja.json';
import zh from '@/i18n/locales/zh-Hans.json';
import { phrases, typo, typoHtml, unfold } from './typo';

describe('typo', () => {
  it('keeps a number with its unit and hélium with its 3', () => {
    expect(typo('about 5 to 7 ppb in 3 m, {low} km away')).toBe('about 5 to 7\u00a0ppb in 3\u00a0m, {low}\u00a0km away');
    expect(typo('5 tonnes of 9 metals')).toBe('5 tonnes of 9 metals');
    expect(typo('etwa 57 % der Menge')).toBe('etwa 57\u00a0% der Menge');
    expect(typo('L’hélium 3 lunaire')).toBe('L’hélium\u00a03 lunaire');
  });
  it('writes Japanese and Chinese without spaces after punctuation or at folded lines', () => {
    expect(typo('非常稀薄。 Helunar 标出它')).toBe('非常稀薄。Helunar 标出它');
    expect(typo('平均で約1 ppb')).toBe('平均で約\u20601\u00a0ppb');
    expect(unfold('ヘリウム3に変わる\n放射性の気体')).toBe('ヘリウム3に変わる放射性の気体');
  });
});

describe('phrases', () => {
  it('never cuts a word of the home title', () => {
    expect(phrases(ja.home.title)).toEqual(['月の', 'ヘリウム3に、', 'もう', '買い手が', 'つきました']);
    expect(phrases(zh.home.title)).toEqual(['还在', '月球上的', '氦-3，', '已经有', '买家', '签约']);
  });
  it('keeps prices, counts and helium-3 whole', () => {
    expect(phrases('ガス1リットルで$1,900から$2,600')).toEqual(['ガス1リットルで', '$1,900から', '$2,600']);
    expect(phrases('氦-3能为地球供电吗？')).toEqual(['氦-3能', '为地球', '供电吗？']);
  });
});

describe('typoHtml', () => {
  it('works on text only', () => {
    expect(typoHtml('<p title="helium-3 at 5 ppb">helium-3 at 5 ppb</p>')).toBe('<p title="helium-3 at 5 ppb"><span class="nb">helium-3</span> at 5\u00a0ppb</p>');
    expect(typoHtml('<p>LHA-1.3 and Chang’e-5</p>')).toBe('<p><span class="nb">LHA-1.3</span> and <span class="nb">Chang’e-5</span></p>');
    const untouched = '<head><title>helium-3</title></head><script>"helium-3"</script><code>x-3 5 m</code><astro-island><p>helium-3</p></astro-island><!-- helium-3 -->';
    expect(typoHtml(untouched)).toBe(untouched);
  });
  it('breaks Japanese titles between phrases and leaves entities whole', () => {
    expect(typoHtml('<h2 id="a">ガスに、買い手が</h2><p>買い手が</p>')).toBe('<h2 id="a">ガスに、<wbr>買い手が</h2><p>買い手が</p>');
    expect(typoHtml('<h2>地図&amp;記録</h2>')).toBe('<h2>地図<wbr>&amp;<wbr>記録</h2>');
  });
});
