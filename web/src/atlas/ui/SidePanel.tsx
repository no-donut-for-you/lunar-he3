import type { ComponentChildren } from 'preact';
import type { ClientT } from '@/i18n/client';
import type { LayerId, Manifest } from '../types';
import { LayerBar } from './LayerBar';
import { Views, type ViewId } from './Views';

interface Props {
  t: ClientT; manifest: Manifest | null; layers: LayerId[]; active: LayerId; open: boolean; missions: boolean; legend: ComponentChildren; view: ViewId | null;
  onLayer: (id: LayerId) => void; onMissions: () => void; onView: (v: ViewId) => void; onClose: () => void; onScreen: () => void;
}

/** Start-side panel on wide screens (layers, missions, legend); on phones the same content as a sheet from the layer chip. */
export function SidePanel(p: Props) {
  const { t } = p;
  return (
    <aside class={p.open ? 'side sheet open' : 'side'} aria-label={t('atlas.layers')}>
      <div class="side-top">
        <LayerBar t={t} manifest={p.manifest} layers={p.layers} active={p.active} onChange={(id) => { p.onLayer(id); if (p.open) p.onClose(); }} />
        <button type="button" class="layer toggle-row" aria-pressed={p.missions} onClick={p.onMissions}>
          <span class={p.missions ? 'tog on' : 'tog'} aria-hidden="true" />
          <span class="layer-text"><span class="layer-name">{t('atlas.missions')}</span><span class="layer-why">{t('atlas.missionsWhy')}</span></span>
        </button>
        <Views t={t} active={p.view} onView={(v) => { p.onView(v); p.onClose(); }} class="views-side" />
        <button type="button" class="layer toggle-row" onClick={() => { p.onScreen(); }}>
          <span class="layer-text"><span class="layer-name">{t('screen.open')}</span><span class="layer-why">{t('screen.why')}</span></span>
        </button>
      </div>
      {p.legend}
      {p.open && <button type="button" class="btn side-done" onClick={p.onClose}>{t('atlas.close')}</button>}
    </aside>
  );
}
