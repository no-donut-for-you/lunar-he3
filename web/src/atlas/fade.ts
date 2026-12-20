/**
 * Design v2: the faint end of the helium-3 colours fades into the grey Moon, so low highland soil reads grey, not as a
 * red wash. The tiles are opaque, so the fade keys on the colour's luminance, which rises along the Helio ramp: about
 * 4 ppb (#6d2a38 region) and below is clear, 6.5 ppb and up keeps its colour. Used by the CPU story globe, the build-time
 * images and the story globe shader, so all of them match the atlas globe (below).
 */
export const FADE = { lo: 66, hi: 92 } as const;
const LUMA = [0.299, 0.587, 0.114];

/** Share of a ramp colour (r, g, b in 0..255) that stays: 0 at the faint end, 1 from about 6.5 ppb up. */
export function fadeOf(r: number, g: number, b: number): number {
  const l = r * LUMA[0] + g * LUMA[1] + b * LUMA[2];
  const t = Math.min(1, Math.max(0, (l - FADE.lo) / (FADE.hi - FADE.lo)));
  return t * t * (3 - 2 * t);
}

/** The globe does the same on the GPU with Cesium's colorToAlpha: the ramp's first colour, cut up to this channel distance (about 5 ppb). */
export const FADE_COLOR = '#3b1b2e';
export const FADE_CUT = 0.3;
