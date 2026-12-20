import type { ClientT } from '@/i18n/client';
import { gridFor, isGround, legendGradient } from '../layers';
import type { LayerId, Manifest } from '../types';

interface Props { t: ClientT; manifest: Manifest | null; layers: LayerId[]; active: LayerId; onChange: (id: LayerId) => void }

const PHOTO = 'linear-gradient(135deg, #3a3b40, #c9c8c2)';
export const swatchOf = (manifest: Manifest | null, id: LayerId) => {
  const g = id === 'basemap' ? null : gridFor(manifest, id);
  return g ? legendGradient(g).replace('90deg', '160deg') : PHOTO;
};

/** Vertical list of map layers: colour swatch, name and one line on why it matters. Ground layers for site screening sit in their own group. */
export function LayerBar({ t, manifest, layers, active, onChange }: Props) {
  const row = (id: LayerId) => (
    <button key={id} type="button" role="radio" aria-checked={id === active} class={id === active ? 'layer on' : 'layer'} onClick={() => onChange(id)}>
      <span class="layer-sw" style={{ background: swatchOf(manifest, id) }} aria-hidden="true" />
      <span class="layer-text"><span class="layer-name">{t(`atlas.layer.${id}`)}</span><span class="layer-why">{t(`atlas.layerWhy.${id}`)}</span></span>
      {id === active && <svg class="layer-check" width="14" height="14" viewBox="0 0 14 14" aria-hidden="true"><path d="M2.5 7.5 5.5 10.5 11.5 3.5" fill="none" stroke="currentColor" stroke-width="1.8" /></svg>}
    </button>
  );
  const ground = layers.filter(isGround);
  return (
    <>
      <div class="layers" role="radiogroup" aria-labelledby="layers-h">
        <h2 id="layers-h" class="label-mono step-h"><span aria-hidden="true">1 · </span>{t('atlas.whatToSee')}</h2>
        {layers.filter((id) => !isGround(id)).map(row)}
      </div>
      {ground.length > 0 && (
        <div class="layers" role="radiogroup" aria-labelledby="layers-g">
          <h2 id="layers-g" class="label-mono step-h layers-sub">{t('atlas.groundHeading')}</h2>
          {ground.map(row)}
        </div>
      )}
    </>
  );
}
