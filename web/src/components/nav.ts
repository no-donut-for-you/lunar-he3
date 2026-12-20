/** The four sections of the site, Atlas first because it is the product. `id` is also the key stored in localStorage helunar.visited. */
export const STEPS = [
  { id: 'atlas', page: 'atlas' },
  { id: 'story', page: '' },
  { id: 'market', page: 'market' },
  { id: 'learn', page: 'learn' },
] as const;
export type StepId = (typeof STEPS)[number]['id'];

export const stepOf = (page: string): StepId | null => {
  if (page === '') return 'story';
  for (const s of STEPS) if (s.page && (page === s.page || page.startsWith(`${s.page}/`))) return s.id;
  return null;
};
