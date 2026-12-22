/** Splits an answer into its first sentence (the short answer) and the rest. */
export function splitAnswer(a: string): [string, string] {
  const text = a.replace(/\s+/g, ' ').trim();
  const m = text.match(/^(.+?[.!?。！？])\s+(.+)$/u);
  return m ? [m[1], m[2]] : [text, ''];
}

/** The sentences of a text in its own language (no spaces needed after 。), white space folded. */
export function sentences(text: string, locale: string): string[] {
  const seg = new Intl.Segmenter(locale, { granularity: 'sentence' });
  return [...seg.segment(text.replace(/\s+/g, ' ').trim())].map((x) => x.segment.trim()).filter(Boolean);
}
