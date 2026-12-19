export interface RailItem { n: number; title: string; short: string; secs: number }
interface Props { items: RailItem[]; title: string; leftTpl: string; label: string }

const pad = (n: number) => String(n).padStart(2, '0');

/**
 * Vertical chapter track: title and key figure per chapter. Rendered on the server only;
 * progress.ts sets data-state (done, current, next), the meter and "N min left" while reading.
 */
export default function Rail({ items, title, leftTpl, label }: Props) {
  const total = Math.max(1, Math.round(items.reduce((s, i) => s + i.secs, 0) / 60));
  return (
    <nav class="rail" aria-label={label}>
      <p class="label-mono rail-title">{title}</p>
      <div class="rail-meter">
        <span class="rail-track"><span class="rail-fill" data-rail-fill /></span>
        <span class="rail-left num" data-min-left data-tpl={leftTpl}>{leftTpl.replace('{n}', String(total))}</span>
      </div>
      <ol>
        {items.map((i) => (
          <li key={i.n} data-rail-item data-secs={Math.round(i.secs)} data-state="next">
            <a href={`#chapter-${i.n}`}>
              <span class="rail-dot num" aria-hidden="true">{pad(i.n)}</span>
              <span class="rail-t">{i.title}</span>
              <span class="rail-f">{i.short}</span>
            </a>
          </li>
        ))}
      </ol>
    </nav>
  );
}
