import type { ClientT } from '@/i18n/client';
import { RangeBar } from '@/components/ui/RangeBar';
import type { Mark } from '@/components/ui/range';
import type { Format } from '../format';
import { HE3_MAX_LAT } from '../reading';
import type { PlaceSummary } from '../summary';
import { sampleMarks, sampleValue } from '../sure';
import { Kind } from './Kind';
import { Loading } from './Loading';

/** "How sure: medium. Titanium seen clearly from orbit, and a measured sample sits inside this place." */
export function sureText(t: ClientT, f: Format, sum: PlaceSummary): string {
  const s = sum.sure;
  const why = t(`report.how.${s.ti}.${s.where}`, { name: s.sample?.name ?? '', km: s.km != null ? f.int(s.km) : '' });
  return t('report.sentences', { a: t(`report.level.${s.level}`), b: why });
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

/** Where the place stands on the whole Moon: "Among the richest 3% of the Moon." */
export function rankLine(t: ClientT, percentile: number | null): string {
  if (percentile == null) return '';
  return percentile >= 50 ? t('atlas.p.top', { p: Math.max(1, Math.round(100 - percentile)) }) : t('atlas.p.richer', { p: Math.round(percentile) });
}

/** Why a place has no helium-3 value: past the end of the map, or a gap in it. */
export const noValue = (t: ClientT, lat: number) =>
  Math.abs(lat) > HE3_MAX_LAT ? t('inspect.notEstimated', { lat: HE3_MAX_LAT }) : t('inspect.noData');

interface Props { t: ClientT; f: Format; sum: PlaceSummary; loading: boolean; max: number }

/** The big helium-3 value, its range on the scale of the map and the measured soil as a white line; for the poles and missing data, why there is none. */
export function Value({ t, f, sum, loading, max }: Props) {
  if (sum.he3 == null) return loading && Math.abs(sum.point.lat) <= HE3_MAX_LAT ? <Loading class="pv-none">{t('atlas.loadingData')}</Loading> : <p class="pv-none">{noValue(t, sum.point.lat)}</p>;
  const { sample } = sum.sure;
  const marks: Mark[] = sampleMarks(sample, sampleContext(t, f, sum));
  const low = f.ppb(sum.low ?? sum.he3), high = f.ppb(sum.high ?? sum.he3);
  const line = sample && { name: sample.name, v: sampleValue(sample, f.one, (a, b) => t('report.and', { a, b })) };
  return (
    <div class="pv">
      <p class="pv-num"><span class="num-big">{f.ppb(sum.he3)}</span> <span class="pv-unit">{t('units.ppb')}</span></p>
      <Kind t={t} kind="modelled" />
      <RangeBar low={sum.low ?? sum.he3} central={sum.he3} high={sum.high ?? sum.he3} min={0} max={max} marks={marks} label={t('report.rangeLabel', { c: f.ppb(sum.he3), low, high })} />
      <p class="pv-ends">
        <span>{t('atlas.p.range', { low, high })}</span>
        {line && <span class="pv-long">{t('atlas.p.line', line)}</span>}
        {line && <span class="pv-short" aria-hidden="true">{t('atlas.p.lineShort', line)}</span>}
      </p>
    </div>
  );
}
