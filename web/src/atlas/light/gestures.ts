/** What a gesture on the light globe does (CSS pixels relative to the element). */
export interface GestureTarget {
  drag(dx: number, dy: number): void;
  zoom(factor: number): void;
  tap(x: number, y: number): void;
  /** Busy from the first touch until the globe stops (inertia included); the Cesium hand-over waits for it. */
  busy(on: boolean): void;
}

const TAP_PX = 6, TAP_MS = 500, KEEP_MS = 100, DECAY_MS = 325, STOP = 0.02, WHEEL_IDLE_MS = 250;

/**
 * Drag to turn (with inertia unless the reader prefers reduced motion), pinch or wheel to zoom, tap to pick.
 * Returns the function that removes the listeners.
 */
export function gestures(el: HTMLElement, t: GestureTarget, reduced: () => boolean): () => void {
  const pts = new Map<number, { x: number; y: number }>();
  let down: { x: number; y: number; t: number } | null = null;
  let tap = false;
  let trail: Array<{ x: number; y: number; t: number }> = [];
  let spin = 0, wheelTimer = 0;
  const local = (e: PointerEvent | WheelEvent) => { const r = el.getBoundingClientRect(); return { x: e.clientX - r.left, y: e.clientY - r.top }; };
  const spread = () => { const [a, b] = [...pts.values()]; return Math.hypot(a.x - b.x, a.y - b.y); };
  const stopSpin = () => { if (spin) cancelAnimationFrame(spin); spin = 0; };

  const onDown = (e: PointerEvent) => {
    if (e.pointerType === 'mouse' && e.button !== 0) return;
    el.setPointerCapture(e.pointerId);
    stopSpin();
    const p = local(e);
    pts.set(e.pointerId, p);
    if (pts.size === 1) { down = { ...p, t: performance.now() }; tap = true; trail = [down]; t.busy(true); } else tap = false;
  };
  const onMove = (e: PointerEvent) => {
    const prev = pts.get(e.pointerId);
    if (!prev) return;
    const p = local(e);
    if (pts.size === 2) {
      const before = spread();
      pts.set(e.pointerId, p);
      const after = spread();
      if (before > 0 && after > 0) t.zoom(before / after);
      return;
    }
    pts.set(e.pointerId, p);
    if (down && Math.hypot(p.x - down.x, p.y - down.y) > TAP_PX) tap = false;
    t.drag(p.x - prev.x, p.y - prev.y);
    const now = performance.now();
    trail.push({ ...p, t: now });
    trail = trail.filter((s) => now - s.t <= KEEP_MS);
  };
  const glide = () => {
    const a = trail[0], b = trail[trail.length - 1];
    const dt = b && a ? b.t - a.t : 0;
    if (reduced() || dt <= 0 || performance.now() - b.t > KEEP_MS) { t.busy(false); return; }
    let vx = (b.x - a.x) / dt, vy = (b.y - a.y) / dt, last = performance.now();
    const step = (now: number) => {
      const d = Math.max(0, now - last);
      last = now;
      t.drag(vx * d, vy * d);
      const k = Math.exp(-d / DECAY_MS);
      vx *= k; vy *= k;
      if (Math.hypot(vx, vy) < STOP) { spin = 0; t.busy(false); return; }
      spin = requestAnimationFrame(step);
    };
    spin = requestAnimationFrame(step);
  };
  const onUp = (e: PointerEvent) => {
    if (!pts.delete(e.pointerId)) return;
    if (pts.size === 1) { const [p] = pts.values(); trail = [{ ...p, t: performance.now() }]; return; }
    if (pts.size) return;
    if (tap && e.type === 'pointerup' && down && performance.now() - down.t < TAP_MS) { const p = local(e); t.tap(p.x, p.y); t.busy(false); }
    else glide();
    down = null;
  };
  const onWheel = (e: WheelEvent) => {
    e.preventDefault();
    stopSpin();
    const dy = e.deltaMode === 1 ? e.deltaY * 33 : e.deltaMode === 2 ? e.deltaY * 400 : e.deltaY;
    t.busy(true);
    t.zoom(Math.exp(Math.max(-200, Math.min(200, dy)) * 0.002));
    clearTimeout(wheelTimer);
    wheelTimer = window.setTimeout(() => t.busy(false), WHEEL_IDLE_MS);
  };
  el.addEventListener('pointerdown', onDown);
  el.addEventListener('pointermove', onMove);
  el.addEventListener('pointerup', onUp);
  el.addEventListener('pointercancel', onUp);
  el.addEventListener('wheel', onWheel, { passive: false });
  return () => {
    stopSpin(); clearTimeout(wheelTimer);
    el.removeEventListener('pointerdown', onDown);
    el.removeEventListener('pointermove', onMove);
    el.removeEventListener('pointerup', onUp);
    el.removeEventListener('pointercancel', onUp);
    el.removeEventListener('wheel', onWheel);
  };
}
