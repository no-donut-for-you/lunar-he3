import type { RefObject } from 'preact';
import type { ClientT } from '@/i18n/client';
import type { Format } from '../format';
import type { LayerId, Manifest, Mission, Point, Site } from '../types';
import { swatchOf } from './LayerBar';
import { Search } from './Search';

interface Props {
  t: ClientT; f: Format; sites: Site[]; he3: Map<string, number | null>; missions: Mission[]; inputRef: RefObject<HTMLInputElement | null>;
  layerId: LayerId; manifest: Manifest | null; layersOpen: boolean; onLayers: () => void; onSite: (s: Site) => void; onPoint: (p: Point) => void;
}

/** Top of the map: search, then the layer chip (ramp swatch, name, arrow) that opens the layer menu. */
export function MapTop(p: Props) {
  const { t } = p;
  return (
    <div class="map-top">
      <Search t={t} f={p.f} sites={p.sites} he3={p.he3} missions={p.missions} inputRef={p.inputRef} onSite={p.onSite} onPoint={p.onPoint} />
      <button type="button" class="layer-chip" aria-expanded={p.layersOpen} aria-controls={p.layersOpen ? 'layer-menu' : undefined} onClick={p.onLayers}>
        <span class="layer-sw sm" style={{ background: swatchOf(p.manifest, p.layerId) }} aria-hidden="true" />
        <span class="sr-only">{t('atlas.layers')}: </span><span class="chip-name">{t(`atlas.layer.${p.layerId}`)}</span>
        <svg class="chev" width="12" height="12" viewBox="0 0 12 12" aria-hidden="true"><path d="m3 4.5 3 3 3-3" fill="none" stroke="currentColor" stroke-width="1.5" /></svg>
      </button>
    </div>
  );
}
