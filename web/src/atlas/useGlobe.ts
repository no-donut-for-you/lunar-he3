import { useEffect, useRef, useState } from 'preact/hooks';
import type { RefObject } from 'preact';
import type { Globe, TileSource } from './globe';
import type { ViewState } from './state';
import type { Manifest, Mission, Point } from './types';
import { START, START_KM, framingOf, pointerPoint } from './poster';

const BASE: TileSource = { url: '/tiles/basemap/{z}/{x}/{y}.webp', maxZoom: 6 };
/** Without any input, Cesium (about 1 MB gzip and a second of main-thread work on a phone) starts this long after the page is idle. */
const IDLE_START_MS = 2500;
const WAKE = ['pointerdown', 'keydown', 'wheel', 'touchstart'] as const;

function webglOk(): boolean {
  try { return !!document.createElement('canvas').getContext('webgl2'); } catch { return false; }
}

/** Resolves on the first user input inside the atlas, or a while after the page has loaded and gone idle. */
function whenWanted(el: HTMLElement, signal: AbortSignal): Promise<void> {
  return new Promise((resolve) => {
    const go = () => { if (!signal.aborted) resolve(); };
    const root = el.closest('.atlas') ?? el;
    WAKE.forEach((ev) => root.addEventListener(ev, go, { once: true, passive: true, signal }));
    const idle = () => setTimeout(() => ('requestIdleCallback' in window ? requestIdleCallback(go, { timeout: 2000 }) : go()), IDLE_START_MS);
    if (document.readyState === 'complete') idle(); else addEventListener('load', idle, { once: true, signal });
  });
}

interface View { p: Point; km: number; lift?: number }

/** On phones the report opens as a bottom sheet up to 64% of the screen (atlas-report.css): a picked place is framed above it. */
const sheetLift = () => (matchMedia('(max-width: 900px)').matches ? Math.round(0.32 * innerHeight) : 0);

/**
 * Creates the Cesium globe lazily and keeps it in sync with state. Until it has painted, the server-rendered
 * poster shows the same opening view, and a tap or Enter on it already picks the point under it.
 * A deep link (`eager`, a pick in the URL) starts Cesium at once and opens on that point.
 */
export function useGlobe(ref: RefObject<HTMLDivElement | null>, manifest: Manifest | null, state: ViewState, missions: Mission[], onPick: (p: Point) => void, eager: boolean) {
  const globe = useRef<Globe | null>(null);
  const pickRef = useRef(onPick);
  pickRef.current = onPick;
  // where the camera opens: the deep-linked point, or a place chosen before Cesium was ready
  const opening = useRef<View | null>(null);
  const [wanted, setWanted] = useState(eager);
  const [ready, setReady] = useState(false);
  const [painted, setPainted] = useState(false);
  const paintedRef = useRef(false);
  paintedRef.current = painted;
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    if (wanted || !ref.current) return;
    const ctl = new AbortController();
    whenWanted(ref.current, ctl.signal).then(() => setWanted(true));
    return () => ctl.abort();
  }, [wanted]);

  useEffect(() => {
    if (!ref.current || !manifest || !wanted) return;
    if (!webglOk()) { setFailed(true); return; }
    let alive = true;
    import('./globe').then(async ({ Globe, loadWidgetsCss }) => {
      await loadWidgetsCss();
      if (!alive || !ref.current) return;
      const base = manifest.layers.basemap?.tiles ? { url: `/${manifest.layers.basemap.tiles}/{z}/{x}/{y}.webp`, maxZoom: manifest.layers.basemap.maxZoom ?? 6 } : BASE;
      const g = new Globe(ref.current, base, (p) => { if (paintedRef.current) pickRef.current(p); });
      globe.current = g;
      const el = ref.current;
      const tall = framingOf(el.clientWidth, el.clientHeight) === 'tall';
      // A deep link opens on the place; on phones closer in (as a picked place), so it is not lost on the limb above the sheet.
      const lift = sheetLift();
      const deep = eager && state.pick ? { p: state.pick, km: lift ? 1200 : tall ? 3200 : 2500, lift } : null;
      const v = opening.current ?? deep ?? { p: START, km: START_KM[tall ? 'tall' : 'wide'] };
      g.setView(v.p, v.km, v.lift);
      setReady(true);
      g.whenPainted().then(() => alive && setPainted(true));
    }).catch(() => setFailed(true));
    return () => { alive = false; globe.current?.destroy(); globe.current = null; };
  }, [manifest, wanted]);

  useEffect(() => { if (ready) globe.current?.setPick(state.pick, state.radiusKm); }, [ready, state.pick, state.radiusKm]);
  useEffect(() => { if (ready) globe.current?.setMissions(missions, state.missions, (m) => pickRef.current(m)); }, [ready, state.missions, missions]);

  const onKey = (e: KeyboardEvent) => {
    const g = painted ? globe.current : null;
    if (!g) {
      if (e.key === 'Enter') { e.preventDefault(); pickRef.current(START); }
      return;
    }
    const step = e.shiftKey ? 10 : 3;
    const actions: Record<string, () => void> = {
      ArrowLeft: () => g.rotate(-step, 0), ArrowRight: () => g.rotate(step, 0),
      ArrowUp: () => g.rotate(0, step), ArrowDown: () => g.rotate(0, -step),
      '+': () => g.zoom(0.7), '=': () => g.zoom(0.7), '-': () => g.zoom(1.4),
      Enter: () => { const p = g.centerPoint(); if (p) pickRef.current(p); },
    };
    const act = actions[e.key];
    if (act) { e.preventDefault(); act(); }
  };

  /** A tap on the poster, before Cesium has painted, reads the point under the pointer. */
  const onClick = (e: MouseEvent) => {
    if (painted || !ref.current) return;
    const p = pointerPoint(ref.current, e.clientX, e.clientY);
    if (p) pickRef.current(p);
  };

  /** `framed`: the place is being picked, so on phones it is shown above the report sheet. */
  const flyTo = (p: Point, km = 1500, framed = false) => {
    const lift = framed ? sheetLift() : 0;
    if (globe.current) globe.current.flyTo(p, km, lift);
    else { opening.current = { p, km, lift }; setWanted(true); }
  };
  const tall = () => !!ref.current && framingOf(ref.current.clientWidth, ref.current.clientHeight) === 'tall';

  return {
    ready, painted, failed, onKey, onClick,
    flyTo: (p: Point, km?: number) => flyTo(p, km),
    /** Flies to a place that is being picked (framed above the phone sheet). */
    flyToPick: (p: Point, km?: number) => flyTo(p, km, true),
    /** The surface point under the pointer: Cesium once painted, the poster geometry before. */
    pointAt: (x: number, y: number): Point | null => (painted ? globe.current?.pointAt(x, y) ?? null : ref.current ? pointerPoint(ref.current, x, y) : null),
    /** Back to the opening whole-Moon view, or the same height over another side. */
    home: (p: Point = START) => flyTo(p, START_KM[tall() ? 'tall' : 'wide']),
    setOverlay: (src: TileSource | null) => globe.current?.setOverlay(src),
    setHighlight: (url: string | null) => globe.current?.setHighlight(url),
  };
}
