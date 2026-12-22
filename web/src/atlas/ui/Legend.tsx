import type { ClientT } from '@/i18n/client';
import type { Format } from '../format';
import { FADE_FROM_PPB } from '../fade';
import { isGround, legendGradient, legendSpan } from '../layers';
import { HE3_MAX_LAT } from '../reading';
import type { GridLayer, LayerId } from '../types';
import { Kind } from './Kind';

export const shownUnit = (u: string) => (u === 'K' ? '°C' : u === 'deg' ? '°' : u === '% of area' ? '%' : u);
export const shownValue = (u: string, v: number) => (u === 'K' ? v - 273.15 : v);

interface BarProps { t: ClientT; f: Format; id: LayerId; layer: GridLayer | null; class?: string }

/** The colour ramp of the layer on show, its span and the kind of number: bottom left on wide screens, in the layer sheet on small ones. */
export function LegendBar({ t, f, id, layer, class: cls = '' }: BarProps) {
  if (!layer?.stops) return null; // the photo has no scale
  const he3 = id === 'he3', u = layer.units ?? '';
  const [min, max] = legendSpan(layer).map((v) => f.sig(shownValue(u, v)));
  return (
    <div class={`map-legend ${cls}`} aria-live="polite">
      <span class="ml-bar" style={{ background: legendGradient(layer) }} aria-hidden="true" />
      <span class="num">{t('atlas.span', { min, max, unit: he3 ? t('units.ppb') : shownUnit(u) })}</span>
      {he3 ? <Kind t={t} kind="modelled" /> : layer.kind && <Kind t={t} kind={layer.kind} />}
    </div>
  );
}

interface Props { t: ClientT; f: Format; id: LayerId; layer: GridLayer | null; basemapCredit?: string; methodHref: string; median: number | null; model: string; fineM?: number | null }

/** What the layer is and where it comes from, under "More"; for helium-3 also typical soil, what stays grey and where the map ends. */
export function LegendNotes({ t, f, id, layer, basemapCredit, methodHref, median, model, fineM }: Props) {
  const credit = layer?.credit ?? basemapCredit;
  const he3 = id === 'he3';
  const notes = [
    t(`atlas.layerHint.${id}`),
    he3 && median != null && t('atlas.medianSoil', { v: f.ppb(median), lat: HE3_MAX_LAT }),
    he3 && layer?.lowBand && t('atlas.lowBand', { v: f.ppb(FADE_FROM_PPB) }),
    isGround(id) && t(`atlas.layerNote.${id}`),
    he3 && fineM != null && t('atlas.fineNote', { m: f.int(fineM) }),
    he3 && t('atlas.poleNote', { lat: HE3_MAX_LAT }),
  ].filter((n): n is string => !!n);
  return (
    <div class="legend-notes">
      {notes.map((n, i) => <p key={i}>{n}</p>)}
      {credit && (
        <p>
          {he3 ? t('atlas.sourceModel', { model }) : t('atlas.source')}: {he3 ? t('atlas.he3Inputs') : credit}.{' '}
          <a class="link" href={`${methodHref}#data`}>{t('atlas.sourceMore')}</a>
        </p>
      )}
    </div>
  );
}
