import type { ClientT } from '@/i18n/client';
import type { Format } from '../format';
import { legendGradient } from '../layers';
import type { GridLayer, LayerId } from '../types';
import { Kind } from './Kind';
import { shownUnit, shownValue } from './Legend';

/** On the map, bottom left: layer name, its ramp, the span and the kind of number. The notes live in the layer menu. */
export function MapLegend({ t, f, id, layer }: { t: ClientT; f: Format; id: LayerId; layer: GridLayer | null }) {
  const he3 = id === 'he3';
  const u = layer?.units ?? '';
  const unit = he3 ? t('units.ppb') : shownUnit(u);
  return (
    <div class="map-legend" aria-live="polite">
      <span class="ml-name">{t(`atlas.layer.${id}`)}</span>
      {layer && <span class="ml-bar" style={{ background: legendGradient(layer) }} aria-hidden="true" />}
      {layer && <span class="ml-span num">{t('atlas.span', { min: f.sig(shownValue(u, layer.min)), max: `${f.sig(shownValue(u, layer.max))}${he3 ? '+' : ''}`, unit })}</span>}
      {he3 ? <Kind t={t} kind="modelled" /> : layer?.kind && <Kind t={t} kind={layer.kind} />}
    </div>
  );
}
