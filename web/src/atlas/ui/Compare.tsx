import type { ClientT } from '@/i18n/client';
import { RangeBar } from '@/components/ui/RangeBar';
import type { Format } from '../format';
import type { Point } from '../types';
import { largest, overlaps, type PlaceSummary } from '../summary';
import { Kind } from './Kind';
import { Loading } from './Loading';
import { placeRows } from './Rows';
import { noValue, sampleLabel } from './Value';
import { groundRows } from './GroundFacts';
import { XButton } from './XButton';

export interface CompareItem { sum: PlaceSummary; title: string; kindLabel: string | null }
interface Props {
  t: ClientT; f: Format; items: CompareItem[]; loading: boolean; copied: boolean;
  onRemove: (i: number) => void; onClear: () => void; onClose: () => void; onFocus: (p: Point) => void; onShare: () => void; onCsv: () => void;
}

/** Compare: up to three places side by side on the background, each with its value, range and the same short table. */
export function Compare({ t, f, items, loading, copied, onRemove, onClear, onClose, onFocus, onShare, onCsv }: Props) {
  const sums = items.map((i) => i.sum);
  const top = largest(sums);
  const over = overlaps(sums);
  const max = Math.max(1, ...sums.map((s) => s.high ?? s.he3 ?? 0)) * 1.05;
  return (
    <section class="sheet compare" aria-labelledby="cmp-h">
      <header class="cmp-head">
        <h2 id="cmp-h">{items.length > 1 ? t('compare.side', { n: items.length }) : t('compare.title')}</h2>
        {items.length > 0 && (
          <div class="cmp-actions">
            <button type="button" class="link" onClick={onShare}>{t(copied ? 'report.copied' : 'compare.share')}</button>
            <button type="button" class="link" onClick={onCsv}>{t('compare.csv')}</button>
            <button type="button" class="link quiet" onClick={onClear}>{t('compare.clear')}</button>
          </div>
        )}
        <XButton label={t('atlas.close')} onClick={onClose} />
      </header>
      {over.length > 0 && <p class="cmp-note" role="note">{t('compare.overlap', { a: items[over[0][0]].title, b: items[over[0][1]].title })}</p>}
      {!items.length ? <p class="cmp-note">{t('compare.empty')}</p> : (
        <ul class="cmp-cols">
          {items.map((it, n) => {
            const s = it.sum;
            return (
              <li key={`${s.point.lat},${s.point.lon}`} class="cmp-col">
                <div class="cmp-col-head">
                  <button type="button" class="cmp-name" onClick={() => onFocus(s.point)}>{it.title}</button>
                  <XButton label={`${t('compare.remove')}: ${it.title}`} onClick={() => onRemove(n)} />
                </div>
                <p class="cmp-kind">{[it.kindLabel ?? t('inspect.here'), n === top && t('compare.highest')].filter(Boolean).join(' · ')}</p>
                {s.he3 != null ? (
                  <>
                    <div class="cmp-val"><p class="pv-num"><span class="num-big">{f.ppb(s.he3)}</span> <span class="pv-unit">{t('units.ppb')}</span></p><Kind t={t} kind="modelled" /></div>
                    <RangeBar low={s.low ?? s.he3} central={s.he3} high={s.high ?? s.he3} min={0} max={max}
                      lowLabel={f.ppb(s.low ?? s.he3)} highLabel={f.ppb(s.high ?? s.he3)}
                      label={t('report.rangeLabel', { c: f.ppb(s.he3), low: f.ppb(s.low ?? s.he3), high: f.ppb(s.high ?? s.he3) })} />
                  </>
                ) : loading ? <Loading>{t('atlas.loadingData')}</Loading> : <p class="pv-none">{noValue(t, s.point.lat)}</p>}
                <dl class="cmp-table">
                  {placeRows(t, f, s).filter((r) => r.id !== 'side').map((r) => <div key={r.id}><dt>{t(`compare.row.${r.id}`)}</dt><dd class="num">{r.value}</dd></div>)}
                  {groundRows(t, f, s.ground).map((r) => <div key={r.id}><dt>{r.label}</dt><dd class="num">{r.value}</dd></div>)}
                  <div><dt>{t('report.howSure')}</dt><dd>{t(`report.level.${s.sure.level}`)}</dd></div>
                  <div><dt>{t('compare.row.measured')}</dt><dd>{sampleLabel(t, f, s) || t('compare.none')}</dd></div>
                </dl>
              </li>
            );
          })}
        </ul>
      )}
      {items.length === 1 && <p class="cmp-note">{t('compare.emptyOne')}</p>}
    </section>
  );
}
