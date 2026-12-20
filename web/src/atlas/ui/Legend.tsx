import type { ClientT } from '@/i18n/client';
import type { Format } from '../format';
import { isGround, legendGradient, lowTint } from '../layers';
import { HE3_MAX_LAT } from '../reading';
import type { GridLayer, LayerId } from '../types';
import { Kind } from './Kind';

interface Props { t: ClientT; f: Format; id: LayerId; layer: GridLayer | null; basemapCredit?: string; methodHref: string; median: number | null; model: string; fineM?: number | null }

export const shownUnit = (u: string) => (u === 'K' ? '°C' : u === 'deg' ? '°' : u === '% of area' ? '%' : u);
export const shownValue = (u: string, v: number) => (u === 'K' ? v - 273.15 : v);

/** Colour ramp of the active layer; for He-3 also where typical soil sits, the 18+ and pole notes, and the sources line. */
export function Legend({ t, f, id, layer, basemapCredit, methodHref, median, model, fineM }: Props) {
  const credit = layer?.credit ?? basemapCredit;
  const u = layer?.units ?? '';
  const he3 = id === 'he3';
  const at = (v: number) => (layer ? `${(((v - layer.min) / (layer.max - layer.min || 1)) * 100).toFixed(1)}%` : '0%');
  return (
    <div class="legend" aria-live="polite">
      <div class="legend-head">
        <span class="legend-title">{t(`atlas.layer.${id}`)}{u && !he3 ? `, ${shownUnit(u)}` : he3 ? `, ${t('units.ppb')}` : ''}</span>
        {he3 ? <Kind t={t} kind="modelled" /> : layer?.kind && <Kind t={t} kind={layer.kind} />}
      </div>
      {!he3 && <p class="legend-hint">{t(`atlas.layerHint.${id}`)}</p>}
      {layer && (
        <>
          {he3 && median != null && <div class="legend-mark num" style={{ '--at': at(median) }}><span>{t('atlas.medianSoil', { v: f.ppb(median) })}</span></div>}
          <div class="legend-bar" style={{ background: legendGradient(layer) }} />
          <div class="legend-scale num">
            <span>{f.sig(shownValue(u, layer.min))}</span>
            <span>{f.sig(shownValue(u, (layer.min + layer.max) / 2))}</span>
            <span>{f.sig(shownValue(u, layer.max))}{he3 ? '+' : ` ${shownUnit(u)}`}</span>
          </div>
        </>
      )}
      {he3 && layer?.lowBand && <LowBand t={t} f={f} layer={layer} />}
      {isGround(id) && <p class="legend-note">{t(`atlas.layerNote.${id}`)}</p>}
      {he3 && fineM != null && <p class="legend-note">{t('atlas.fineNote', { m: f.int(fineM) })}</p>}
      {he3 && <p class="legend-note">{t('atlas.overflow', { max: f.sig(layer?.max ?? 18) })} {t('atlas.poleNote', { lat: HE3_MAX_LAT })}</p>}
      {credit && (
        <p class="legend-source">
          {he3 ? t('atlas.sourceModel', { model }) : t('atlas.source')}: {he3 ? t('atlas.he3Inputs') : credit}.{' '}
          <a href={`${methodHref}#data`}>{t('atlas.sourceMore')}</a>
        </p>
      )}
    </div>
  );
}

/** "Below 1.5 ppb: grey, a touch darker than the Moon. Very low, not missing." with a swatch of the wash over the grey Moon. */
function LowBand({ t, f, layer }: { t: ClientT; f: Format; layer: GridLayer }) {
  const tint = lowTint(layer);
  return (
    <p class="legend-low">
      <span class="legend-swatch" aria-hidden="true" style={tint ? { '--tint': tint.color, '--tint-a': String(tint.alpha) } : undefined} />
      {t('atlas.lowBand', { v: f.ppb(layer.lowBand?.below ?? 0) })}
    </p>
  );
}
