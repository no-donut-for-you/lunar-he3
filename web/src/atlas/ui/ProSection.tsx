import { useMemo, useState } from 'preact/hooks';
import type { ClientT } from '@/i18n/client';
import type { Format } from '../format';
import { distanceKm } from '../geo';
import { PRESETS, prospectScore } from '../score';
import type { Point, Stats } from '../types';
import { Scenario } from './Scenario';

interface Props {
  t: ClientT; f: Format; point: Point; stats: Record<string, Stats | null>; price: { low: number; high: number };
  /** Sites with a measured He-3 soil value (calibration and independent checks). */
  samples: Point[]; workableFrac: number | null;
}

const level = (n: number) => (n >= 75 ? 'strong' : n >= 55 ? 'good' : n >= 35 ? 'fair' : 'low');

export function ProSection({ t, f, point, stats: s, price, samples, workableFrac }: Props) {
  const [preset, setPreset] = useState<keyof typeof PRESETS>('balanced');
  const m = (id: string) => s[id]?.mean ?? null;
  const ppb = m('he3');
  const sampleKm = samples.length ? Math.min(...samples.map((x) => distanceKm(point, x))) : null;
  const r = useMemo(() => prospectScore({
    point, ppb, ppbLow: m('he3_low'), ppbHigh: m('he3_high'), regolithM: m('regolith'), slopeDeg: m('slope'), rocksPct: m('rocks'), sunlightPct: m('illumination'),
    workableFrac, quality: m('he3_quality'), sampleKm,
  }, PRESETS[preset]), [point, s, preset, workableFrac, sampleKm]);

  return (
    <details class="pro" open>
      <summary><span class="kicker">{t('pro.title')}</span></summary>
      <p class="muted note">{t('pro.lead')}</p>
      <p class="note warn-text">{t('pro.notValidated')}</p>
      <p class="note muted">{t('pro.inputs')}</p>
      <h3>{t('pro.score')}</h3>
      <div class="score-row">
        <div>
          <div class="score num">{r.score != null ? r.score : '·'}<small>/100</small>{r.score != null && <span class="chip">{t(`pro.level.${level(r.score)}`)}</span>}</div>
          {r.score != null && <div class="gauge"><span style={{ width: `${r.score}%` }} /></div>}
        </div>
        <label class="preset">
          <span class="muted">{t('pro.preset')}</span>
          <select value={preset} onChange={(e) => setPreset((e.target as HTMLSelectElement).value as keyof typeof PRESETS)}>
            {Object.keys(PRESETS).map((k) => <option key={k} value={k}>{t(`pro.presets.${k}`)}</option>)}
          </select>
        </label>
      </div>
      {r.unconstrained && <p class="warn">{t('pro.unconstrained')}</p>}
      {r.blocked && <p class="warn">{t('pro.blocked')}: {r.gates.filter((g) => g.failed).map((g) => t(`pro.gate.${g.id}`)).join(', ')}</p>}
      <ul class="factors">
        {r.parts.map((p) => (
          <li key={p.id}>
            <span class="fname">{t(`pro.factor.${p.id}`)}<small class="muted">{t('pro.weight', { n: Math.round(p.share * 100) })}</small></span>
            <span class="fbar"><span style={{ width: `${p.score * 100}%` }} /></span>
            <span class="num">{Math.round(p.score * 100)}</span>
          </li>
        ))}
      </ul>
      {r.missing.length > 0 && <p class="note muted">{t('pro.missing', { list: r.missing.map((k) => t(`pro.factor.${k}`)).join(', ') })}</p>}
      {ppb != null && !r.unconstrained && <Scenario t={t} f={f} ppb={ppb} pLow={m('he3_low')} pHigh={m('he3_high')} price={price} />}
    </details>
  );
}
