import type { ClientT } from '@/i18n/client';
import type { Format } from '../format';
import { formatCoord } from '../geo';
import { FLAT_SHARE, HE3_MAX_MIN, MIN_CELLS, REGOLITH_MAX_KM, ROCK_STEPS, TOP_N, type Criteria, type ScreenGroup, type ScreenResult } from '../screen';
import type { Point } from '../types';
import { Kind } from './Kind';

interface Props {
  t: ClientT; f: Format; c: Criteria; result: ScreenResult | null; name: (g: ScreenGroup) => string;
  /** Map detail at a point in metres (near-side fine product), or null. */
  detail: (p: Point) => number | null;
  onChange: (c: Criteria) => void; onPick: (g: ScreenGroup) => void; onClose: () => void; onShare: () => void; onCsv: () => void;
}

/** Screen sites: the reader sets limits, the map lights the cells that pass and the panel lists the top places. */
export function Screen({ t, f, c, result, name, detail, onChange, onPick, onClose, onShare, onCsv }: Props) {
  const set = (patch: Partial<Criteria>) => onChange({ ...c, ...patch });
  const top = result?.groups.slice(0, TOP_N) ?? [];
  const opsLine = (g: ScreenGroup) => [
    t('screen.ground', { flat: f.int(g.flat), deg: c.slope, slope: g.slopeMedian != null ? f.one(g.slopeMedian) : '?', rocks: f.one(g.rocks) }),
    g.regolith != null ? t('screen.soil', { reg: f.one(g.regolith) }) : g.regolithFar ? t('screen.soilFar', { km: REGOLITH_MAX_KM }) : null,
    g.tio2 != null ? t('screen.tio2', { ti: f.one(g.tio2) }) : null,
    g.tempMin != null ? t('screen.night', { k: f.int(g.tempMin) }) : null,
  ].filter(Boolean).join(' · ');
  const fineLabel = (p: Point) => { const m = detail(p); return m != null ? t('screen.fineDetail', { m: f.int(m) }) : null; };
  return (
    <section class="sheet screen" aria-labelledby="scr-h">
      <header class="cmp-head">
        <div>
          <p class="label-mono gold">{t('screen.kicker')}</p>
          <h2 id="scr-h" class="cmp-title">{t('screen.title')}</h2>
        </div>
        <button type="button" class="icon-btn" onClick={onClose} aria-label={t('atlas.close')}>
          <svg width="14" height="14" viewBox="0 0 14 14" aria-hidden="true"><path d="M2 2l10 10M12 2 2 12" stroke="currentColor" stroke-width="1.6" /></svg>
        </button>
      </header>
      <div class="scr-form">
        <fieldset class="scr-field">
          <legend>{t('screen.slope')} <Kind t={t} kind="orbit" /></legend>
          <div class="scr-seg">
            {([5, 10] as const).map((s) => (
              <label key={s} class={c.slope === s ? 'on' : ''}><input type="radio" name="scr-slope" checked={c.slope === s} onChange={() => set({ slope: s })} />{t('screen.slopeValue', { deg: s })}</label>
            ))}
          </div>
          <p class="scr-hint">{t('screen.slopeHint', { share: FLAT_SHARE })}</p>
        </fieldset>
        <label class="scr-field">
          <span class="scr-label">{t('screen.rocks')} <Kind t={t} kind="orbit" /></span>
          <select value={String(c.rocks)} onChange={(e) => set({ rocks: Number((e.target as HTMLSelectElement).value) })}>
            {ROCK_STEPS.map((r) => <option key={r} value={String(r)}>{t('screen.rocksValue', { pct: f.one(r) })}</option>)}
          </select>
        </label>
        <label class="scr-field">
          <span class="scr-label">{t('screen.he3')} <Kind t={t} kind="modelled" /> <span class="chip num">{f.ppb(c.he3)} {t('units.ppb')}</span></span>
          <input type="range" min={0} max={HE3_MAX_MIN} step={0.5} value={c.he3} style={{ '--p': `${(c.he3 / HE3_MAX_MIN) * 100}%` }}
            onInput={(e) => set({ he3: Number((e.target as HTMLInputElement).value) })} />
        </label>
        <label class="scr-check">
          <input type="checkbox" checked={c.near} onChange={(e) => set({ near: (e.target as HTMLInputElement).checked })} />
          <span>{t('screen.near')}</span>
        </label>
      </div>
      {!result ? <p class="muted" role="status">{t('atlas.loadingData')}</p> : (
        <>
          <p class="scr-count" role="status">{result.cells ? t('screen.count', { n: f.int(result.cells), area: f.big(result.areaKm2) }) : t('screen.none')}</p>
          {top.length > 0 && <p class="scr-hint">{t('screen.rankHint')}</p>}
          {top.length > 0 && (
            <ol class="scr-list">
              {top.map((g, i) => (
                <li key={g.key}>
                  {(i === 0 || top[i - 1].tier !== g.tier) && <p class="scr-tier label-mono">{t('screen.tier', { n: g.tier })}</p>}
                  <button type="button" class="scr-row" onClick={() => onPick(g)}>
                    <span class="num muted">{String(i + 1).padStart(2, '0')}</span>
                    <span class="scr-main">
                      <span class="scr-name">{name(g)}</span>
                      <span class="scr-sub num">{[g.site ? formatCoord(g.point, 1) : null, t('screen.area', { area: f.big(g.areaKm2) }), fineLabel(g.point)].filter(Boolean).join(' · ')}</span>
                      <span class="scr-ops num">{opsLine(g)}</span>
                    </span>
                    <span class="scr-v num">{f.ppb(g.low)} <small class="muted">{t('units.ppb')}</small><small class="muted scr-range">{t('screen.lowOf', { c: f.ppb(g.he3), high: f.ppb(g.high) })}</small></span>
                  </button>
                </li>
              ))}
            </ol>
          )}
          {top.length > 0 && <p class="scr-hint">{t('screen.tierHint')}</p>}
          {result.cells > 0 && !top.length && <p class="muted">{t('screen.small', { n: MIN_CELLS })}</p>}
        </>
      )}
      <div class="cmp-actions scr-actions">
        <button type="button" class="btn" onClick={onShare}>{t('screen.share')}</button>
        {result && result.groups.length > 0 && <button type="button" class="btn" onClick={onCsv}>{t('compare.csv')}</button>}
      </div>
      <p class="note muted">{t('screen.note', { n: MIN_CELLS })}</p>
    </section>
  );
}
