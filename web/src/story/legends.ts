import { existsSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import type { T } from '@/i18n/t';
import type { LegendSpec } from './Legend';
import { withDataVersion } from '@/atlas/build/dataVersion';
import { shownSpan } from '@/atlas/grid';
import { rampCss } from '@/atlas/layers';

interface Stop { value: number; color: string }
export interface Source { title: string; credit: string; licence?: string; resolution?: string; citation?: string }
interface Layer { title?: string; legend?: { min: number; max: number; stops: Stop[] }; grid?: { stats?: { min: number; max: number } }; source?: Source }

const PUBLIC = join(process.cwd(), 'public');

/** Build-time only: the data manifest, so legends and source tables match the map exactly. */
export function manifest(): { layers: Record<string, Layer>; generated?: string; model?: string } {
  try { return JSON.parse(readFileSync(join(PUBLIC, 'grids/manifest.json'), 'utf8')); } catch { return { layers: {} }; }
}
const layers = () => manifest().layers ?? {};

/** The sharpest image of a layer that exists in /images. */
export function layerImage(layer: string): string | undefined {
  for (const size of [2048, 1024]) {
    const p = `/images/${layer}_${size}.webp`;
    if (existsSync(join(PUBLIC, p))) return withDataVersion(p);
  }
  return undefined;
}

export function storyLegends(t: T, fmt: (n: number) => string): Record<string, LegendSpec> {
  const all = layers();
  // `whole`: the scale covers every value on the map, as the atlas legend does; the others are open at the top.
  const spec = (id: string, title: string, caption: string, fallback: [number, number], whole = false): LegendSpec => {
    const l = all[id]?.legend;
    const span = (whole && shownSpan(all[id]?.grid?.stats)) || (l ? [l.min, l.max] as [number, number] : fallback);
    return { title, caption, min: fmt(span[0]), max: `${fmt(span[1])}${whole ? '' : '+'}`, ramp: l ? rampCss(l.stops, span) : 'var(--helio)' };
  };
  return {
    he3: spec('he3', t('home.legend.he3'), t('home.legend.estimated'), [1, 13], true),
    tio2: spec('tio2', t('home.legend.tio2'), t('home.legend.orbit'), [1, 12]),
    illumination: { ...spec('illumination', t('home.legend.sun'), t('home.legend.poles'), [0, 80]), max: fmt(all.illumination?.legend?.max ?? 80) },
  };
}
