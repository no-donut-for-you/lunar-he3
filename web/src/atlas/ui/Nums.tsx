import type { ClientT } from '@/i18n/client';
import type { Format } from '../format';
import { kgPerKm2, soilTonnesPerKg } from '../he3';
import type { PlaceSummary } from '../summary';

/** Plain word for a slope in degrees. */
export const slopeWord = (deg: number) => (deg < 5 ? 'flat' : deg < 15 ? 'gentle' : 'steep');

/** The few numbers people ask next: He-3 per km2, soil per gram, slope, side. Each row is formatted once here (DRY with compare). */
export function miniRows(t: ClientT, f: Format, sum: Pick<PlaceSummary, 'he3' | 'slope' | 'point'>): Array<{ id: string; value: string; label: string }> {
  const rows: Array<{ id: string; value: string; label: string }> = [];
  if (sum.he3 != null && sum.he3 > 0) {
    rows.push({ id: 'km2', value: f.mass(kgPerKm2(sum.he3)), label: t('report.mini.km2') });
    rows.push({ id: 'gram', value: `${f.sig(soilTonnesPerKg(sum.he3) / 1000)} ${t('units.t')}`, label: t('report.mini.gram') });
  }
  if (sum.slope != null) rows.push({ id: 'slope', value: `${f.one(sum.slope)}°`, label: t(`report.mini.slope.${slopeWord(sum.slope)}`) });
  const near = Math.abs(sum.point.lon) <= 90;
  rows.push({ id: 'side', value: t(near ? 'report.mini.near' : 'report.mini.far'), label: t(near ? 'report.mini.nearSub' : 'report.mini.farSub') });
  return rows;
}

/** Numbers in a row between thin lines (panel: the first three, place page: all four). */
export function Nums({ t, f, sum, n }: { t: ClientT; f: Format; sum: Pick<PlaceSummary, 'he3' | 'slope' | 'point'>; n: number }) {
  return (
    <dl class="nums">
      {miniRows(t, f, sum).slice(0, n).map((r) => <div key={r.id}><dt class="nums-l">{r.label}</dt><dd class="nums-v">{r.value}</dd></div>)}
    </dl>
  );
}
