import { START } from '../opening';
import type { Point } from '../types';
import { between, dragged, minKm, project, sameView, unproject, zoomed, type Cam, type Lens, type XY } from './camera';
import { gestures } from './gestures';
import { LightRenderer, type LightLayer } from './renderer';

export interface LightEvents {
  /** A tap on the Moon; (x, y) in CSS pixels of the globe's viewport. */
  onPick(p: Point, at: XY): void;
  /** The reader asked for more than the whole-globe images can show (zoomed past the limit, or flew closer). */
  onLimit(): void;
  /** Busy (touching, gliding, flying) or not; every camera change bumps `version`. */
  onBusy(on: boolean): void;
  /** After every drawn frame. */
  onPaint(): void;
}

const reduced = () => matchMedia('(prefers-reduced-motion: reduce)').matches;

/**
 * The atlas globe until Cesium is ready: the whole-globe images on a light WebGL2 canvas over the map, with the same
 * camera, lens and light as globe.ts (setView, flyTo, rotate, zoom, pick under a point).
 */
export class LightGlobe {
  readonly canvas: HTMLCanvasElement;
  private r: LightRenderer;
  private off: () => void;
  private fly = 0;
  private touching = false;
  version = 0;

  constructor(container: HTMLElement, lens: Lens, readonly texW: number, private ev: LightEvents) {
    this.canvas = Object.assign(document.createElement('canvas'), { className: 'light-globe' });
    this.canvas.setAttribute('aria-hidden', 'true');
    container.prepend(this.canvas);
    this.r = new LightRenderer(this.canvas, START, lens, () => ev.onPaint());
    this.off = gestures(this.canvas, {
      drag: (dx, dy) => this.set(dragged(this.cam, dx, dy, this.r.lens.f)),
      zoom: (f) => this.zoom(f),
      tap: (x, y) => { const p = unproject(this.cam, this.r.lens, x, y); if (p) ev.onPick(p, { x, y }); },
      busy: (on) => { this.touching = on; ev.onBusy(this.busy); },
    }, reduced);
    this.r.resize(lens);
  }

  get cam(): Cam { return this.r.cam; }
  get km() { return this.r.cam.km; }
  get busy() { return this.touching || !!this.fly; }
  /** The camera is where the still image was taken from. */
  get atStart() { return sameView(this.cam, START); }
  /** Closest height the images allow. */
  get limitKm() { return minKm(this.r.lens.f, this.texW); }

  private set(cam: Cam) { this.r.cam = cam; this.version++; this.r.draw(); }

  resize(lens: Lens) { this.version++; this.r.resize(lens); }
  setBase(url: string) { return this.r.setBase(url); }
  setLayer(l: LightLayer) { return this.r.setLayer(l); }

  zoom(factor: number) {
    const lo = this.limitKm;
    if (factor < 1 && this.cam.km * factor < lo) this.ev.onLimit();
    this.set(zoomed(this.cam, factor, lo));
  }

  rotate(dLonDeg: number, dLatDeg: number) {
    const c = this.cam;
    this.set({ ...c, lat: Math.max(-89.9, Math.min(89.9, c.lat + dLatDeg)), lon: c.lon + dLonDeg });
  }

  setView(c: Cam) { this.stop(); this.set({ ...c, km: Math.max(c.km, this.limitKm) }); }

  /** Flies to a view, at most as close as the images allow (onLimit when the target is closer). */
  flyTo(c: Cam, ms = reduced() ? 0 : 1600) {
    this.stop();
    if (c.km < this.limitKm) this.ev.onLimit();
    const to = { ...c, km: Math.max(c.km, this.limitKm) }, from = this.cam, t0 = performance.now();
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

  /** Where a surface point shows, or null on the hidden side. */
  at(p: Point): XY | null { return project(this.cam, this.r.lens, p); }

  /** The surface point at (x, y) of the viewport. */
  pointAt(x: number, y: number): Point | null { return unproject(this.cam, this.r.lens, x, y); }

  destroy() {
    this.stop();
    this.off();
    this.r.destroy();
    this.canvas.remove();
  }
}
