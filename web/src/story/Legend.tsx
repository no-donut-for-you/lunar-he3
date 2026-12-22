export interface LegendSpec { title: string; min: string; max: string; ramp: string; caption: string }

/** Ramp legend under the globe, no box: title, ramp, scale on one line, caption below. It holds its place from the first paint
 * and fades in with the layer it explains. */
export default function Legend({ spec: s, on }: { spec: LegendSpec; on: boolean }) {
  return (
    <div class={`sg-legend${on ? ' on' : ''}`} aria-hidden={on ? undefined : 'true'}>
      <div class="sg-legend-row">
        <span class="sg-legend-title">{s.title}</span>
        <span class="sg-legend-bar" style={{ background: s.ramp }} />
        <span class="sg-legend-scale num">{s.min} · {s.max}</span>
      </div>
      <div class="sg-legend-caption">{s.caption}</div>
    </div>
  );
}
