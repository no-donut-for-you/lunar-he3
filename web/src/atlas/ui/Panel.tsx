import type { ComponentChildren } from 'preact';
import type { ClientT } from '@/i18n/client';
import type { Format } from '../format';
import { formatCoord } from '../geo';
import type { PlaceSummary } from '../summary';
import type { Site } from '../types';
import { Nums } from './Nums';
import { Value, oneLine } from './Value';

export interface PanelProps {
  t: ClientT; f: Format; sum: PlaceSummary; title: string | null; kindLabel: string | null;
  percentile: number | null; loading: boolean; expanded: boolean;
  /** The place page (named places); a free point opens its report in the panel instead. */
  placeHref: string | null; next: { site: Site; he3: number | null } | null;
  compareN: number; inCompare: boolean; onCompare: () => void; onOpenCompare: () => void; onShare: () => void; onNext: (s: Site) => void;
  onClose: () => void; onExpand: () => void; onCollapse: () => void; children?: ComponentChildren;
}

const LINK = 'M6.5 9.5 9.5 6.5M7 4.5l1.2-1.2a2.6 2.6 0 0 1 3.6 3.6L10.5 8M9 11.5l-1.2 1.2a2.6 2.6 0 0 1-3.6-3.6L5.5 8';

/**
 * Place panel (design v2): 420 px on the end side, a bottom sheet on phones. Kind and coordinates, name, the value
 * with its range, one sentence, three numbers, Full report, Compare, copy link and the next richest place. Nothing else:
 * the rest is on the place page, or, for a free point, in the report that opens here.
 */
export function Panel(p: PanelProps) {
  const { t, f, sum } = p;
  const name = p.title ?? formatCoord(sum.point, 2);
  const line = oneLine(t, f, sum, p.percentile);
  // Phones: drag the sheet down to close it, up to open the full report (the place page, or the report in the sheet).
  let y0: number | null = null;
  const onTouchStart = (e: TouchEvent) => { y0 = (e.currentTarget as HTMLElement).scrollTop <= 0 ? e.touches[0].clientY : null; };
  const onTouchEnd = (e: TouchEvent) => {
    const dy = y0 == null ? 0 : e.changedTouches[0].clientY - y0;
    y0 = null;
    if (dy > 80) (p.expanded ? p.onCollapse : p.onClose)();
    else if (dy < -60 && !p.expanded) { if (p.placeHref) location.assign(p.placeHref); else p.onExpand(); }
  };
  return (
    <section class={`sheet report${p.expanded ? ' open' : ''}`} aria-labelledby="place-h" onTouchStart={onTouchStart} onTouchEnd={onTouchEnd}>
      <div class="grab" aria-hidden="true" />
      <header class="rp-head">
        <p class="rp-sub">{[p.kindLabel ?? t('inspect.here'), formatCoord(sum.point, 1)].join(' · ')}</p>
        <button type="button" class="x-btn" onClick={p.onClose} aria-label={t('atlas.close')}>
          <svg width="14" height="14" viewBox="0 0 14 14" aria-hidden="true"><path d="M2 2l10 10M12 2 2 12" stroke="currentColor" stroke-width="1.5" /></svg>
        </button>
      </header>
      <h2 id="place-h" class={p.title ? 'rp-name display' : 'rp-name coord'}>{name}</h2>
      <Value t={t} f={f} sum={sum} loading={p.loading} />
      {line && <p class="rp-line">{line}</p>}
      {sum.he3 != null && <Nums t={t} f={f} sum={sum} n={3} />}
      {p.expanded ? (
        <div class="rp-full">
          <button type="button" class="link back-arrow rp-back" onClick={p.onCollapse}>{t('atlas.p.back')}</button>
          {p.children}
        </div>
      ) : (
        <>
          <div class="rp-actions">
            {p.placeHref
              ? <a class="btn btn-primary btn-arrow rp-full-btn" href={p.placeHref}>{t('report.more')}</a>
              : <button type="button" class="btn btn-primary btn-arrow rp-full-btn" onClick={p.onExpand}>{t('report.more')}</button>}
            {p.inCompare
              ? <button type="button" class="link rp-cmp" onClick={p.onOpenCompare}>{t('compare.open', { n: p.compareN })}</button>
              : <button type="button" class="link rp-cmp plus" onClick={p.onCompare}>{t('atlas.p.compare')}</button>}
            <button type="button" class="x-btn" onClick={p.onShare} aria-label={t('report.copyLink')} title={t('report.copyLink')}>
              <svg width="16" height="16" viewBox="0 0 16 16" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.5"><path d={LINK} /></svg>
            </button>
          </div>
          {p.next && (
            <p class="rp-next">{t('atlas.p.nextLead')}{' '}
              <button type="button" class="link" onClick={() => p.onNext(p.next!.site)}>
                {p.next.he3 != null ? t('atlas.p.next', { name: t(`sites.${p.next.site.id}.name`), v: f.ppb(p.next.he3) }) : t(`sites.${p.next.site.id}.name`)}
              </button>
            </p>
          )}
        </>
      )}
    </section>
  );
}
