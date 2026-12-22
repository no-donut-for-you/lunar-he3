import { useEffect, useRef, useState } from 'preact/hooks';
import type { Hover } from './ui/HoverTip';
import type { Point } from './types';

const FINE = '(hover: hover) and (pointer: fine)';
const EVERY_MS = 60;

/** Throttled point under a mouse pointer (never on touch), placed on the map (the parent of the globe's viewport); its values are read when drawn, so they follow the grids as they load. */
export function useHover(pointAt: (x: number, y: number) => Point | null, onFirst: () => void) {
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
    const el = e.currentTarget as HTMLElement, map = el.parentElement ?? el, r = el.getBoundingClientRect();
    const x = e.clientX - r.left, y = e.clientY - r.top;
    cancelAnimationFrame(frame.current);
    frame.current = requestAnimationFrame(() => {
      const p = pointAt(x, y);
      setHover(p ? { x: x + el.offsetLeft, y: y + el.offsetTop, w: map.clientWidth, h: map.clientHeight, p } : null);
    });
  };
  return { hover, onMove, onLeave: () => { cancelAnimationFrame(frame.current); setHover(null); } };
}
