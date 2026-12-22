import { useEffect, useRef, useState } from 'preact/hooks';
import { createGlobe, type Globe, type View } from './ortho';
import { createCpuGlobe } from './cpu';
import Legend, { type LegendSpec } from './Legend';
import './story.css';

export interface StoryView { layer?: string; lat?: number; lon?: number; zoom?: number }
/** `align`: the legend centred under the disc (home hero) or on the leading edge (chapter pages). */
interface Props { view: StoryView; images: Record<string, string>; label: string; legend?: LegendSpec; align?: 'center' | 'start' }

const MIX: Record<string, number> = { he3: 0.92, tio2: 0.72, illumination: 0.85 };

/** One globe on one view (the home hero, a story chapter), with the layer's legend under it. */
export default function StoryGlobe({ view, images, label, legend, align = 'center' }: Props) {
  const canvas = useRef<HTMLCanvasElement>(null);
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
    let cur: View = { lat: view.lat ?? 8, lon: view.lon ?? 10, zoom: Math.min(1.06, view.zoom ?? 1), layer: 'basemap', mix: 0 };
    let alive = true;
    const render = () => globe.draw(cur);
    // Phones get the 1024 px textures: the disc is under ~1100 device pixels, so 2048 only costs bytes.
    const small = c.clientWidth * devicePixelRatio < 1100;
    const src = (l: string) => (small ? images[l].replace('_2048', '_1024') : images[l]);
    const load = (l: string) => globe.load(l, src(l)).then(() => true, () => false);
    const overlay = view.layer && view.layer !== 'basemap' && images[view.layer] ? view.layer : null;
    // Each texture upload runs in its own idle task, so no single task blocks the main thread for long.
    const yieldTask = () => new Promise<void>((r) => ('requestIdleCallback' in window ? requestIdleCallback(() => r(), { timeout: 600 }) : setTimeout(r, 0)));
    globe.resize();
    // The overlay loads with the basemap, so the globe fades in already coloured (no grey first frame).
    load('basemap').then(async () => (overlay ? (await yieldTask(), load(overlay)) : false)).then((ok) => {
      if (!alive) return;
      if (overlay && ok) { cur = { ...cur, layer: overlay, mix: MIX[overlay] ?? 0.8 }; setLayer(overlay); }
      render(); setReady(true);
    });
    const ro = new ResizeObserver(() => { globe.resize(); render(); });
    ro.observe(c);
    return () => { alive = false; ro.disconnect(); };
  }

  return (
    <div class="sg" data-legend={align}>
      <div class="sg-stage">
        <canvas ref={canvas} class={`story-globe${ready ? ' ready' : ''}`} role="img" aria-label={label} />
        {legend && <Legend spec={legend} on={layer !== 'basemap'} />}
      </div>
    </div>
  );
}
