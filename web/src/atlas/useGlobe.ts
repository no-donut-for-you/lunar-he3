import { useEffect, useRef, useState } from 'preact/hooks';
import type { RefObject } from 'preact';
import type { Globe, TileSource } from './globe';
import type { ViewState } from './state';
import type { LayerId, Manifest, Point } from './types';
import { FAR, START, inSight, lensOf } from './opening';
import { project, sameView, tanLimb, unproject, type Cam, type Lens, type XY } from './light/camera';
import { gridFor, lookOf, lowTint, tileUrl, type TileVersions } from './layers';
import { prefetchGlobe } from './prefetch';
import { Handover, cesiumWhen } from './swap';
import { LightGlobe } from './light/LightGlobe';
import { lightUrl, texSize } from './light/prefetch';
import type { LightLayer } from './light/renderer';

function webglOk(): boolean {
  try { return !!document.createElement('canvas').getContext('webgl2'); } catch { return false; }
}

/** What is drawn over the globe needs per frame: where a surface point shows in its viewport, and the Moon's radius there. */
export interface GlobeView { at(p: Point): XY | null; radius: number }

/** Longest the light globe waits for Cesium's tiles of its view. */
const HANDOVER_WAIT_MS = 120_000;
/** The light globe fades out over Cesium in this time (atlas.css). */
const OUT_MS = 500;
const reduced = () => matchMedia('(prefers-reduced-motion: reduce)').matches;
/** The whole Moon turned to a place: a pole shows near the edge, not as a flat cap from above. */
const facing = (p: Point, km = START.km): Cam => ({ lat: Math.max(-60, Math.min(60, p.lat)), lon: p.lon, km, hdg: 0 });

/** The layer as the light globe draws it, or null when it has no whole-globe image (then only Cesium can show it). */
export function lightLayer(manifest: Manifest, id: LayerId): LightLayer | null {
  if (id === 'basemap') return { url: null, fade: false, tint: null, look: lookOf(id) };
  const g = gridFor(manifest, id);
  return g?.images ? { url: lightUrl(id), fade: id === 'he3', tint: lowTint(g), look: lookOf(id) } : null;
}

/**
 * The atlas globe in three steps, all through one camera and lens (opening.ts). First the still image of the opening
 * view, which paints with the page; taps and names already work on it. Then the light globe (light/): the whole-globe
 * images on a small WebGL2 canvas, see-through over the still until the reader turns the Moon or picks another layer.
 * Cesium loads behind it once the reader has used the globe and pauses (or at once when they zoom past what the images
 * show, choose a layer without a whole-globe image or screen sites), is put on the light globe's camera and replaces it
 * when its tiles for that view are drawn (swap.ts). A reader who only looks never pays for Cesium's seconds of
 * main-thread work on a phone. Without WebGL the still image stays, with its names and taps.
 */
export function useGlobe(ref: RefObject<HTMLDivElement | null>, manifest: Manifest | null, state: ViewState, onPick: (p: Point, at: XY) => void, eager: boolean, versions?: TileVersions, needCesium = false) {
  const globe = useRef<Globe | null>(null);
  const light = useRef<LightGlobe | null>(null);
  const handover = useRef<Handover | null>(null);
  const lens = useRef<Lens>({ w: 1, h: 1, f: 1 });
  const painters = useRef(new Set<(v: GlobeView) => void>());
  const pickRef = useRef(onPick);
  pickRef.current = onPick;
  // where the camera opens when a place was chosen before any globe was up
  const opening = useRef<Cam | null>(null);
  // a view closer than the light globe can show, flown to once Cesium has taken over
  const pending = useRef<Cam | null>(null);
  const forced = useRef(false);
  // the reader has touched, dragged, wheeled, typed or moved a mouse over the globe, or flown somewhere (cesiumWhen)
  const used = useRef(false);
  const [lightOn, setLightOn] = useState(false);
  const [noLight, setNoLight] = useState(false);
  const [wanted, setWanted] = useState(false);
  const [ready, setReady] = useState(false);
  const [painted, setPainted] = useState(false);
  const [failed, setFailed] = useState(false);
  const [detail, setDetail] = useState(false);
  const [cesiumOff, setCesiumOff] = useState(false);
  // the still image no longer shows what the globe shows (turned, zoomed, another layer): the live globe is seen from now on
  const [moved, setMoved] = useState(false);
  const [close, setClose] = useState(false);
  const live = useRef({ painted, lightOn, moved, close });
  live.current = { painted, lightOn, moved, close };
  /** Cesium now: the reader wants more than the light globe shows ("loading detail" until it takes over). */
  const force = () => { forced.current = true; if (!live.current.painted) setDetail(true); };
  if (needCesium) forced.current = true;

  /** The globe the reader is using: Cesium once handed over, else the light globe, else none (the still image). */
  const active = () => (live.current.painted ? globe.current : live.current.lightOn ? light.current : null);
  const view = (): GlobeView & { km: number } => {
    const g = active(), l = lens.current, km = g?.km ?? START.km;
    return { at: g ? (p) => g.at(p) : (p) => project(START, l, p), radius: l.f * tanLimb(km), km };
  };
  const paint = () => {
    const v = view();
    painters.current.forEach((fn) => fn(v));
    if (!live.current.moved && active()?.atStart === false) setMoved(true);
    if (live.current.close !== v.km < START.km * 0.97) setClose(!live.current.close);
  };
  const onView = (fn: (v: GlobeView) => void) => { painters.current.add(fn); fn(view()); return () => { painters.current.delete(fn); }; };

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const use = (e: Event) => { if (e.type !== 'pointermove' || (e as PointerEvent).pointerType === 'mouse') used.current = true; };
    const kinds = ['pointerdown', 'pointermove', 'wheel', 'keydown'];
    kinds.forEach((k) => el.addEventListener(k, use, { capture: true, passive: true }));
    const size = new ResizeObserver(() => {
      lens.current = lensOf(el);
      light.current?.resize(lens.current);
      globe.current?.setLens(lens.current);
      paint();
    });
    size.observe(el);
    return () => { size.disconnect(); kinds.forEach((k) => el.removeEventListener(k, use, { capture: true })); };
  }, []);
  useEffect(() => { if (state.layer !== 'he3' || needCesium) setMoved(true); }, [state.layer, needCesium]);
  useEffect(paint, [lightOn, painted]);

  // 1. The light globe, as soon as the manifest is in (its images were fetched ahead by AtlasLoader).
  useEffect(() => {
    if (!ref.current || !manifest) return;
    if (!webglOk()) { setFailed(true); return; }
    const layer = lightLayer(manifest, state.layer);
    let lg: LightGlobe;
    lens.current = lensOf(ref.current);
    try {
      lg = new LightGlobe(ref.current, lens.current, texSize(), {
        onPick: (p, at) => pickRef.current(p, at),
        onLimit: force,
        onBusy: (on) => { if (!on) void handover.current?.poke(); },
        onPaint: () => { if (!live.current.painted) paint(); },
      });
    } catch { setNoLight(true); return; }
    light.current = lg;
    const first = opening.current;
    if (first) { lg.setView(first); if (first.km < lg.limitKm) { pending.current = first; force(); } }
    if (!layer) force();
    let alive = true;
    Promise.all([lg.setBase(lightUrl('basemap')), layer ? lg.setLayer(layer) : null]).then(() => {
      if (alive) requestAnimationFrame(() => {
        if (!alive) return;
        performance.mark('helunar-light');
        setLightOn(true);
        // A deep link opens in the still image's view and turns to the place once drawn, when it is not in that view.
        if (eager && state.pick && !first && !used.current && !inSight(ref.current!, lens.current, state.pick)) lg.flyTo(facing(state.pick));
      });
    }).catch(() => { if (alive) { lg.destroy(); light.current = null; setNoLight(true); } });
    return () => { alive = false; lg.destroy(); light.current = null; };
  }, [manifest]);

  // 2. Cesium: downloaded once the light globe is up, started when the reader has used the globe and pauses, or needs more.
  useEffect(() => {
    if (wanted || failed || !(lightOn || noLight)) return;
    const downloaded = prefetchGlobe();
    if (noLight) { setWanted(true); return; }
    const ctl = new AbortController();
    cesiumWhen(() => !!light.current?.busy, () => forced.current, ctl.signal, downloaded, () => used.current).then(() => setWanted(true));
    return () => ctl.abort();
  }, [lightOn, noLight, failed]);

  // 3. Cesium on the light globe's camera, drawn hidden under it, then handed over.
  useEffect(() => {
    if (!ref.current || !manifest || !wanted) return;
    let alive = true;
    import('./globe').then(({ Globe }) => {
      if (!alive || !ref.current) return;
      const b = manifest.layers.basemap;
      const base: TileSource = { url: tileUrl(b ?? { id: 'basemap' }, versions), maxZoom: b?.maxZoom ?? 6 };
      const g = new Globe(ref.current, lens.current, base, {
        onPick: (p, at) => { if (live.current.painted) pickRef.current(p, at); },
        onPaint: () => { if (live.current.painted) paint(); },
      });
      globe.current = g;
      const finish = () => {
        setPainted(true);
        setDetail(false);
        const lg = light.current;
        light.current = null;
        if (lg) { lg.canvas.classList.add('out'); setTimeout(() => lg.destroy(), reduced() ? 0 : OUT_MS); }
        const t = pending.current;
        pending.current = null;
        if (t) g.flyTo(t);
      };
      const lg = light.current;
      if (!lg) {
        g.setView(opening.current ?? START);
        setReady(true);
        g.whenPainted().then(() => alive && finish());
        return;
      }
      // The light globe stays until Cesium's tiles are really in (on a slow phone network that can take long).
      const sync = () => { g.setView(light.current?.cam ?? lg.cam); return g.whenPainted(HANDOVER_WAIT_MS); };
      handover.current = new Handover({ sync, version: () => light.current?.version ?? 0, busy: () => !!light.current?.busy, commit: () => alive && finish() });
      setReady(true);
      void handover.current.poke();
    }).catch(() => { setCesiumOff(true); if (!light.current) setFailed(true); else setDetail(false); });
    return () => { alive = false; handover.current?.cancel(); handover.current = null; globe.current?.destroy(); globe.current = null; };
  }, [manifest, wanted]);

  useEffect(() => {
    const lg = light.current;
    if (!lg || !manifest) return;
    const l = lightLayer(manifest, state.layer);
    if (l) lg.setLayer(l).catch(force); else force();
  }, [lightOn, state.layer]);

  const middle = (): XY => ({ x: lens.current.w / 2, y: lens.current.h / 2 });
  const pointAt = (x: number, y: number): Point | null => { const g = active(); return g ? g.pointAt(x, y) : unproject(START, lens.current, x, y); };

  const onKey = (e: KeyboardEvent) => {
    const g = active();
    if (e.key === 'Enter') {
      const at = middle(), p = pointAt(at.x, at.y);
      e.preventDefault();
      if (p) pickRef.current(p, at);
      return;
    }
    if (!g) return;
    const step = e.shiftKey ? 10 : 3;
    const actions: Record<string, () => void> = {
      ArrowLeft: () => g.rotate(-step, 0), ArrowRight: () => g.rotate(step, 0),
      ArrowUp: () => g.rotate(0, step), ArrowDown: () => g.rotate(0, -step),
      '+': () => g.zoom(0.7), '=': () => g.zoom(0.7), '-': () => g.zoom(1.4),
    };
    const act = actions[e.key];
    if (act) { e.preventDefault(); act(); if (!painted) void handover.current?.poke(); }
  };

  /** A tap on the still image (before any globe is up, or without WebGL) reads the point under the pointer. */
  const onClick = (e: MouseEvent) => {
    if (painted || light.current || !ref.current) return;
    const r = ref.current.getBoundingClientRect(), at = { x: e.clientX - r.left, y: e.clientY - r.top };
    const p = unproject(START, lens.current, at.x, at.y);
    if (p) pickRef.current(p, at);
  };

  const flyTo = (c: Cam) => {
    used.current = true;
    if (painted && globe.current) { globe.current.flyTo(c); return; }
    const lg = light.current;
    if (!lg) { opening.current = sameView(c, START) ? null : c; return; }
    pending.current = c.km < lg.limitKm ? c : null;
    lg.flyTo(c);
  };

  return {
    ready, painted, lightOn, failed, detail, moved, close, onKey, onClick, onView, pointAt,
    /** Cesium is on its way (its code, then its first tiles): bulk downloads such as whole grids can wait. */
    fetching: wanted && !painted && !failed && !cesiumOff,
    /** Turns the Moon to a place that is out of sight or near its edge; one already in view stays where it is. `km`: a closer look. */
    show: (p: Point, km?: number) => {
      if (km) { flyTo({ ...facing(p, km), lat: p.lat }); return; }
      const el = ref.current;
      if (el && !inSight(el, lens.current, p, view())) flyTo(inSight(el, lens.current, p) ? START : facing(p));
    },
    /** The whole Moon from one of its sides. */
    home: (id: 'near' | 'far' | 'north' | 'south') => flyTo(id === 'near' ? START : id === 'far' ? FAR : { lat: id === 'north' ? 89.9 : -89.9, lon: 0, km: 4200, hdg: 0 }),
    setOverlay: (src: TileSource | null) => globe.current?.setOverlay(src),
    setHighlight: (url: string | null) => globe.current?.setHighlight(url),
  };
}
