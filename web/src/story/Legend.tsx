import { useRef } from 'preact/hooks';
export interface LegendSpec { title: string; min: string; max: string; ramp: string; caption: string }

/** Ramp legend under the globe, no box: title, ramp, scale on one line, caption below; the last shown spec stays mounted so it can fade out. */
export default function Legend({ spec }: { spec?: LegendSpec }) {
  const last = useRef(spec);
  if (spec) last.current = spec;
  const s = last.current;
  return (
    <div class={`sg-legend${spec ? ' on' : ''}`} aria-live="polite" aria-hidden={spec ? undefined : 'true'}>
      {s && (
        <>
          <div class="sg-legend-row">
            <span class="sg-legend-title">{s.title}</span>
            <span class="sg-legend-bar" style={{ background: s.ramp }} />
            <span class="sg-legend-scale num">{s.min} · {s.max}</span>
          </div>
          <div class="sg-legend-caption">{s.caption}</div>
        </>
      )}
    </div>
  );
}
