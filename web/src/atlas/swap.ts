/**
 * Hand-over from the light globe to Cesium. Cesium is put on the light globe's camera and drawn hidden under it; only
 * when its tiles for that exact view are on screen, and the reader is not touching, gliding or flying, does the light
 * globe go away. If the camera moved while Cesium was loading tiles, it syncs again.
 */
export interface HandoverDeps {
  /** Puts Cesium on the light camera; resolves once its tiles for that view are drawn. */
  sync(): Promise<void>;
  /** Bumps on every light camera change. */
  version(): number;
  busy(): boolean;
  /** Shows Cesium and removes the light globe. */
  commit(): void;
}

export type HandoverState = 'waiting' | 'syncing' | 'done';

export class Handover {
  state: HandoverState = 'waiting';
  constructor(private d: HandoverDeps) {}

  /** Call when Cesium is ready and whenever the light globe stops being busy. */
  async poke(): Promise<void> {
    if (this.state !== 'waiting' || this.d.busy()) return;
    this.state = 'syncing';
    const v = this.d.version();
    await this.d.sync();
    if (this.state !== 'syncing') return;
    if (this.d.busy() || this.d.version() !== v) { this.state = 'waiting'; return this.poke(); }
    this.state = 'done';
    this.d.commit();
  }

  cancel() { this.state = 'done'; }
}

/** How long the reader must leave the light globe alone before Cesium (a long main-thread task on phones) starts. */
export const IDLE_START_MS = 1200;

/**
 * Resolves when Cesium should start: at once when `forced()` turns true (zoom past the light globe, deep link,
 * site screening), else once its code is `downloaded`, the light globe has been idle IDLE_START_MS and the main
 * thread is idle (starting Cesium is one long task on a phone: never in the middle of a drag).
 */
export function cesiumWhen(busy: () => boolean, forced: () => boolean, signal: AbortSignal, downloaded: Promise<void> = Promise.resolve()): Promise<void> {
  let ready = false;
  void downloaded.then(() => { ready = true; });
  return new Promise((resolve) => {
    let quietSince = performance.now(), timer = 0;
    const done = () => { clearInterval(timer); if (!signal.aborted) resolve(); };
    const idle = (cb: () => void) => ('requestIdleCallback' in window ? requestIdleCallback(cb, { timeout: 1500 }) : setTimeout(cb, 0));
    timer = window.setInterval(() => {
      if (signal.aborted) { clearInterval(timer); return; }
      if (forced()) { done(); return; }
      if (busy() || !ready) { quietSince = performance.now(); return; }
      if (performance.now() - quietSince >= IDLE_START_MS) { clearInterval(timer); idle(() => (busy() && !forced() ? cesiumWhen(busy, forced, signal).then(resolve) : done())); }
    }, 100);
  });
}
