import { track } from '@/lib/track';
import { markVisited } from '@/lib/visited';
/**
 * Story progress in localStorage "helunar.story": the chapter last opened (`at`) and the chapters read (left for a later
 * one). Opening the last chapter also adds "story" to helunar.visited, which the header reads.
 */
const KEY = 'helunar.story';
export interface Progress { at: number; read: number[] }

export function loadProgress(): Progress {
  try {
    const v = JSON.parse(localStorage.getItem(KEY) ?? '{}');
    const at = Number.isInteger(v?.at) ? v.at : 0;
    const read = Array.isArray(v?.read) ? v.read.filter((n: unknown): n is number => Number.isInteger(n)) : [];
    return { at, read };
  } catch { return { at: 0, read: [] }; }
}

function save(p: Progress) {
  try { localStorage.setItem(KEY, JSON.stringify(p)); } catch { /* storage blocked: nothing to remember */ }
}

/** Chapter n opened: the chapter open before it counts as read. */
export function openChapter(n: number, total: number) {
  const p = loadProgress();
  const read = new Set(p.read);
  if (p.at && p.at !== n) read.add(p.at);
  read.delete(n);
  save({ at: n, read: [...read].sort((a, b) => a - b) });
  track('story_chapter', { chapter: n });
  if (n === total) markVisited('story');
}

export function resetProgress() {
  try { localStorage.removeItem(KEY); } catch { /* nothing stored */ }
}

/** Chapter state for the index list: read (check), current (orange ring, "Continue") or next. */
export const stateOf = (p: Progress, n: number) => (p.at === n ? 'current' : p.read.includes(n) ? 'read' : 'next');
