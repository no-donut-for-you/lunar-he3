import { useMemo, useState } from 'preact/hooks';
import type { ClientT } from '@/i18n/client';
import type { Format } from '../format';
import { distanceKm } from '../geo';
import { DEFAULTS, kgInCircle, LITERS_PER_KG, soilTonnesPerKg } from '../he3';
import type { Mission, Point, Stats } from '../types';
import { Facts } from './Facts';
import { GroundFacts } from './GroundFacts';
import { noValue } from './Value';
import type { Ground } from '../ground';

interface Props {
  t: ClientT; f: Format; point: Point; radiusKm: number; onRadius: (km: number) => void;
  stats: Record<string, Stats | null>; missions: Mission[]; price: { low: number; high: number }; methodHref: string; children?: preact.ComponentChildren;
  ground: Ground | null; groundLoading: boolean; onDownload: () => void;
}

function Slider(p: { label: string; value: number; min: number; max: number; step: number; shown: string; onChange: (v: number) => void }) {
  const pct = ((p.value - p.min) / (p.max - p.min)) * 100;
  return (
    <label class="slider">
      <span class="slider-head"><span>{p.label}</span><span class="slider-v num">{p.shown}</span></span>
      <input type="range" min={p.min} max={p.max} step={p.step} value={p.value} style={{ '--p': `${pct}%` }}
        onInput={(e) => p.onChange(Number((e.target as HTMLInputElement).value))} />
    </label>
  );
}

/** The full report of a free point (named places have their own page): amounts over an area, conditions, missions nearby, then the section for professionals. */
export function ReportMore(p: Props) {
  const { t, f, stats: s } = p;
  const [eff, setEff] = useState<number>(DEFAULTS.efficiency);
  const he3 = s.he3?.mean ?? null;
  const lowPpb = s.he3_low?.mean ?? s.he3?.p10 ?? he3;
  const highPpb = s.he3_high?.mean ?? s.he3?.p90 ?? he3;
  const means = useMemo(() => Object.fromEntries(Object.entries(s).map(([k, v]) => [k, v?.mean ?? null])), [s]);
  const near = p.missions.map((m) => ({ m, km: distanceKm(p.point, m) })).filter((x) => x.km < 600).sort((a, b) => a.km - b.km).slice(0, 4);
  const inPlace = he3 != null ? kgInCircle(he3, p.radiusKm) : null;
  const range = lowPpb != null && highPpb != null ? [kgInCircle(lowPpb, p.radiusKm), kgInCircle(highPpb, p.radiusKm)] : null;
  const soil = he3 ? soilTonnesPerKg(he3, eff) : null;

  return (
    <div class="report-more">
      <h3>{t('report.amounts')}</h3>
      <Slider label={t('report.area')} value={p.radiusKm} min={5} max={300} step={5} shown={`${p.radiusKm} km`} onChange={p.onRadius} />
      {inPlace != null && soil != null ? (
        <>
          <div class="stats2">
            <div class="hero-num">
              <div class="label">{t('report.inPlace')}</div>
              <div class="value num">{f.mass(inPlace)}</div>
              {range && <div class="range num">{t('inspect.range', { low: f.mass(range[0]), high: f.mass(range[1]) })}</div>}
            </div>
            <div class="hero-num">
              <div class="label">{t('report.recoverable')}</div>
              <div class="value num">{f.mass(inPlace * eff)}</div>
              <div class="range">{t('report.recoverableNote')}</div>
            </div>
          </div>
          <Slider label={t('report.efficiency')} value={eff} min={0.3} max={0.78} step={0.01} shown={`${Math.round(eff * 100)}%`} onChange={setEff} />
          <dl class="facts">
            <div class="fact"><dt>{t('report.perKm2')}</dt><dd class="num">{f.mass(inPlace / (Math.PI * p.radiusKm * p.radiusKm))}</dd></div>
            <div class="fact"><dt>{t('report.regolith')}</dt><dd class="num">{f.big(soil)} {t('units.t')}</dd></div>
            <div class="fact">
              <dt>{t('report.price')}</dt>
              <dd class="num">{t('report.priceValue', { low: f.int(p.price.low), high: f.int(p.price.high), lowKg: f.sig((p.price.low * LITERS_PER_KG) / 1e6), highKg: f.sig((p.price.high * LITERS_PER_KG) / 1e6) })}</dd>
            </div>
          </dl>
          <p class="note">{t('report.valueNote')} {t('report.uncertainty')}</p>
        </>
      ) : (
        <p class="note">{noValue(t, p.point.lat)}</p>
      )}
      <h3>{t('report.conditions')}</h3>
      <Facts t={t} f={f} v={means} />
      <h3>{t('report.ground')}</h3>
      <GroundFacts t={t} f={f} g={p.ground} loading={p.groundLoading} />
      {near.length > 0 && (
        <>
          <h3>{t('report.missions')}</h3>
          <dl class="facts">
            {near.map(({ m, km }) => <div key={m.id} class="fact"><dt>{m.name} <span class="muted">{m.agency}, {m.year}</span></dt><dd class="num">{km < 5 ? t('inspect.landingSite') : `${f.int(km)} km`}</dd></div>)}
          </dl>
        </>
      )}
      {p.children}
      <p class="provenance"><button type="button" class="link" onClick={p.onDownload}>{t('report.download')}</button> <a class="link" href={p.methodHref}>{t('report.method')}</a></p>
    </div>
  );
}
