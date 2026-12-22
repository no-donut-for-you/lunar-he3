/**
 * Design v3: the faint end of the helium-3 colours fades into the grey Moon, so low highland soil reads grey, not as a
 * brown wash. The tiles are opaque, so the fade keys on the colour's luminance, which rises along the Helio ramp: up to
 * 3.6 ppb it is clear, from about 5.2 ppb it keeps its colour. One definition for both globes, the story and the images.
 */
export const FADE = { lo: 108, hi: 144 } as const;
/** ppb where the colour starts to show (the ramp's second stop). */
export const FADE_FROM_PPB = 3.6;
const LUMA = [0.299, 0.587, 0.114];

/** Share of a ramp colour (r, g, b in 0..255) that stays: 0 at the faint end, 1 from about 5.2 ppb up. */
export function fadeOf(r: number, g: number, b: number): number {
  const l = r * LUMA[0] + g * LUMA[1] + b * LUMA[2];
  const t = Math.min(1, Math.max(0, (l - FADE.lo) / (FADE.hi - FADE.lo)));
  return t * t * (3 - 2 * t);
}

/** Fades one map tile in place (RGBA bytes), for Cesium, whose imagery layers cannot do it themselves. */
export function fadeTile(px: Uint8ClampedArray) {
  for (let i = 0; i < px.length; i += 4) if (px[i + 3]) px[i + 3] *= fadeOf(px[i], px[i + 1], px[i + 2]);
}
