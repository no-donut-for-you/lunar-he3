import type { ClientT } from '@/i18n/client';
import type { Format } from '../format';
import { formatCoord } from '../geo';
import type { Point } from '../types';

export interface Hover { x: number; y: number; w: number; h: number; p: Point; v: Record<string, number | null> }

/** Desktop readout under the cursor: He-3 value and range, coordinates. Visual only: the same numbers open with a click. */
export function HoverTip({ t, f, hover, polar, lowBelow }: { t: ClientT; f: Format; hover: Hover; polar: boolean; lowBelow?: number }) {
  const { v } = hover;
  return (
    <div class="hover-tip" aria-hidden="true" style={{ transform: `translate(${Math.round(hover.x > hover.w - 280 ? hover.x - 268 : hover.x + 18)}px, ${Math.round(hover.y > hover.h - 120 ? hover.y - 104 : hover.y + 18)}px)` }}>
      <span class="ht-k">{t('atlas.hover')}</span>
      {polar ? <span class="ht-none">{t('atlas.hoverPolar')}</span> : v.he3 != null ? (
        <span class="ht-v num">{f.ppb(v.he3)} {t('units.ppb')}{v.he3_low != null && v.he3_high != null && <small> {t('inspect.range', { low: f.ppb(v.he3_low), high: f.ppb(v.he3_high) })}</small>}</span>
      ) : <span class="ht-none">{t('atlas.loadingData')}</span>}
      {!polar && v.he3 != null && lowBelow != null && v.he3 < lowBelow && <span class="ht-low">{t('atlas.hoverLow', { v: f.ppb(lowBelow) })}</span>}
      <span class="ht-c num">{formatCoord(hover.p, 1)} · {t('atlas.clickReport')}</span>
    </div>
  );
}
