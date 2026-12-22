import type { ScreenResult } from './screen';

/** White, brighter than anything on the map, so passing cells read as lit over any layer. */
const COLOR = [255, 255, 255, 235];

/** The passing cells as a whole-globe equirectangular PNG (one pixel per 0.25 degree cell, clear elsewhere). */
export function highlightUrl(r: ScreenResult): string | null {
  if (!r.cells) return null;
  const c = Object.assign(document.createElement('canvas'), { width: r.width, height: r.height });
  const g = c.getContext('2d');
  if (!g) return null;
  const img = g.createImageData(r.width, r.height);
  for (let i = 0; i < r.mask.length; i++) if (r.mask[i]) img.data.set(COLOR, i * 4);
  g.putImageData(img, 0, 0);
  return c.toDataURL('image/png');
}
