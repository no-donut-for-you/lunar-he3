import type { Site } from '@/atlas/types';
import { withDataVersion } from '@/atlas/build/dataVersion';

/** Half the width of the square around a place, in km: the place's circle fills about 30% of the picture. */
export const halfKm = (s: Site) => Math.max(160, s.radiusKm * 3.4);

/** Widths of the cropped place map (page column about 520 px, and its 2x). */
export const PLACE_SIZES = [400, 560, 760, 1040] as const;

/** srcset and the ring's diameter as a share of the picture for a place. */
export function placeMap(s: Site) {
  return {
    src: withDataVersion(`/images/place/${s.id}-${PLACE_SIZES[1]}.webp`),
    srcset: PLACE_SIZES.map((w) => `${withDataVersion(`/images/place/${s.id}-${w}.webp`)} ${w}w`).join(', '),
    ring: (s.radiusKm / halfKm(s)) * 100,
  };
}
