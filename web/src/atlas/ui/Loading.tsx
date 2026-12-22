import type { ComponentChildren } from 'preact';
import { useEffect, useState } from 'preact/hooks';
import { DOTS, MARK_BOX, MARK_R } from '@/components/mark';

/** A loading line: the wave of the six dots (Logo.astro `wave`, still for readers who prefer less motion) and what is loading.
 * `after`: milliseconds it stays silent, for a wait that is usually over before anyone notices. */
export function Loading({ children, class: cls = '', after = 0 }: { children: ComponentChildren; class?: string; after?: number }) {
  const [on, setOn] = useState(!after);
  useEffect(() => { if (on) return; const id = setTimeout(() => setOn(true), after); return () => clearTimeout(id); }, []);
  if (!on) return null;
  return (
    <p class={`loading ${cls}`} role="status">
      <svg class="dots wave" width="18" height="18" viewBox={MARK_BOX} aria-hidden="true">
        {DOTS.map(([cx, cy], i) => <circle key={i} cx={cx} cy={cy} r={MARK_R} style={{ '--i': i }} />)}
      </svg>
      {children}
    </p>
  );
}
