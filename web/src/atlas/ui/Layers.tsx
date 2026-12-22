import type { ComponentChildren } from 'preact';
import type { ClientT } from '@/i18n/client';
import { isMain } from '../layers';
import type { LayerId } from '../types';
import { Chevron } from './icons';
import { Views, type ViewId } from './Views';

export interface LayersProps {
  t: ClientT; layers: LayerId[]; active: LayerId; more: boolean; missions: boolean; view: ViewId | null;
  onLayer: (id: LayerId) => void; onMore: () => void; onMissions: () => void; onView: (v: ViewId) => void; onScreen: () => void;
  /** The legend of the active layer: its notes close the list under "More". */
  children: ComponentChildren;
}

/** What to show on the Moon, as plain names: six layers, then "More" with the technical ones, the landing sites, the sides of the Moon, the site search and the legend. */
export function Layers(p: LayersProps) {
  const { t, active } = p;
  const row = (id: LayerId) => (
    <label key={id} class={`layer${id === active ? ' on' : ''}${id === 'he3' ? ' he3' : ''}`}>
      <input type="radio" name="layer" value={id} checked={id === active} onChange={() => p.onLayer(id)} />{t(`atlas.layer.${id}`)}
    </label>
  );
  const extra = p.layers.filter((id) => !isMain(id));
  return (
    <>
      <div role="radiogroup" aria-labelledby="layers-h">
        <h2 id="layers-h" class="layers-h">{t('atlas.whatToSee')}</h2>
        {p.layers.filter(isMain).map(row)}
        {extra.length > 0 && <button type="button" class="layer more" aria-expanded={p.more} aria-controls="layers-more" onClick={p.onMore}>{t('atlas.more')}<Chevron /></button>}
        {p.more && extra.map(row)}
      </div>
      {p.more && (
        <div id="layers-more" class="layers-more">
          <label class="layer check-row"><input type="checkbox" checked={p.missions} onChange={p.onMissions} />{t('atlas.missions')}</label>
          <button type="button" class="layer" onClick={p.onScreen}>{t('screen.open')}</button>
          <Views t={t} active={p.view} onView={p.onView} />
          {p.children}
        </div>
      )}
    </>
  );
}
