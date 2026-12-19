/** Splits an answer into its first sentence (the short answer) and the rest. */
export function splitAnswer(a: string): [string, string] {
  const text = a.replace(/\s+/g, ' ').trim();
  const m = text.match(/^(.+?[.!?。！？])\s+(.+)$/u);
  return m ? [m[1], m[2]] : [text, ''];
}
