import { useEffect, useState } from 'preact/hooks';

const KEY = 'helunar.atlasGuide';
const read = () => { try { return localStorage.getItem(KEY) === 'done'; } catch { return false; } };
const save = () => { try { localStorage.setItem(KEY, 'done'); } catch { /* private mode: the guide simply shows again */ } };

/**
 * First-visit guide: 1 choose what to see (helium-3 is already on), 2 open a place, 3 compare two or more.
 * Steps tick by themselves; once all three are done, or on Skip, it is stored and never shown again.
 */
export function useGuide(picked: boolean, compared: boolean) {
  const [hidden, setHidden] = useState(read);
  const [seenPick, setSeenPick] = useState(picked);
  const [seenCompare, setSeenCompare] = useState(compared);
  useEffect(() => { if (picked) setSeenPick(true); }, [picked]);
  useEffect(() => { if (compared) setSeenCompare(true); }, [compared]);
  const steps = [true, seenPick, seenCompare];
  const all = steps.every(Boolean);
  const dismiss = () => { setHidden(true); save(); };
  useEffect(() => {
    if (!all || hidden) return;
    const id = setTimeout(dismiss, 4000);
    return () => clearTimeout(id);
  }, [all, hidden]);
  return { show: !hidden, steps, dismiss };
}
