import type { ComponentChildren } from 'preact';
import { useEffect, useRef } from 'preact/hooks';
import type { ClientT } from '@/i18n/client';
import type { LayerId, Manifest } from '../types';
import { LayerBar } from './LayerBar';
import { Views, type ViewId } from './Views';

interface Props {
  t: ClientT; manifest: Manifest | null; layers: LayerId[]; active: LayerId; missions: boolean; legend: ComponentChildren; view: ViewId | null;
  onLayer: (id: LayerId) => void; onMissions: () => void; onView: (v: ViewId) => void; onClose: () => void; onScreen: () => void;
}

/** Opens from the layer chip: layers, missions, sides of the Moon, screen sites and the full legend. A dropdown on wide screens, a sheet on phones. */
export function LayerMenu(p: Props) {
  const { t } = p;
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    ref.current?.querySelector<HTMLElement>('[aria-checked="true"]')?.focus();
    const onKey = (e: KeyboardEvent) => { if (e.key === 'Escape') p.onClose(); };
    addEventListener('keydown', onKey);
    return () => removeEventListener('keydown', onKey);
  }, []);
  return (
    <div ref={ref} id="layer-menu" class="layer-menu" role="dialog" aria-label={t('atlas.layers')}>
      <LayerBar t={t} manifest={p.manifest} layers={p.layers} active={p.active} onChange={(id) => { p.onLayer(id); p.onClose(); }} />
      <button type="button" class="layer toggle-row" aria-pressed={p.missions} onClick={p.onMissions}>
        <span class={p.missions ? 'tog on' : 'tog'} aria-hidden="true" />
        <span class="layer-text"><span class="layer-name">{t('atlas.missions')}</span><span class="layer-why">{t('atlas.missionsWhy')}</span></span>
      </button>
      <Views t={t} active={p.view} onView={(v) => { p.onView(v); p.onClose(); }} />
      <button type="button" class="layer toggle-row" onClick={() => { p.onScreen(); p.onClose(); }}>
        <span class="layer-text"><span class="layer-name">{t('screen.open')}</span><span class="layer-why">{t('screen.why')}</span></span>
      </button>
      {p.legend}
      <button type="button" class="btn menu-done" onClick={p.onClose}>{t('atlas.close')}</button>
    </div>
  );
}
