/** Anchor id for a glossary term: the part before any bracket, lower case, e.g. "Mare (plural: maria)" -> "mare". */
export const termId = (term: string) =>
  term.split('(')[0].trim().toLowerCase().normalize('NFKD').replace(/[̀-ͯ]/g, '').replace(/[^\p{L}\p{N}]+/gu, '-').replace(/^-|-$/g, '') || 'term';

/** First letter for A to Z grouping, or null for scripts without an alphabet index. */
export const letterOf = (term: string) => {
  const ch = term.normalize('NFKD').match(/\p{L}/u)?.[0]?.toUpperCase();
  return ch && /[A-Z]/.test(ch) ? ch : null;
};
