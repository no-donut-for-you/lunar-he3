import { useEffect, useRef, useState } from 'preact/hooks';

const SWIPE_PX = 60;

/**
 * A sheet that comes up from below on small screens: scrolling or swiping up opens it to its full height, swiping down
 * steps back (`onDown` when it is already low). On large screens it is a column and none of this shows. `key`: what it is
 * about; a new one starts low and at the top.
 */
export function useSheet(key: string, onDown?: () => void) {
  const ref = useRef<HTMLElement>(null);
  const y0 = useRef<number | null>(null);
  const [tall, setTall] = useState(false);
  useEffect(() => { setTall(false); ref.current?.scrollTo(0, 0); }, [key]);
  return {
    tall,
    props: {
      ref,
      onScroll: () => { if (!tall && (ref.current?.scrollTop ?? 0) > 2) setTall(true); },
      onTouchStart: (e: TouchEvent) => { y0.current = (ref.current?.scrollTop ?? 0) <= 0 ? e.touches[0].clientY : null; },
      onTouchEnd: (e: TouchEvent) => {
        const dy = y0.current == null ? 0 : e.changedTouches[0].clientY - y0.current;
        y0.current = null;
        if (dy < -SWIPE_PX) setTall(true);
        else if (dy > SWIPE_PX) { if (tall) setTall(false); else onDown?.(); }
      },
    },
  };
}
