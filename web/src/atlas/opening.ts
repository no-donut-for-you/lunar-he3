import { project, tanLimb, type Cam, type Lens, type XY } from './light/camera';
import type { Point } from './types';

/**
 * The opening view: the camera of the still image (assets/scenes/globo-he3.webp), which paints with the page and stays
 * until the reader moves the globe. Found by matching the picture to the photo mosaic, so names, taps and both globes
 * land on the same pixels.
 */
export const START: Cam = { lat: 8.03, lon: 18.2, km: 8700, hdg: -9.5 };
/** The far side from the same height, north up. */
export const FAR: Cam = { lat: -10, lon: -165, km: START.km, hdg: 0 };

/** Diameter of the Moon in the still image, as a share of the image's side. */
export const DISC_SHARE = 0.9643;

/** The lens that shows the Moon `radius` CSS pixels large in the opening view. */
export const lensFor = (w: number, h: number, radius: number): Lens => ({ w: Math.max(1, w), h: Math.max(1, h), f: Math.max(1, radius) / tanLimb(START.km) });

/** The lens of the globe's viewport: the stylesheet sizes `.disc` as the opening Moon (atlas.css). */
export function lensOf(globe: HTMLElement): Lens {
  const disc = globe.querySelector<HTMLElement>('.disc');
  return lensFor(globe.clientWidth, globe.clientHeight, (disc?.offsetWidth ?? globe.clientHeight) / 2);
}

/** Closest a place may be to the limb, as a share of the radius, and to the edge of the map to count as in view. */
const RIM = 0.93, EDGE_PX = 24;

/** Whether a place shows well inside the Moon and the map (the parent of the globe's viewport), in `view` or, without one, in the opening view. */
export function inSight(globe: HTMLElement, lens: Lens, p: Point, view?: { at(p: Point): XY | null; radius: number }): boolean {
  const at = view ? view.at(p) : project(START, lens, p), map = globe.parentElement;
  if (!at || !map) return false;
  const x = at.x + globe.offsetLeft, y = at.y + globe.offsetTop;
  const r = view?.radius ?? lens.f * tanLimb(START.km);
  return Math.hypot(at.x - lens.w / 2, at.y - lens.h / 2) < r * RIM && x > EDGE_PX && x < map.clientWidth - EDGE_PX && y > EDGE_PX && y < map.clientHeight - EDGE_PX;
}
