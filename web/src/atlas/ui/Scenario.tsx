import { useMemo, useState } from 'preact/hooks';
import type { ClientT } from '@/i18n/client';
import type { Format } from '../format';
import { mine, MINING_DEFAULTS, type MiningInputs } from '../mining';

interface Props { t: ClientT; f: Format; ppb: number; pLow?: number | null; pHigh?: number | null; price: { low: number; high: number } }
type NumKey = 'ppb' | 'ratePerHour' | 'units' | 'hoursPerYear' | 'depthM' | 'tempC';

export function Scenario({ t, f, ppb, pLow, pHigh }: Props) {
  const [i, setI] = useState<MiningInputs>({ ...MINING_DEFAULTS, ppb: Math.round(ppb * 10) / 10 });
  const r = useMemo(() => mine(i), [i]);
  // Yield scales with grade: carry this site's low/high He-3 range into the result, low first.
  const at = (p?: number | null) => (p != null && ppb > 0 ? mine({ ...i, ppb: i.ppb * (p / ppb) }).he3Kg : null);
  const [lo, hi] = useMemo(() => [at(pLow), at(pHigh)], [i, pLow, pHigh, ppb]);
  const num = (key: NumKey, label: string, min: number, max: number, step: number, unit: string) => (
    <label class="field">
      <span>{label}</span>
      <span class="suffixed"><input type="number" inputMode="decimal" min={min} max={max} step={step} value={i[key]}
        onInput={(e) => { const v = Number((e.target as HTMLInputElement).value); if (Number.isFinite(v)) setI({ ...i, [key]: Math.min(max, Math.max(min, v)) }); }} /><span class="suffix">{unit}</span></span>
    </label>
  );
  const row = (k: string, v: string) => <div class="fact"><dt>{k}</dt><dd class="num">{v}</dd></div>;
  return (
    <div class="scenario">
      <h3>{t('pro.scenario')}</h3>
      <div class="kicker sub">{t('pro.machine')}</div>
      <div class="fields">
        {num('ratePerHour', t('pro.in.rate'), 10, 5000, 10, 't/h')}
        {num('units', t('pro.in.units'), 1, 1000, 1, '×')}
        {num('hoursPerYear', t('pro.in.hours'), 500, 8760, 100, 'h')}
      </div>
      <div class="kicker sub">{t('pro.process')}</div>
      <div class="fields">
        {num('ppb', t('pro.in.ppb'), 0.5, 60, 0.5, 'ppb')}
        {num('depthM', t('pro.in.depth'), 0.5, 10, 0.5, 'm')}
        {num('tempC', t('pro.in.temp'), 300, 900, 25, '°C')}
      </div>
      <label class="check"><input type="checkbox" checked={i.beneficiate} onChange={(e) => setI({ ...i, beneficiate: (e.target as HTMLInputElement).checked })} /> {t('pro.in.sieve')}</label>
      <div class="hero-num">
        <div class="label">{t('pro.out.he3')}</div>
        <div class="value num">{f.mass(r.he3Kg)}</div>
        {lo != null && hi != null && <div class="range num">{t('inspect.range', { low: f.mass(lo), high: f.mass(hi) })}</div>}
        <div class="range muted num">{t('pro.out.liters', { n: f.big(r.he3L) })}</div>
      </div>
      <dl class="facts">
        {row(t('pro.out.eff'), `${f.int(r.efficiency * 100)}%`)}
        {row(t('pro.out.dug'), `${f.big(r.dugT)} t`)}
        {row(t('pro.out.area'), `${f.sig(r.areaKm2)} km²`)}
        {row(t('pro.out.heat'), f.energy(r.heatMWh))}
        {row(t('pro.out.power'), `${f.sig(r.heatMW)} MW`)}
        {row(t('pro.out.electric'), f.energy(r.electricMWh))}
        {row(t('pro.out.for1kg'), Number.isFinite(r.unitsFor1Kg) ? f.sig(r.unitsFor1Kg) : '·')}
      </dl>
      <h3>{t('pro.out.byproducts')}</h3>
      <dl class="facts">{Object.entries(r.byproductsKg).map(([k, v]) => row(t(`pro.gas.${k}`), f.mass(v)))}</dl>
      <p class="note muted">{t('pro.scenarioNote')}</p>
      <details class="how"><summary>{t('pro.how')}</summary><p class="note">{t('pro.howBody')}</p></details>
    </div>
  );
}
