import { useLayoutEffect, useRef } from 'preact/hooks';
import type { ClientT } from '@/i18n/client';
import type { Format } from '../format';
import { HE3_MAX_LAT } from '../reading';
import type { Point } from '../types';

export interface Hover { x: number; y: number; w: number; h: number; p: Point }

/** Desktop readout by the cursor, plain text over the map: helium-3 with its range, or why there is none, then the coordinates. Visual only: the same numbers open with a click.
 * `whole`: the whole grid is in; before that only the blocks around a picked place are, and an empty value elsewhere is still loading. */
export function HoverTip({ t, f, hover, v, whole }: { t: ClientT; f: Format; hover: Hover; v: Record<string, number | null>; whole: boolean }) {
  const el = useRef<HTMLDivElement>(null);
  // names under the readout step aside while it is there
  useLayoutEffect(() => {
    const r = [...el.current!.children].map((c) => c.getBoundingClientRect()), names = [...document.querySelectorAll('.names > span')];
    names.forEach((n) => { const b = n.getBoundingClientRect(); n.classList.toggle('under', r.some((a) => a.left < b.right && b.left < a.right && a.top < b.bottom && b.top < a.bottom)); });
    return () => names.forEach((n) => n.classList.remove('under'));
  });
  const none = Math.abs(hover.p.lat) > HE3_MAX_LAT ? t('atlas.hoverPolar', { lat: HE3_MAX_LAT }) : t(whole ? 'report.level.none' : 'atlas.loadingData');
  const flip = hover.x > hover.w - 260, up = hover.y > hover.h - 90;
  return (
    <div ref={el} class={`hover-tip${flip ? ' flip' : ''}`} aria-hidden="true" style={{ transform: `translate(${Math.round(hover.x + (flip ? -18 : 18))}px, ${Math.round(hover.y + (up ? -58 : 16))}px)` }}>
      {v.he3 != null ? (
        <span class="ht-v num">{f.ppb(v.he3)} {t('units.ppb')}{v.he3_low != null && v.he3_high != null && <small> {t('inspect.range', { low: f.ppb(v.he3_low), high: f.ppb(v.he3_high) })}</small>}</span>
      ) : <span>{none}</span>}
      <span class="num">{f.coord(t, hover.p, 1)}</span>
    </div>
  );
}
