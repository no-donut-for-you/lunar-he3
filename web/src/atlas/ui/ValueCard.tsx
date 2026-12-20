import type { ClientT } from '@/i18n/client';
import { RangeBar } from '@/components/ui/RangeBar';
import type { Mark } from '@/components/ui/range';
import type { Format } from '../format';
import { HE3_MAX_LAT } from '../reading';
import type { PlaceSummary } from '../summary';
import { sampleMarks, sampleValue } from '../sure';
import { Kind } from './Kind';

interface Props {
  t: ClientT; f: Format; sum: PlaceSummary; area: boolean; percentile: number | null; median: number | null; loading: boolean;
  detailM?: number | null; cellKm?: number | null;
}

/** "How sure: medium. Titanium seen clearly from orbit, and a measured sample sits inside this place." */
export function sureText(t: ClientT, f: Format, sum: PlaceSummary): string {
  const s = sum.sure;
  const why = t(`report.how.${s.ti}.${s.where}`, { name: s.sample?.name ?? '', km: s.km != null ? f.int(s.km) : '' });
  return `${t(`report.level.${s.level}`)}. ${why}`;
}

export const sampleLabel = (t: ClientT, f: Format, sum: PlaceSummary) =>
  sum.sure.sample ? `${sum.sure.sample.name}: ${sampleValue(sum.sure.sample, f.one, (a, b) => t('report.and', { a, b }))}` : '';

/** The nearest measured soil with its context for the range bar: "Apollo 11, one sample, 337 km away: 15.1 ppb". */
export function sampleContext(t: ClientT, f: Format, sum: PlaceSummary): string {
  const s = sum.sure.sample;
  if (!s) return '';
  const n = s.measuredHigh != null ? 'two' : 'one';
  const v = sampleValue(s, f.one, (a, b) => t('report.and', { a, b }));
  return sum.sure.where === 'inside' ? t(`report.sampleIn.${n}`, { name: s.name, v }) : t(`report.sampleNear.${n}`, { name: s.name, v, km: f.int(sum.sure.km ?? 0) });
}

/** Whether the measured value (or the whole measured span) sits above or below the map's range here. */
export function sampleOutside(sum: PlaceSummary, low: number, high: number): 'above' | 'below' | null {
  const s = sum.sure.sample;
  if (!s) return null;
  const lo = s.measuredLow ?? s.measured, hi = s.measuredHigh ?? s.measured;
  return lo > high ? 'above' : hi < low ? 'below' : null;
}

/** Big He-3 value with its kind, percentile, range bar (nearest measured soil and median soil marked) and how sure. */
export function ValueCard({ t, f, sum, area, percentile, median, loading, detailM, cellKm }: Props) {
  if (Math.abs(sum.point.lat) > HE3_MAX_LAT) return <div class="value-card"><p class="muted">{t('inspect.notEstimated')}</p><p class="note">{t('inspect.polarNote')}</p></div>;
  if (sum.he3 == null) return <div class="value-card"><p class="muted">{loading ? t('atlas.loadingData') : t('inspect.noData')}</p></div>;
  const marks: Mark[] = [...sampleMarks(sum.sure.sample, sampleContext(t, f, sum))];
  if (median != null) marks.push({ value: median, kind: 'mean', label: t('atlas.medianSoil', { v: f.ppb(median) }) });
  const top = percentile == null ? null : percentile >= 50 ? t('report.top', { p: Math.max(1, Math.round(100 - percentile)) }) : t('inspect.percentile', { p: Math.round(percentile) });
  const low = sum.low ?? sum.he3, high = sum.high ?? sum.he3;
  const out = sampleOutside(sum, low, high);
  return (
    <div class="value-card">
      <div class="vc-head"><span class="vc-label">{t(area ? 'report.avgPlace' : 'report.atPoint')}</span><Kind t={t} kind="modelled" /></div>
      <div class="vc-row">
        <p class="vc-num"><span class="num-big">{f.ppb(sum.he3)}</span> <span class="vc-unit">{t('units.ppb')}</span></p>
        {top && <span class="vc-top num">{top}</span>}
      </div>
      <RangeBar low={low} central={sum.he3} high={high} min={0} marks={marks} showLegend
        lowLabel={`${t('range.low')} ${f.ppb(low)}`} centralLabel={`${t('range.central')} ${f.ppb(sum.he3)}`} highLabel={`${t('range.high')} ${f.ppb(high)}`}
        label={t('report.rangeLabel', { c: f.ppb(sum.he3), low: f.ppb(low), high: f.ppb(high) })} />
      <p class="vc-out">{t('range.meaning')}</p>
      {out && <p class="vc-out">{t(`report.sampleOut.${out}`)}</p>}
      {detailM != null && cellKm != null && <p class="vc-detail">{t('report.fineDetail', { m: f.int(detailM), km: f.one(cellKm) })}</p>}
      <p class="vc-sure"><strong>{t('report.howSureLead')}</strong> {sureText(t, f, sum)}</p>
    </div>
  );
}
