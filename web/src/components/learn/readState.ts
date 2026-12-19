/** Learn pages the reader has finished, kept in localStorage "helunar.learn.read" (a JSON array of page ids). */
const KEY = 'helunar.learn.read';
export const LEARN_PAGES = ['faq', 'method', 'data', 'about'] as const;

export function readPages(): string[] {
  try { const v = JSON.parse(localStorage.getItem(KEY) ?? '[]'); return Array.isArray(v) ? v.filter((x) => typeof x === 'string') : []; } catch { return []; }
}

export function markRead(id: string) {
  try { const v = readPages(); if (!v.includes(id)) localStorage.setItem(KEY, JSON.stringify([...v, id])); } catch { /* storage blocked: nothing to remember */ }
}

/** Marks the page read once the element at its end scrolls into view. */
export function markReadAtEnd(id: string, end: Element | null) {
  if (!end) return;
  const io = new IntersectionObserver((es) => { if (es.some((e) => e.isIntersecting)) { markRead(id); io.disconnect(); } });
  io.observe(end);
}
