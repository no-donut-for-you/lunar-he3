import type { ClientT } from '@/i18n/client';
import { RangeBar } from '@/components/ui/RangeBar';
import type { Format } from '../format';
import type { Point } from '../types';
import { largest, overlaps, type PlaceSummary } from '../summary';
import { miniRows } from './MiniNums';
import { sampleLabel } from './ValueCard';
import { groundRows } from './GroundFacts';

export interface CompareItem { sum: PlaceSummary; title: string; kindLabel: string | null }
interface Props {
  t: ClientT; f: Format; items: CompareItem[]; loading: boolean;
  onRemove: (i: number) => void; onClear: () => void; onClose: () => void; onFocus: (p: Point) => void; onShare: () => void; onCsv: () => void;
}

/** Compare drawer: up to three places side by side, each with its value, range bar and a short table. */
export function Compare({ t, f, items, loading, onRemove, onClear, onClose, onFocus, onShare, onCsv }: Props) {
  const sums = items.map((i) => i.sum);
  const top = largest(sums);
  const over = overlaps(sums);
  const max = Math.max(1, ...sums.map((s) => s.high ?? s.he3 ?? 0)) * 1.05;
  return (
    <section class="sheet compare" aria-labelledby="cmp-h">
      <header class="cmp-head">
        <div>
          <p class="label-mono gold">{t('compare.step')}</p>
          <h2 id="cmp-h" class="cmp-title">{items.length > 1 ? t('compare.side', { n: items.length }) : t('compare.title')}</h2>
          {over.length > 0 && <p class="cmp-warn" role="note">{t('compare.overlap', { a: items[over[0][0]].title, b: items[over[0][1]].title })}</p>}
        </div>
        <div class="cmp-actions">
          {items.length > 0 && <button type="button" class="btn" onClick={onShare}>{t('compare.share')}</button>}
          {items.length > 0 && <button type="button" class="btn" onClick={onCsv}>{t('compare.csv')}</button>}
          {items.length > 0 && <button type="button" class="link" onClick={onClear}>{t('compare.clear')}</button>}
          <button type="button" class="icon-btn" onClick={onClose} aria-label={t('atlas.close')}>
            <svg width="14" height="14" viewBox="0 0 14 14" aria-hidden="true"><path d="M2 2l10 10M12 2 2 12" stroke="currentColor" stroke-width="1.6" /></svg>
          </button>
        </div>
      </header>
      {!items.length ? <p class="muted">{t('compare.empty')}</p> : (
        <ul class="cmp-cols">
          {items.map((it, n) => {
            const s = it.sum;
            return (
              <li key={`${s.point.lat},${s.point.lon}`} class={n === top ? 'cmp-col top' : 'cmp-col'}>
                <div class="cmp-col-head">
                  <button type="button" class="cmp-name" onClick={() => onFocus(s.point)}>{it.title}</button>
                  {n === top && <span class="chip gold-chip">{t('compare.highest')}</span>}
                  <button type="button" class="x" onClick={() => onRemove(n)} aria-label={`${t('compare.remove')}: ${it.title}`}>×</button>
                </div>
                {it.kindLabel && <p class="cmp-kind">{it.kindLabel}</p>}
                {s.he3 != null ? (
                  <>
                    <p class="vc-num"><span class="num-big">{f.ppb(s.he3)}</span> <span class="vc-unit">{t('units.ppb')}</span></p>
                    <RangeBar compact low={s.low ?? s.he3} central={s.he3} high={s.high ?? s.he3} min={0} max={max}
                      lowLabel={f.ppb(s.low ?? s.he3)} highLabel={f.ppb(s.high ?? s.he3)}
                      label={t('report.rangeLabel', { c: f.ppb(s.he3), low: f.ppb(s.low ?? s.he3), high: f.ppb(s.high ?? s.he3) })} />
                  </>
                ) : <p class="muted">{loading ? t('atlas.loadingData') : t('inspect.notEstimated')}</p>}
                <dl class="cmp-table">
                  {miniRows(t, f, s).filter((r) => r.id !== 'side').map((r) => <div key={r.id}><dt>{t(`compare.row.${r.id}`)}</dt><dd class="num">{r.value}</dd></div>)}
                  {groundRows(t, f, s.ground).map((r) => <div key={r.id}><dt>{r.label}</dt><dd class="num">{r.value}</dd></div>)}
                  <div><dt>{t('report.howSure')}</dt><dd>{t(`report.level.${s.sure.level}`)}</dd></div>
                  <div><dt>{t('compare.row.measured')}</dt><dd class="ok">{sampleLabel(t, f, s) || t('compare.none')}</dd></div>
                </dl>
              </li>
            );
          })}
        </ul>
      )}
      {items.length === 1 && <p class="note">{t('compare.emptyOne')}</p>}
    </section>
  );
}
