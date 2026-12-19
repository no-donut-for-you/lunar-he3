import { useEffect, useRef, useState } from 'preact/hooks';
import type { Hover } from './ui/HoverTip';
import type { Point } from './types';

const FINE = '(hover: hover) and (pointer: fine)';
const EVERY_MS = 60;

/** Throttled readout under a mouse pointer (never on touch). `read` turns a surface point into values. */
export function useHover(pointAt: (x: number, y: number) => Point | null, read: (p: Point) => Record<string, number | null>, onFirst: () => void) {
  const [hover, setHover] = useState<Hover | null>(null);
  const last = useRef(0);
  const first = useRef(false);
  const frame = useRef(0);
  const fine = useRef(false);
  useEffect(() => { fine.current = matchMedia(FINE).matches; return () => cancelAnimationFrame(frame.current); }, []);

  const onMove = (e: PointerEvent) => {
    if (!fine.current || e.pointerType !== 'mouse' || e.buttons) { if (hover) setHover(null); return; }
    const now = performance.now();
    if (now - last.current < EVERY_MS) return;
    last.current = now;
    if (!first.current) { first.current = true; onFirst(); }
    const r = (e.currentTarget as HTMLElement).getBoundingClientRect();
    const { clientX, clientY } = e;
    cancelAnimationFrame(frame.current);
    frame.current = requestAnimationFrame(() => {
      const p = pointAt(clientX, clientY);
      setHover(p ? { x: clientX - r.left, y: clientY - r.top, w: r.width, h: r.height, p, v: read(p) } : null);
    });
  };
  return { hover, onMove, onLeave: () => { cancelAnimationFrame(frame.current); setHover(null); } };
}
