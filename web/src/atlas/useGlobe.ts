import { useEffect, useRef, useState } from 'preact/hooks';
import type { RefObject } from 'preact';
import type { Globe, TileSource } from './globe';
import type { ViewState } from './state';
import type { LayerId, Manifest, Mission, Point } from './types';
import { START, START_KM, framingOf, pointerPoint } from './poster';
import { gridFor, lowTint, tileUrl, type TileVersions } from './layers';
import { prefetchGlobe } from './prefetch';
import { Handover, cesiumWhen } from './swap';
import { LightGlobe } from './light/LightGlobe';
import { lightUrl, texSize } from './light/prefetch';
import type { LightLayer } from './light/renderer';

function webglOk(): boolean {
  try { return !!document.createElement('canvas').getContext('webgl2'); } catch { return false; }
}

interface View { p: Point; km: number; lift?: number }

/** On phones the report opens as a bottom sheet up to 64% of the screen (atlas-report.css): a picked place is framed above it. */
const sheetLift = () => (matchMedia('(max-width: 900px)').matches ? Math.round(0.32 * innerHeight) : 0);
/** Longest the light globe waits for Cesium's tiles of its view. */
const HANDOVER_WAIT_MS = 120_000;
const reduced = () => matchMedia('(prefers-reduced-motion: reduce)').matches;

/** The layer as the light globe draws it, or null when it has no whole-globe image (then only Cesium can show it). */
export function lightLayer(manifest: Manifest, id: LayerId): LightLayer | null {
  if (id === 'basemap') return { url: null, fade: false, tint: null };
  const g = gridFor(manifest, id);
  return g?.images ? { url: lightUrl(id), fade: id === 'he3', tint: lowTint(g) } : null;
}

/**
 * The atlas globe in two steps. First the light globe (light/): the whole-globe images on a small WebGL2 canvas, in the
 * same framing as the server-rendered poster, so the reader can turn, zoom a little, switch layers and pick at once.
 * Cesium loads behind it once the reader has used the globe and pauses (or at once when they zoom past what the images
 * show, choose a layer without a whole-globe image or screen sites), is put on the light globe's camera and replaces it
 * when its tiles for that view are drawn (swap.ts). A reader who only looks, or reads a deep-linked place, never pays
 * for Cesium's seconds of main-thread work on a phone. Before either globe is up, a tap or Enter on the poster already
 * picks the point under it.
 */
export function useGlobe(ref: RefObject<HTMLDivElement | null>, manifest: Manifest | null, state: ViewState, missions: Mission[], onPick: (p: Point) => void, eager: boolean, versions?: TileVersions, needCesium = false) {
  const globe = useRef<Globe | null>(null);
  const light = useRef<LightGlobe | null>(null);
  const handover = useRef<Handover | null>(null);
  const pickRef = useRef(onPick);
  pickRef.current = onPick;
  // where the camera opens: the deep-linked point, or a place chosen before any globe was up
  const opening = useRef<View | null>(null);
  // a view closer than the light globe can show, flown to once Cesium has taken over
  const pending = useRef<View | null>(null);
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
  const paintedRef = useRef(false);
  paintedRef.current = painted;
  /** Cesium now: the reader wants more than the light globe shows ("loading detail" until it takes over). */
  const force = () => { forced.current = true; if (!paintedRef.current) setDetail(true); };
  if (needCesium) forced.current = true;

  const tall = () => !!ref.current && framingOf(ref.current.clientWidth, ref.current.clientHeight) === 'tall';
  const posterView = (): View => ({ p: START, km: START_KM[tall() ? 'tall' : 'wide'] });
  const deepView = (): View | null => {
    const lift = sheetLift();
    return eager && state.pick ? { p: state.pick, km: lift ? 1200 : tall() ? 3200 : 2500, lift } : null;
  };
  const openingView = (): View => opening.current ?? deepView() ?? posterView();

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const use = (e: Event) => { if (e.type !== 'pointermove' || (e as PointerEvent).pointerType === 'mouse') used.current = true; };
    const kinds = ['pointerdown', 'pointermove', 'wheel', 'keydown'];
    kinds.forEach((k) => el.addEventListener(k, use, { capture: true, passive: true }));
    return () => kinds.forEach((k) => el.removeEventListener(k, use, { capture: true }));
  }, []);

  // 1. The light globe, as soon as the manifest is in (its images were fetched ahead by AtlasLoader).
  useEffect(() => {
    if (!ref.current || !manifest) return;
    if (!webglOk()) { setFailed(true); return; }
    const layer = lightLayer(manifest, state.layer);
    let lg: LightGlobe;
    try {
      lg = new LightGlobe(ref.current, { ...START, km: START_KM.wide }, texSize(), {
        onPick: (p) => pickRef.current(p),
        onLimit: force,
        onBusy: (on) => { if (!on) void handover.current?.poke(); },
      });
    } catch { setNoLight(true); return; }
    light.current = lg;
    // A deep link opens in the poster's framing (the poster is the first paint) and flies to the place once drawn.
    // Closer than the images allow, the rest of the way waits for Cesium (`pending`), which the reader's first gesture starts.
    const deep = opening.current ? null : deepView();
    const v = deep ? posterView() : openingView();
    lg.setView(v.p, Math.max(v.km, lg.limitKm), v.lift);
    if (v.km < lg.limitKm) { pending.current = v; force(); }
    if (deep && deep.km < lg.limitKm) pending.current = deep;
    if (!layer) force();
    let alive = true;
    Promise.all([lg.setBase(lightUrl('basemap')), layer ? lg.setLayer(layer) : null]).then(() => {
      if (alive) requestAnimationFrame(() => {
        if (!alive) return;
        performance.mark('helunar-light');
        setLightOn(true);
        if (deep && !opening.current && !used.current) lg.flyTo(deep.p, Math.max(deep.km, lg.limitKm), deep.lift);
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
      const g = new Globe(ref.current, base, (p) => { if (paintedRef.current) pickRef.current(p); });
      globe.current = g;
      const finish = () => {
        setPainted(true);
        setDetail(false);
        const lg = light.current;
        light.current = null;
        if (lg) { lg.canvas.classList.add('out'); setTimeout(() => lg.destroy(), reduced() ? 0 : 300); }
        const t = pending.current;
        pending.current = null;
        if (t) g.flyTo(t.p, t.km, t.lift);
      };
      const lg = light.current;
      if (!lg) {
        const v = openingView();
        g.setView(v.p, v.km, v.lift);
        setReady(true);
        g.whenPainted().then(() => alive && finish());
        return;
      }
      // The light globe stays until Cesium's tiles are really in (on a slow phone network that can take long).
      const sync = () => { const c = light.current?.cam ?? lg.cam; g.setView(c, c.km); return g.whenPainted(HANDOVER_WAIT_MS); };
      handover.current = new Handover({ sync, version: () => light.current?.version ?? 0, busy: () => !!light.current?.busy, commit: () => alive && finish() });
      setReady(true);
      void handover.current.poke();
    }).catch(() => { setCesiumOff(true); if (!light.current) setFailed(true); else setDetail(false); });
    return () => { alive = false; handover.current?.cancel(); handover.current = null; globe.current?.destroy(); globe.current = null; };
  }, [manifest, wanted]);

  useEffect(() => { light.current?.setPick(state.pick, state.radiusKm); }, [lightOn, state.pick, state.radiusKm]);
  useEffect(() => {
    const lg = light.current;
    if (!lg || !manifest) return;
    const l = lightLayer(manifest, state.layer);
    if (l) lg.setLayer(l).catch(force); else force();
  }, [lightOn, state.layer]);
  useEffect(() => { if (ready) globe.current?.setPick(state.pick, state.radiusKm); }, [ready, state.pick, state.radiusKm]);
  useEffect(() => { if (ready) globe.current?.setMissions(missions, state.missions, (m) => pickRef.current(m)); }, [ready, state.missions, missions]);

  /** The globe the reader is using: Cesium once handed over, else the light globe. */
  const active = () => (painted ? globe.current : lightOn ? light.current : null);

  const onKey = (e: KeyboardEvent) => {
    const g = active();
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
    if (act) { e.preventDefault(); act(); if (!painted) void handover.current?.poke(); }
  };

  /** A tap on the poster, before any globe is up, reads the point under the pointer. */
  const onClick = (e: MouseEvent) => {
    if (painted || light.current || !ref.current) return;
    const p = pointerPoint(ref.current, e.clientX, e.clientY);
    if (p) pickRef.current(p);
  };

  /** `framed`: the place is being picked, so on phones it is shown above the report sheet. */
  const flyTo = (p: Point, km = 1500, framed = false) => {
    used.current = true;
    const lift = framed ? sheetLift() : 0;
    if (painted && globe.current) { globe.current.flyTo(p, km, lift); return; }
    const lg = light.current;
    if (!lg) { opening.current = { p, km, lift }; return; }
    pending.current = km < lg.limitKm ? { p, km, lift } : null;
    lg.flyTo(p, km, lift);
  };

  return {
    ready, painted, lightOn, failed, detail, onKey, onClick,
    /** Cesium is on its way (its code, then its first tiles): bulk downloads such as whole grids can wait. */
    fetching: wanted && !painted && !failed && !cesiumOff,
    flyTo: (p: Point, km?: number) => flyTo(p, km),
    /** Flies to a place that is being picked (framed above the phone sheet). */
    flyToPick: (p: Point, km?: number) => flyTo(p, km, true),
    /** The surface point under the pointer: the active globe, the poster geometry before. */
    pointAt: (x: number, y: number): Point | null => {
      const g = active();
      return g ? g.pointAt(x, y) : ref.current ? pointerPoint(ref.current, x, y) : null;
    },
    /** Back to the opening whole-Moon view, or the same height over another side. */
    home: (p: Point = START) => flyTo(p, START_KM[tall() ? 'tall' : 'wide']),
    setOverlay: (src: TileSource | null) => globe.current?.setOverlay(src),
    setHighlight: (url: string | null) => globe.current?.setHighlight(url),
  };
}
