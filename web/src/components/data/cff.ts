/** The few CITATION.cff fields a citation needs, read without a YAML dependency. */
export interface Cff { title?: string; version?: string; date?: string; authors: string[]; doi?: string; license?: string }

const field = (cff: string, key: string) => cff.match(new RegExp(`^${key}:\\s*"?([^"\\n]+?)"?\\s*$`, 'm'))?.[1];

export function parseCff(cff = ''): Cff {
  const authorsBlock = cff.match(/^authors:\n((?:\s+.*\n?)*)/m)?.[1] ?? '';
  const authors = [...authorsBlock.matchAll(/name:\s*"?([^"\n]+?)"?\s*$/gm)].map((m) => m[1]);
  return {
    title: field(cff, 'title'), version: field(cff, 'version'), date: field(cff, 'date-released'),
    authors, doi: field(cff, 'doi'), license: field(cff, 'license'),
  };
}
