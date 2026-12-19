import { rangeGeometry, type RangeInput } from './range';
import './range.css';

interface Props extends RangeInput {
  /** Already formatted end labels, e.g. "67,000 t". */
  lowLabel?: string; centralLabel?: string; highLabel?: string;
  /** Accessible sentence, e.g. "Central 11 ppb, range 6.1 to 14.9 ppb". */
  label: string; compact?: boolean; showLegend?: boolean;
}

/** Preact range bar for the atlas; same look as RangeBar.astro. */
export function RangeBar(p: Props) {
  const g = rangeGeometry(p);
  return (
    <div class={`rangebar${p.compact ? ' compact' : ''}`} role="img" aria-label={p.label}>
      <div class="track">
        <span class="band" style={{ insetInlineStart: `${g.band.left}%`, width: `${g.band.width}%` }} />
        {g.marks.map((m, i) => <span key={i} class={`mark ${m.kind}`} style={{ insetInlineStart: `${m.at}%` }} title={m.label} />)}
        <span class="central" style={{ insetInlineStart: `${g.central}%` }} />
      </div>
      {(p.lowLabel || p.highLabel) && (
        <div class="ends" aria-hidden="true"><span>{p.lowLabel}</span>{p.centralLabel && <span class="c">{p.centralLabel}</span>}<span>{p.highLabel}</span></div>
      )}
      {p.showLegend && g.marks.some((m) => m.label) && (
        <div class="marks-legend" aria-hidden="true">{g.marks.filter((m) => m.label).map((m, i) => <span key={i} class={m.kind}>{m.label}</span>)}</div>
      )}
    </div>
  );
}
