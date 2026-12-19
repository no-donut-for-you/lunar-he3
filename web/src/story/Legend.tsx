import { useRef } from 'preact/hooks';
export interface LegendSpec { title: string; min: string; max: string; ramp: string; caption: string }

/** Small ramp legend under the globe; the last shown spec stays mounted so it can fade out. */
export default function Legend({ spec }: { spec?: LegendSpec }) {
  const last = useRef(spec);
  if (spec) last.current = spec;
  const s = last.current;
  return (
    <div class={`sg-legend${spec ? ' on' : ''}`} aria-live="polite" aria-hidden={spec ? undefined : 'true'}>
      {s && (
        <>
          <div class="sg-legend-title">{s.title}</div>
          <div class="sg-legend-bar" style={{ background: s.ramp }} />
          <div class="sg-legend-scale num"><span>{s.min}</span><span>{s.max}</span></div>
          <div class="sg-legend-caption">{s.caption}</div>
        </>
      )}
    </div>
  );
}
