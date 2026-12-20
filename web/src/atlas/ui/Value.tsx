import type { ClientT } from '@/i18n/client';
import { RangeBar } from '@/components/ui/RangeBar';
import type { Mark } from '@/components/ui/range';
import type { Format } from '../format';
import { HE3_MAX_LAT } from '../reading';
import type { PlaceSummary } from '../summary';
import { sampleMarks, sampleValue } from '../sure';
import { Kind } from './Kind';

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

/** "White tick: Apollo 11 soil, 15.1 ppb measured here. In the richest 3% of the Moon." (empty parts left out). */
export function oneLine(t: ClientT, f: Format, sum: PlaceSummary, percentile: number | null): string {
  const s = sum.sure.sample;
  const v = s ? sampleValue(s, f.one, (a, b) => t('report.and', { a, b })) : '';
  const tick = s ? (sum.sure.where === 'inside' ? t('atlas.p.tickIn', { name: s.name, v }) : t('atlas.p.tickNear', { name: s.name, v, km: f.int(sum.sure.km ?? 0) })) : '';
  const rank = percentile == null ? '' : percentile >= 50 ? t('atlas.p.top', { p: Math.max(1, Math.round(100 - percentile)) }) : t('atlas.p.richer', { p: Math.round(percentile) });
  return [tick, rank].filter(Boolean).join(' ');
}

interface Props { t: ClientT; f: Format; sum: PlaceSummary; loading: boolean; kind?: boolean }

/** The big He-3 value and its range bar with the measured soil as a white tick; for the poles and missing data, why there is none. */
export function Value({ t, f, sum, loading, kind = true }: Props) {
  if (Math.abs(sum.point.lat) > HE3_MAX_LAT) return <div class="pv"><p class="muted">{t('inspect.notEstimated')}</p></div>;
  if (sum.he3 == null) return <div class="pv"><p class="muted">{loading ? t('atlas.loadingData') : t('inspect.noData')}</p></div>;
  const marks: Mark[] = sampleMarks(sum.sure.sample, sampleContext(t, f, sum));
  const low = sum.low ?? sum.he3, high = sum.high ?? sum.he3;
  return (
    <div class="pv">
      <div class="pv-row">
        <p class="pv-num"><span class="num-big">{f.ppb(sum.he3)}</span> <span class="pv-unit">{t('units.ppb')}</span></p>
        {kind && <Kind t={t} kind="modelled" />}
      </div>
      <RangeBar low={low} central={sum.he3} high={high} min={0} marks={marks}
        lowLabel={t('range.lowV', { v: f.ppb(low) })} highLabel={t('range.highV', { v: f.ppb(high) })}
        label={t('report.rangeLabel', { c: f.ppb(sum.he3), low: f.ppb(low), high: f.ppb(high) })} />
    </div>
  );
}
