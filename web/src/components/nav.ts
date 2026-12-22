/** The five sections of the site, Atlas first because it is the product. */
export const STEPS = [
  { id: 'atlas', page: 'atlas' },
  { id: 'story', page: 'story' },
  { id: 'market', page: 'market' },
  { id: 'learn', page: 'learn' },
  { id: 'data', page: 'learn/data' },
] as const;
export type StepId = (typeof STEPS)[number]['id'];

const LABEL: Record<StepId, string> = { atlas: 'nav.atlas', story: 'nav.home', market: 'nav.market', learn: 'nav.learn', data: 'nav.dataShort' };
export const stepLabel = (id: StepId) => LABEL[id];

/** Section of a page; the longest match wins, so Data is not also Learn. */
export const stepOf = (page: string): StepId | null => {
  const hits = STEPS.filter((s) => page === s.page || page.startsWith(`${s.page}/`));
  return hits.sort((a, b) => b.page.length - a.page.length)[0]?.id ?? null;
};
