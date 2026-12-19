/** Reading time from text or HTML: words at 200 a minute, CJK characters at 450 (Korean is counted by words). */
const CJK = /[぀-ヿ㐀-鿿]/g;

export const plainText = (html: string) => html.replace(/<(script|style|math)[\s\S]*?<\/\1>/g, ' ').replace(/<[^>]+>/g, ' ').replace(/&[#\w]+;/g, ' ');

export function readSecs(text: string) {
  const cjk = (text.match(CJK) ?? []).length;
  const words = text.replace(CJK, ' ').split(/\s+/).filter((w) => /[\p{L}\p{N}]/u.test(w)).length;
  return (words / 200 + cjk / 450) * 60;
}

export const readMinutes = (text: string) => Math.max(1, Math.round(readSecs(text) / 60));
