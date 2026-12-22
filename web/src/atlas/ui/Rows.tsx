import type { ClientT } from '@/i18n/client';
import type { Format } from '../format';
import { kgPerKm2, soilTonnesPerKg } from '../he3';
import type { PlaceSummary } from '../summary';

type Sum = Pick<PlaceSummary, 'he3' | 'slope' | 'point'>;

/** Plain word for a slope in degrees. */
export const slopeWord = (deg: number) => (deg < 5 ? 'flat' : deg < 15 ? 'gentle' : 'steep');

/** The few numbers people ask next: helium-3 per km2, soil per gram, slope, side. Formatted once here for the panel, the place page and compare. */
export function placeRows(t: ClientT, f: Format, sum: Sum): Array<{ id: string; label: string; value: string }> {
  const rows: Array<{ id: string; label: string; value: string }> = [];
  if (sum.he3 != null && sum.he3 > 0) {
    rows.push({ id: 'km2', label: t('report.row.km2'), value: f.mass(kgPerKm2(sum.he3)) });
    rows.push({ id: 'gram', label: t('report.row.gram'), value: `${f.sig(soilTonnesPerKg(sum.he3) / 1000)} ${t('units.t')}` });
  }
  if (sum.slope != null) rows.push({ id: 'slope', label: t('inspect.slope'), value: t(`report.slope.${slopeWord(sum.slope)}`, { v: `${f.one(sum.slope)}°` }) });
  rows.push({ id: 'side', label: t('report.row.side'), value: t(`report.side.${Math.abs(sum.point.lon) <= 90 ? 'near' : 'far'}`) });
  return rows;
}

/** The numbers as rows between thin lines (atlas panel and place page). */
export function Rows({ t, f, sum }: { t: ClientT; f: Format; sum: Sum }) {
  return (
    <dl class="rows">
      {placeRows(t, f, sum).map((r) => <div key={r.id}><dt>{r.label}</dt><dd>{r.value}</dd></div>)}
    </dl>
  );
}
