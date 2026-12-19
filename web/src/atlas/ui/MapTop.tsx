import type { RefObject } from 'preact';
import type { ClientT } from '@/i18n/client';
import type { Format } from '../format';
import type { LayerId, Manifest, Mission, Point, Site } from '../types';
import { swatchOf } from './LayerBar';
import { Search } from './Search';
import { Views, type ViewId } from './Views';

interface Props {
  t: ClientT; f: Format; sites: Site[]; he3: Map<string, number | null>; missions: Mission[]; inputRef: RefObject<HTMLInputElement | null>;
  layerId: LayerId; manifest: Manifest | null; view: ViewId | null; layersOpen: boolean;
  onLayers: () => void; onSite: (s: Site) => void; onPoint: (p: Point) => void; onView: (v: ViewId) => void;
}

/** Top of the map: search, then the side views (wide screens) or the layer chip (phones). */
export function MapTop(p: Props) {
  const { t } = p;
  return (
    <div class="map-top">
      <Search t={t} f={p.f} sites={p.sites} he3={p.he3} missions={p.missions} inputRef={p.inputRef} onSite={p.onSite} onPoint={p.onPoint} />
      <button type="button" class="layer-chip" aria-expanded={p.layersOpen} onClick={p.onLayers}>
        <span class="layer-sw sm" style={{ background: swatchOf(p.manifest, p.layerId) }} aria-hidden="true" />
        <span class="sr-only">{t('atlas.layers')}: </span><span>{t(`atlas.layer.${p.layerId}`)}</span>
      </button>
      <Views t={t} active={p.view} onView={p.onView} class="views-top" />
    </div>
  );
}
