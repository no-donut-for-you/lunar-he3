import type { Point } from '../types';
import { between, dragged, liftedCenter, minKm, tanHalf, zoomed, type Cam } from './camera';
import { gestures } from './gestures';
import { LightRenderer, type LightLayer } from './renderer';

export interface LightEvents {
  onPick(p: Point): void;
  /** The reader asked for more than the whole-globe images can show (zoomed past the limit, or flew closer). */
  onLimit(): void;
  /** Busy (touching, gliding, flying) or not; every camera change bumps `version`. */
  onBusy(on: boolean): void;
}

const reduced = () => matchMedia('(prefers-reduced-motion: reduce)').matches;

/**
 * The atlas globe until Cesium is ready: the whole-globe images on a light WebGL2 canvas over the map, with the same
 * camera conventions as globe.ts (setView, flyTo with the phone lift, rotate, zoom, pick under a point).
 */
export class LightGlobe {
  readonly canvas: HTMLCanvasElement;
  private r: LightRenderer;
  private off: () => void;
  private ro: ResizeObserver;
  private fly = 0;
  private touching = false;
  version = 0;
  texW: number;

  constructor(container: HTMLElement, cam: Cam, texW: number, private ev: LightEvents) {
    this.texW = texW;
    this.canvas = Object.assign(document.createElement('canvas'), { className: 'light-globe' });
    this.canvas.setAttribute('aria-hidden', 'true');
    container.prepend(this.canvas);
    this.r = new LightRenderer(this.canvas, cam);
    this.ro = new ResizeObserver(() => this.r.resize());
    this.ro.observe(this.canvas);
    this.off = gestures(this.canvas, {
      drag: (dx, dy) => this.set(dragged(this.r.cam, dx, dy, this.w, this.h)),
      zoom: (f) => this.zoom(f),
      tap: (x, y) => { const p = this.r.pointAt(x, y); if (p) ev.onPick(p); },
      busy: (on) => { this.touching = on; ev.onBusy(this.busy); },
    }, reduced);
    this.r.resize();
  }

  private get w() { return this.canvas.clientWidth || 1; }
  private get h() { return this.canvas.clientHeight || 1; }
  get cam(): Cam { return this.r.cam; }
  get busy() { return this.touching || !!this.fly; }
  /** Closest height the images allow on this viewport. */
  get limitKm() { return minKm(this.w, this.h, this.texW); }

  private set(cam: Cam) { this.r.cam = cam; this.version++; this.r.draw(); }

  setBase(url: string) { return this.r.setBase(url); }
  setLayer(l: LightLayer) { return this.r.setLayer(l); }
  setPick(p: Point | null, radiusKm: number) { this.r.setPick(p, radiusKm); }

  zoom(factor: number) {
    const lo = this.limitKm;
    if (factor < 1 && this.r.cam.km * factor < lo) this.ev.onLimit();
    this.set(zoomed(this.r.cam, factor, lo));
  }

  rotate(dLonDeg: number, dLatDeg: number) {
    const c = this.r.cam;
    this.set({ ...c, lat: Math.max(-89.9, Math.min(89.9, c.lat + dLatDeg)), lon: c.lon + dLonDeg });
  }

  /** Nadir point and height of the view that shows p `liftPx` above the centre, as Globe.above in globe.ts. */
  above(p: Point, km: number, liftPx = 0): Cam {
    return { ...liftedCenter(p, km, liftPx, this.h, 2 * Math.atan(tanHalf(this.w, this.h).y)), km };
  }

  setView(p: Point, km: number, liftPx = 0) { this.stop(); this.set(this.above(p, km, liftPx)); }

  /** Flies to p, at most as close as the images allow (onLimit when the target is closer). */
  flyTo(p: Point, km: number, liftPx = 0, ms = reduced() ? 0 : 1600) {
    this.stop();
    if (km < this.limitKm) this.ev.onLimit();
    const to = this.above(p, Math.max(km, this.limitKm), liftPx), from = this.r.cam, t0 = performance.now();
    if (!ms) { this.set(to); return; }
    const step = (now: number) => {
      const t = Math.min(1, (now - t0) / ms);
      this.set(between(from, to, t));
      if (t < 1) this.fly = requestAnimationFrame(step); else { this.fly = 0; this.ev.onBusy(this.busy); }
    };
    this.fly = requestAnimationFrame(step);
    this.ev.onBusy(true);
  }

  private stop() { if (this.fly) { cancelAnimationFrame(this.fly); this.fly = 0; this.ev.onBusy(this.busy); } }

  pointAt(clientX: number, clientY: number): Point | null {
    const b = this.canvas.getBoundingClientRect();
    return this.r.pointAt(clientX - b.left, clientY - b.top);
  }

  centerPoint(): Point | null { return this.r.pointAt(this.w / 2, this.h / 2); }

  destroy() {
    this.stop();
    this.off();
    this.ro.disconnect();
    this.r.destroy();
    this.canvas.remove();
  }
}
