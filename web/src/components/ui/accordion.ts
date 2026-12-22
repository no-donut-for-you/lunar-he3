/** Client side of every "one tap away" panel: a [data-acc] button with aria-expanded and the panel it controls (Accordion.astro,
 * the table under the Learn chart). Panels use hidden="until-found", so find-in-page opens them. */
const all = () => [...document.querySelectorAll<HTMLButtonElement>('[data-acc]')];
const panel = (b: HTMLButtonElement) => document.getElementById(b.getAttribute('aria-controls') ?? '');
const isOpen = (b: HTMLButtonElement) => b.getAttribute('aria-expanded') === 'true';

function toggle(b: HTMLButtonElement, open = !isOpen(b)) {
  if (open && b.dataset.acc) for (const o of all()) if (o !== b && o.dataset.acc === b.dataset.acc && isOpen(o)) toggle(o, false);
  b.setAttribute('aria-expanded', String(open));
  const p = panel(b);
  if (open) p?.removeAttribute('hidden'); else p?.setAttribute('hidden', 'until-found');
}

/** A link to a panel, or to something inside it, opens it. */
function fromHash() {
  const el = location.hash.length > 1 ? document.getElementById(decodeURIComponent(location.hash.slice(1))) : null;
  const b = el && all().find((x) => panel(x)?.contains(el));
  if (b && !isOpen(b)) toggle(b, true);
}

for (const b of all()) {
  if (b.dataset.accReady) continue;
  b.dataset.accReady = '1';
  b.addEventListener('click', () => toggle(b));
  panel(b)?.addEventListener('beforematch', () => toggle(b, true));
}
fromHash();
addEventListener('hashchange', fromHash);
