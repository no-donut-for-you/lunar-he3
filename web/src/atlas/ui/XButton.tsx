/** The close button of every panel. */
export function XButton({ label, onClick, class: cls = '' }: { label: string; onClick: () => void; class?: string }) {
  return (
    <button type="button" class={`x-btn ${cls}`} onClick={onClick} aria-label={label}>
      <svg width="13" height="13" viewBox="0 0 13 13" aria-hidden="true"><path d="M.75.75l11.5 11.5M12.25.75.75 12.25" stroke="currentColor" stroke-width="1.5" /></svg>
    </button>
  );
}
