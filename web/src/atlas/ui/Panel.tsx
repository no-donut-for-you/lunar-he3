import type { ComponentChildren } from 'preact';
import type { ClientT } from '@/i18n/client';
import type { Format } from '../format';
import { formatCoord } from '../geo';
import type { PlaceSummary } from '../summary';
import type { Site } from '../types';
import { Rows } from './Rows';
import { Value, rankLine } from './Value';
import { useSheet } from './useSheet';
import { XButton } from './XButton';

export interface PanelProps {
  t: ClientT; f: Format; sum: PlaceSummary; title: string | null; kindLabel: string | null; blurb: string | null;
  /** Top of the helium-3 scale, so the range bar reads like the legend. */
  max: number;
  percentile: number | null; loading: boolean; expanded: boolean; copied: boolean;
  /** The place page (named places); a free point opens its report in the panel instead. */
  placeHref: string | null; next: { site: Site; he3: number | null } | null;
  compareN: number; inCompare: boolean; onCompare: () => void; onOpenCompare: () => void; onShare: () => void; onNext: (s: Site) => void;
  onClose: () => void; onExpand: () => void; onCollapse: () => void; children?: ComponentChildren;
}

/**
 * The place on show: name, value with its range, one sentence, four numbers, Full report, Compare and the next richest
 * place, straight on the background. A column at the end side on wide screens. On small ones it comes up from below with
 * the name, the value and the button; scrolling or swiping up brings the rest, swiping down puts it away.
 */
export function Panel(p: PanelProps) {
  const { t, f, sum } = p;
  const { tall, props } = useSheet(`${sum.point.lat},${sum.point.lon}`, p.expanded ? p.onCollapse : p.onClose);
  const name = p.title ?? formatCoord(sum.point, 2);
  const rank = rankLine(t, p.percentile);
  const more = t('report.more');
  return (
    <section {...props} class={`sheet report${p.expanded ? ' open' : ''}${tall ? ' tall' : ''}`} aria-labelledby="place-h">
      <p class="kicker rp-kind">{p.kindLabel ?? t('inspect.here')}</p>
      <XButton class="rp-x" label={t('atlas.close')} onClick={p.onClose} />
      <h2 id="place-h" class="rp-name">{name}</h2>
      <Value t={t} f={f} sum={sum} loading={p.loading} max={p.max} />
      {p.blurb && <p class="rp-blurb">{p.blurb}</p>}
      <Rows t={t} f={f} sum={sum} />
      {p.expanded ? (
        <div class="rp-full">
          <button type="button" class="link back-arrow" onClick={p.onCollapse}>{t('atlas.p.back')}</button>
          {p.children}
        </div>
      ) : (
        <>
          <div class="rp-actions">
            {p.placeHref
              ? <a class="btn btn-primary btn-arrow" href={p.placeHref}>{more}</a>
              : <button type="button" class="btn btn-primary btn-arrow" onClick={p.onExpand}>{more}</button>}
            {p.inCompare
              ? <button type="button" class="btn btn-outline" onClick={p.onOpenCompare}>{t('compare.open', { n: p.compareN })}</button>
              : <button type="button" class="btn btn-outline plus" onClick={p.onCompare}>{t('atlas.p.compare')}</button>}
          </div>
          {p.next && (
            <p class="rp-next">{t('atlas.p.nextLead')}{' '}
              <button type="button" class="link" onClick={() => p.onNext(p.next!.site)}>
                {p.next.he3 != null ? t('atlas.p.next', { name: t(`sites.${p.next.site.id}.name`), v: f.ppb(p.next.he3) }) : t(`sites.${p.next.site.id}.name`)}
              </button>
            </p>
          )}
          <p class="rp-foot">{rank && <span>{rank}</span>} <button type="button" class="link" onClick={p.onShare}>{t(p.copied ? 'report.copied' : 'report.copyLink')}</button></p>
        </>
      )}
    </section>
  );
}
