import { useLayoutEffect, useRef } from 'preact/hooks';
import { circleAround, fitting, nameBox, pickBox, TIER_PX, type Box, type PlaceName } from '../names';
import type { GlobeView } from '../useGlobe';
import type { Point } from '../types';

interface Props {
  names: PlaceName[]; pick: Point | null; pickName: string | null; radiusKm: number;
  /** Calls back now and after every drawn frame of the globe. */
  onView: (draw: (v: GlobeView) => void) => () => void;
  /** Changes when the controls over the map do, so the names step aside again. */
  layout: string;
  /** Filled with the name under a point of the globe's viewport. */
  hit: { current: ((x: number, y: number) => PlaceName | null) | null };
}

/** Up to this radius on the screen a picked place is marked by the ring alone, not by its real circle. */
const RING_ONLY_PX = 72;
const REACH = 8;

/** Names, the ring of the picked place and its circle, drawn over whichever globe is on screen. Decorative: search and the list give the same places. */
export function Names({ names, pick, pickName, radiusKm, onView, layout, hit }: Props) {
  const root = useRef<HTMLDivElement>(null);
  useLayoutEffect(() => {
    const el = root.current!;
    const nodes = [...el.querySelectorAll<HTMLElement>('.nm')];
    const mark = el.querySelector<HTMLElement>('.nm-pick')!, path = el.querySelector('path')!;
    const globe = el.parentElement!.querySelector<HTMLElement>('.globe')!;
    const circle = pick ? circleAround(pick, radiusKm) : [];
    let widths: number[] = [], pickW = 0, busy: Box[] = [], last: GlobeView | null = null, shown: Array<{ n: PlaceName; b: Box }> = [];
    const measure = () => {
      widths = nodes.map((n) => n.offsetWidth);
      pickW = mark.offsetWidth;
      // the controls and the legend lie over the map: no name goes under them
      const r = globe.getBoundingClientRect();
      busy = [...document.querySelectorAll('.side :is(.pill, .layer, .map-legend), .atlas:is(.more, .close) .side')].map((e) => e.getBoundingClientRect()).filter((b) => b.width)
        .map((b) => ({ x0: b.left - r.left, y0: b.top - r.top, x1: b.right - r.left, y1: b.bottom - r.top }));
    };
    const draw = (v: GlobeView) => {
      last = v;
      const ox = globe.offsetLeft, oy = globe.offsetTop, map = { x0: -ox, y0: -oy, x1: el.clientWidth - ox, y1: el.clientHeight - oy };
      const at = pick && v.at(pick);
      const line = at ? circle.map((p) => v.at(p)) : [];
      const wide = line.length && line.every(Boolean) && Math.hypot(line[0]!.x - at!.x, line[0]!.y - at!.y) > RING_ONLY_PX;
      path.setAttribute('d', wide ? `M${line.map((p) => `${(p!.x + ox).toFixed(1)} ${(p!.y + oy).toFixed(1)}`).join('L')}Z` : '');
      mark.hidden = !at;
      const own = at && pickBox(at, pickName ? pickW : 0, map);
      if (at) {
        mark.classList.toggle('in-circle', !!wide);
        mark.classList.toggle('before', own!.before);
        mark.style.transform = `translate(${at.x + ox}px, ${at.y + oy}px)`;
      }
      const boxes = names.map((n, i) => {
        const p = v.radius < TIER_PX[n.tier] ? null : v.at(n);
        return p && nameBox(p, widths[i]);
      });
      shown = [];
      fitting(boxes, map, own ? [own.box, ...busy] : busy).forEach((ok, i) => {
        const s = nodes[i].style;
        s.visibility = ok ? 'visible' : 'hidden';
        if (!ok) return;
        const b = boxes[i]!;
        shown.push({ n: names[i], b });
        s.transform = `translate(${(b.x0 + 4 + ox).toFixed(1)}px, ${(b.y0 + 11 + oy).toFixed(1)}px)`;
      });
    };
    hit.current = (x, y) => shown.find(({ b }) => x >= b.x0 - REACH && x <= b.x1 + REACH && y >= b.y0 - REACH && y <= b.y1 + REACH)?.n ?? null;
    measure();
    const off = onView(draw);
    let alive = true;
    const again = () => { if (alive) { measure(); if (last) draw(last); } };
    void document.fonts?.ready.then(again);
    const size = new ResizeObserver(again);
    size.observe(el);
    return () => { alive = false; size.disconnect(); off(); };
  }, [names, pick, pickName, radiusKm, layout]);
  return (
    <div ref={root} class="names" aria-hidden="true">
      <svg class="nm-circle"><path /></svg>
      {names.map((n) => <span key={n.id} class="nm">{n.text}</span>)}
      <span class="nm-pick" hidden>{pickName}</span>
    </div>
  );
}
