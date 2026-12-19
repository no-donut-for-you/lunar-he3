/** Sections the reader has finished, kept in localStorage "helunar.visited" (a JSON array of step ids). */
const KEY = 'helunar.visited';

export function visited(): string[] {
  try { const v = JSON.parse(localStorage.getItem(KEY) ?? '[]'); return Array.isArray(v) ? v.filter((x) => typeof x === 'string') : []; } catch { return []; }
}

export function markVisited(id: string) {
  try { const v = visited(); if (!v.includes(id)) localStorage.setItem(KEY, JSON.stringify([...v, id])); } catch { /* private mode: ignore */ }
}
