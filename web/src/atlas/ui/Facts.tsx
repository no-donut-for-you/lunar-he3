import type { ClientT } from '@/i18n/client';
import type { Format } from '../format';

type V = number | null | undefined;
interface Props { t: ClientT; f: Format; v: Record<string, V> }

const K = 273.15;

/** Plain rows of conditions at a point or the mean over a region. Rows without data are hidden. */
export function Facts({ t, f, v }: Props) {
  const c = (k: V) => (k == null ? null : `${f.int(k - K)} ${t('units.celsius')}`);
  const temp = v.temp_max != null && v.temp_min != null
    ? t('inspect.dayNightValue', { day: c(v.temp_max)!, night: c(v.temp_min)! })
    : c(v.temperature);
  const rows: Array<[string, string | null]> = [
    [t('inspect.tio2'), v.tio2 != null ? `${f.one(v.tio2)} ${t('units.wtPct')}` : null],
    [t('inspect.terrain'), v.tio2 != null ? t(v.tio2 >= 2 || (v.feo ?? 0) >= 12 ? 'inspect.mare' : 'inspect.highlands') : null],
    [t('inspect.elevation'), v.elevation != null ? `${f.int(v.elevation)} ${t('units.m')}` : null],
    [t('inspect.slope'), v.slope != null ? `${f.one(v.slope)}°` : null],
    [v.temp_max != null ? t('inspect.dayNight') : t('inspect.temperature'), temp],
    [t('inspect.sunlight'), v.illumination != null ? `${f.int(v.illumination)} ${t('units.pct')}` : null],
  ];
  const shown = rows.filter((r): r is [string, string] => r[1] !== null);
  if (!shown.length) return null;
  return (
    <dl class="facts">
      {shown.map(([k, val]) => (
        <div key={k} class="fact"><dt>{k}</dt><dd class="num">{val}</dd></div>
      ))}
    </dl>
  );
}
