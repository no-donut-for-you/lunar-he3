/**
 * Method page on the client: Plain / Technical (html[data-method-mode], remembered in helunar.method.mode),
 * and reading progress: sections scrolled past get a check, the one in view is current, the meter shows
 * the share read and the minutes left of what is shown.
 */
const KEY = 'helunar.method.mode';
type Mode = 'plain' | 'technical';
const root = document.documentElement;
const $$ = <E extends Element = HTMLElement>(s: string) => Array.from(document.querySelectorAll<E>(s));

function setMode(mode: Mode, remember = true) {
  root.dataset.methodMode = mode;
  $$('[data-mode-btn]').forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.modeBtn === mode)));
  if (remember) try { localStorage.setItem(KEY, mode); } catch { /* storage blocked */ }
  queue();
}

const technicalTarget = (hash: string) => !!document.getElementById(decodeURIComponent(hash.slice(1)))?.closest('[data-technical]');

$$('[data-mode-btn]').forEach((b) => b.addEventListener('click', () => setMode(b.dataset.modeBtn as Mode)));
// A link to a technical section (index, previous / next, sources) opens the technical view first.
document.addEventListener('click', (e) => {
  const a = (e.target as Element).closest?.('a[href^="#"]') as HTMLAnchorElement | null;
  if (a && root.dataset.methodMode === 'plain' && technicalTarget(a.hash)) setMode('technical');
});
addEventListener('hashchange', () => { if (root.dataset.methodMode === 'plain' && technicalTarget(location.hash)) setMode('technical', false); });
$$('[data-to-technical]').forEach((b) => b.addEventListener('click', () => { setMode('technical'); document.getElementById('technical')?.scrollIntoView(); }));

const sections = $$('[data-sec]');
const items = new Map($$('[data-m-item]').map((el) => [el.dataset.mItem ?? '', el]));
const fill = document.querySelector<HTMLElement>('[data-m-fill]');
const left = document.querySelector<HTMLElement>('[data-m-left]');
const shortDone = document.querySelector<HTMLElement>('[data-short-done]');
const done = new Set<string>();
let queued = false;

function update() {
  queued = false;
  const line = innerHeight * 0.35;
  let total = 0, rest = 0;
  for (const s of sections) {
    const id = s.dataset.sec ?? '';
    const item = items.get(id);
    const r = s.getBoundingClientRect();
    if (!r.height) continue;
    const secs = Number(item?.dataset.secs) || 0;
    const read = Math.min(1, Math.max(0, (line - r.top) / r.height));
    total += secs; rest += secs * (1 - read);
    if (r.bottom < line) done.add(id);
    const current = r.top <= line && r.bottom > line;
    if (item) item.dataset.state = current ? 'current' : done.has(id) ? 'done' : '';
    item?.querySelector('a')?.toggleAttribute('aria-current', current);
  }
  if (fill) fill.style.transform = `scaleX(${total ? 1 - rest / total : 0})`;
  if (left) left.textContent = (left.dataset.tpl ?? '').replace('{n}', String(Math.max(rest > 20 ? 1 : 0, Math.round(rest / 60))));
  if (shortDone && done.has('short')) shortDone.dataset.shortDone = 'true';
}
function queue() { if (!queued) { queued = true; requestAnimationFrame(update); } }
addEventListener('scroll', queue, { passive: true });
addEventListener('resize', queue);
setMode((root.dataset.methodMode as Mode) ?? 'plain', false);

export {};
