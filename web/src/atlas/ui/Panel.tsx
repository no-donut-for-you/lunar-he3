import type { ComponentChildren } from 'preact';
import type { ClientT } from '@/i18n/client';
import type { Format } from '../format';
import { formatCoord } from '../geo';
import type { PlaceSummary } from '../summary';
import type { PlaceEvent } from '../timeline';
import { MiniNums } from './MiniNums';
import { Timeline } from './Timeline';
import { ValueCard } from './ValueCard';

export interface PanelProps {
  t: ClientT; f: Format; locale: string; sum: PlaceSummary; title: string | null; kindLabel: string | null; iau: string | null;
  percentile: number | null; median: number | null; loading: boolean; expanded: boolean;
  /** Map detail here in metres (near-side fine product), and the grid cell the numbers come from. */
  detailM: number | null; cellKm: number | null; events: PlaceEvent[]; model: string;
  compareN: number; inCompare: boolean; onCompare: () => void; onShare: () => void; onDownload: () => void;
  onClose: () => void; onExpand: () => void; onCollapse: () => void; children?: ComponentChildren;
}

const Ico = ({ d }: { d: string }) => <svg width="16" height="16" viewBox="0 0 16 16" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.5"><path d={d} /></svg>;
const LINK = 'M6.5 9.5 9.5 6.5M7 4.5l1.2-1.2a2.6 2.6 0 0 1 3.6 3.6L10.5 8M9 11.5l-1.2 1.2a2.6 2.6 0 0 1-3.6-3.6L5.5 8';
const DOWN = 'M8 2.5v8M4.5 7 8 10.5 11.5 7M3 13.5h10';

/**
 * Place report: on wide screens a 440 px panel on the end side, on phones a bottom sheet that opens as a summary
 * (value, range, how sure, three numbers, Add to compare) and expands to the full report.
 */
export function Panel(p: PanelProps) {
  const { t, f, sum } = p;
  const name = p.title ?? formatCoord(sum.point, 2);
  // Phones: drag the sheet up to open the full report, down to go back to the summary or close.
  let y0: number | null = null;
  const onTouchStart = (e: TouchEvent) => { y0 = (e.currentTarget as HTMLElement).scrollTop <= 0 ? e.touches[0].clientY : null; };
  const onTouchEnd = (e: TouchEvent) => {
    if (y0 == null) return;
    const dy = e.changedTouches[0].clientY - y0;
    if (dy < -40 && !p.expanded) p.onExpand();
    else if (dy > 80) (p.expanded ? p.onCollapse : p.onClose)();
    y0 = null;
  };
  return (
    <section class={`sheet report${p.expanded ? ' open' : ' peek'}`} aria-labelledby="place-h" onTouchStart={onTouchStart} onTouchEnd={onTouchEnd}>
      <div class="grab" aria-hidden="true" />
      <header class="rp-head">
        <p class="crumbs">{t('atlas.title')} / {p.kindLabel ?? t('inspect.here')}{p.title && <> / {p.title}</>}</p>
        <button type="button" class="icon-btn" onClick={p.onClose} aria-label={t('atlas.close')}>
          <svg width="14" height="14" viewBox="0 0 14 14" aria-hidden="true"><path d="M2 2l10 10M12 2 2 12" stroke="currentColor" stroke-width="1.6" /></svg>
        </button>
      </header>
      <h2 id="place-h" class={p.title ? 'rp-name display' : 'rp-name coord'}>{name}</h2>
      <p class="rp-sub">{[p.iau, formatCoord(sum.point, 1), p.kindLabel].filter(Boolean).join(' · ')}</p>
      <div class="rp-actions">
        <button type="button" class="btn btn-primary rp-compare" aria-pressed={p.inCompare} onClick={p.onCompare}>
          {p.inCompare ? t('inspect.inCompare') : t('inspect.compare')} <span class="num">{t('report.ofMax', { n: p.compareN, max: 3 })}</span>
        </button>
        <button type="button" class="icon-btn lg" onClick={p.onShare} aria-label={t('report.copyLink')} title={t('report.copyLink')}><Ico d={LINK} /></button>
        <button type="button" class="icon-btn lg rp-dl" onClick={p.onDownload} aria-label={t('report.download')} title={t('report.download')}><Ico d={DOWN} /></button>
      </div>
      <ValueCard t={t} f={f} sum={sum} area={!!sum.site} percentile={p.percentile} median={p.median} loading={p.loading} detailM={p.detailM} cellKm={p.cellKm} />
      <MiniNums t={t} f={f} sum={sum} />
      <div class="rp-full">
        <Timeline t={t} f={f} events={p.events} model={p.model} he3={sum.he3} low={sum.low} high={sum.high} locale={p.locale} />
        {p.expanded ? p.children : <button type="button" class="btn rp-more" onClick={p.onExpand}>{t('report.more')}</button>}
      </div>
      {!p.expanded && <button type="button" class="link rp-swipe" onClick={p.onExpand}>{t('report.swipe')}</button>}
    </section>
  );
}
