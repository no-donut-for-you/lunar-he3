import { useEffect, useRef, useState } from 'preact/hooks';
import { createGlobe, type Globe, type View } from './ortho';
import { createCpuGlobe } from './cpu';
import Legend, { type LegendSpec } from './Legend';
import './story.css';

export interface StoryView { layer?: string; lat?: number; lon?: number; zoom?: number }
interface Props { views: StoryView[]; images: Record<string, string>; label: string; legends: Record<string, LegendSpec>; /** Legend always centred under the disc (the home hero), never measured into a corner. */ centered?: boolean }

const ease = (t: number) => (t < 0.5 ? 2 * t * t : 1 - (-2 * t + 2) ** 2 / 2);
const MIX: Record<string, number> = { he3: 0.92, tio2: 0.72, illumination: 0.85 };

/** Sticky globe that follows the chapter in view (event "story:chapter" from progress.ts), with a legend for overlays. */
export default function StoryGlobe({ views, images, label, legends, centered = false }: Props) {
  const canvas = useRef<HTMLCanvasElement>(null);
  const box = useRef<HTMLDivElement>(null);
  const [layer, setLayer] = useState('basemap');
  const [ready, setReady] = useState(false);

  useEffect(() => {
    // Start the GPU work in its own task, after hydration, so neither task blocks the main thread for long.
    let stop = () => {};
    const id = setTimeout(() => { stop = start() ?? stop; }, 0);
    return () => { clearTimeout(id); stop(); };
  }, []);

  function start() {
    const c = canvas.current;
    if (!c) return;
    let globe: Globe;
    try { globe = createGlobe(c) ?? createCpuGlobe(c); } catch { globe = createCpuGlobe(c); }
    const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
    const v0 = views[0] ?? {};
    let cur: View = { lat: v0.lat ?? 8, lon: v0.lon ?? 10, zoom: Math.min(1.06, v0.zoom ?? 1), layer: 'basemap', mix: 0 };
    let anim = 0, alive = true, idx = -1;
    const render = () => globe.draw(cur);
    // Phones get the 1024 px textures: the disc is under ~1100 device pixels, so 2048 only costs bytes.
    const small = c.clientWidth * devicePixelRatio < 1100;
    const src = (l: string) => (small ? images[l].replace('_2048', '_1024') : images[l]);
    const load = (l: string) => (images[l] ? globe.load(l, src(l)).then(() => true, () => false) : Promise.resolve(false));

    const goTo = async (v: StoryView) => {
      const want = v.layer && images[v.layer] ? v.layer : 'basemap';
      const layerOk = want === 'basemap' || (await load(want));
      if (!alive) return;
      const to: View = { lat: v.lat ?? cur.lat, lon: v.lon ?? cur.lon, zoom: Math.min(1.06, v.zoom ?? 1), layer: layerOk ? want : 'basemap', mix: layerOk && want !== 'basemap' ? MIX[want] ?? 0.8 : 0 };
      setLayer(to.layer);
      const from = { ...cur };
      let dLon = to.lon - from.lon; if (dLon > 180) dLon -= 360; if (dLon < -180) dLon += 360;
      cancelAnimationFrame(anim);
      const t0 = performance.now(), dur = reduce ? 0 : 1100;
      const swap = from.layer !== to.layer && from.mix > 0 && to.mix > 0;
      const step = (now: number) => {
        const k = dur ? ease(Math.min(1, (now - t0) / dur)) : 1;
        const lay = swap ? (k < 0.5 ? from.layer : to.layer) : to.mix > 0 ? to.layer : from.layer;
        const mix = swap ? (k < 0.5 ? from.mix * (1 - 2 * k) : to.mix * (2 * k - 1)) : from.mix + (to.mix - from.mix) * k;
        cur = { lat: from.lat + (to.lat - from.lat) * k, lon: from.lon + dLon * k, zoom: from.zoom + (to.zoom - from.zoom) * k, layer: lay, mix };
        render();
        if (k < 1) anim = requestAnimationFrame(step); else cur = to;
      };
      anim = requestAnimationFrame(step);
    };

    // On phones the globe sits in the hero only, so it keeps the hero view.
    const phone = matchMedia('(max-width: 860px)');
    const activate = (i: number) => {
      if (i === idx || !views[i] || (phone.matches && i > 0)) return;
      idx = i;
      goTo(views[i]);
    };
    const onChapter = (e: Event) => activate((e as CustomEvent<number>).detail);
    globe.resize();
    // The hero view's overlay loads with the basemap, so the globe fades in already coloured (no grey first frame).
    const l0 = v0.layer && v0.layer !== 'basemap' && images[v0.layer] ? v0.layer : null;
    // Each texture upload runs in its own idle task, so no single task blocks the main thread for long.
    const yieldTask = () => new Promise<void>((r) => ('requestIdleCallback' in window ? requestIdleCallback(() => r(), { timeout: 600 }) : setTimeout(r, 0)));
    load('basemap').then(async () => (l0 ? (await yieldTask(), load(l0)) : false)).then((ok) => {
      if (!alive) return;
      if (l0 && ok) { cur = { ...cur, layer: l0, mix: MIX[l0] ?? 0.8 }; setLayer(l0); idx = 0; }
      render(); setReady(true); activate(Number(document.getElementById('story')?.dataset.active ?? 0));
    });
    document.addEventListener('story:chapter', onChapter);
    const ro = new ResizeObserver(() => { globe.resize(); render(); if (box.current && !centered) placeLegend(box.current, c); });
    ro.observe(c);
    // The legend is observed too: its height changes with the layer, and so does the offset that clears the disc.
    const lg = box.current?.querySelector('.sg-legend');
    if (box.current) ro.observe(box.current);
    if (lg) ro.observe(lg);
    return () => { alive = false; document.removeEventListener('story:chapter', onChapter); ro.disconnect(); cancelAnimationFrame(anim); };
  }

  return (
    <div class="sg" ref={box} data-legend={centered ? 'center' : undefined}>
      <div class="sg-stage">
        <canvas ref={canvas} class={`story-globe${ready ? ' ready' : ''}`} role="img" aria-label={label} />
        <Legend spec={legends[layer]} />
      </div>
    </div>
  );
}

/** Disc radius as a share of half the canvas, with room for the largest zoom and the limb glow. */
const DISC = 0.94 * 1.03;
const GAP = 16;

/**
 * Puts the legend beside the disc when the free corner allows it, never on it: "side" offsets it past the stage edge
 * by the least amount that clears the disc, within the free space of the column plus the grid gap; otherwise "below".
 */
function placeLegend(sg: HTMLElement, c: HTMLCanvasElement) {
  const legend = sg.querySelector<HTMLElement>('.sg-legend');
  if (!legend) return;
  const s = c.clientWidth, w = legend.offsetWidth, h = legend.offsetHeight;
  if (!s || !w) return;
  const half = s / 2, r = half * DISC + GAP;
  const dy = half - h;
  const reach = dy >= r ? 0 : Math.sqrt(r * r - dy * dy);
  const shift = Math.max(0, w - half + reach);
  const story = sg.closest<HTMLElement>('.story');
  const gap = story ? parseFloat(getComputedStyle(story).columnGap) || 0 : 0;
  const room = sg.clientWidth - s + gap - GAP;
  if (shift <= room) { sg.dataset.legend = 'side'; sg.style.setProperty('--lg-x', `${Math.round(shift)}px`); }
  else { sg.dataset.legend = 'below'; sg.style.removeProperty('--lg-x'); }
}
