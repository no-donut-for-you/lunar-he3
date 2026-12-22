import type { LayerId, Point } from './types';
import { LAYER_IDS } from './layers';
import { readCriteria, writeCriteria, type Criteria } from './screen';

export interface ViewState {
  layer: LayerId;
  pick: Point | null;
  radiusKm: number;
  compare: Point[];
  site: string | null;
  missions: boolean;
  /** Screening criteria when the Screen sites panel is open (shared in the link). */
  screen: Criteria | null;
}

export const DEFAULT_STATE: ViewState = { layer: 'he3', pick: null, radiusKm: 50, compare: [], site: null, missions: true, screen: null };

const pt = (s: string | null): Point | null => {
  if (!s) return null;
  const [lat, lon] = s.split(',').map(Number);
  return Number.isFinite(lat) && Number.isFinite(lon) && Math.abs(lat) <= 90 && Math.abs(lon) <= 180 ? { lat, lon } : null;
};
const fmt = (p: Point) => `${p.lat.toFixed(3)},${p.lon.toFixed(3)}`;

export function readState(search: string): ViewState {
  const q = new URLSearchParams(search);
  const layer = q.get('layer') as LayerId | null;
  const r = Number(q.get('r'));
  return {
    layer: layer && LAYER_IDS.includes(layer) ? layer : DEFAULT_STATE.layer,
    pick: pt(q.get('at')),
    radiusKm: r >= 5 && r <= 300 ? r : DEFAULT_STATE.radiusKm,
    compare: (q.get('cmp') ?? '').split(';').map(pt).filter((p): p is Point => !!p).slice(0, 3),
    site: q.get('site') ?? q.get('place'),
    missions: q.get('missions') !== '0',
    screen: readCriteria(q),
  };
}

export function writeState(s: ViewState): string {
  const q = new URLSearchParams();
  if (s.layer !== DEFAULT_STATE.layer) q.set('layer', s.layer);
  if (s.pick) q.set('at', fmt(s.pick));
  if (s.pick && s.radiusKm !== DEFAULT_STATE.radiusKm) q.set('r', String(s.radiusKm)); // the circle belongs to the picked place
  if (s.compare.length) q.set('cmp', s.compare.map(fmt).join(';'));
  if (s.site) q.set('site', s.site);
  if (!s.missions) q.set('missions', '0');
  if (s.screen) writeCriteria(q, s.screen);
  const str = q.toString().replace(/%2C/g, ',').replace(/%3B/g, ';');
  return str ? `?${str}` : '';
}
