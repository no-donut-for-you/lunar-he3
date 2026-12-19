import { track } from '@/lib/track';
/**
 * Story progress on the client: the chapter in view drives the rail (done, current, next), the reading bar,
 * the phone segments, chip and bottom buttons, and the globe (event "story:chapter"). Reaching the last
 * chapter or the end adds "story" to localStorage helunar.visited, which the header reads.
 */
const $ = <E extends Element = HTMLElement>(s: string) => document.querySelector<E>(s);
const $$ = <E extends Element = HTMLElement>(s: string) => Array.from(document.querySelectorAll<E>(s));
const pad = (n: number) => String(n).padStart(2, '0');

function markVisited() {
  try {
    const raw = JSON.parse(localStorage.getItem('helunar.visited') ?? '[]');
    const ids: string[] = Array.isArray(raw) ? raw.filter((x) => typeof x === 'string') : [];
    if (!ids.includes('story')) localStorage.setItem('helunar.visited', JSON.stringify([...ids, 'story']));
  } catch { /* storage blocked: nothing to remember */ }
  $$('[data-story-done]').forEach((el) => { el.hidden = false; });
}

function seen() {
  try { return (JSON.parse(localStorage.getItem('helunar.visited') ?? '[]') as unknown[]).includes('story'); } catch { return false; }
}

function init(root: HTMLElement) {
  root.classList.add('js');
  if (seen()) markVisited();
  const chapters = $$('[data-chapter]');
  const total = chapters.length - 1;
  const rail = $$('[data-rail-item]');
  const secs = rail.map((el) => Number(el.dataset.secs) || 60);
  const segs = $$('[data-seg]');
  const left = $('[data-min-left]'), fill = $('[data-rail-fill]'), chip = $('[data-story-chip]');
  const nav = $('[data-story-nav]'), prev = $<HTMLAnchorElement>('[data-prev]'), next = $<HTMLAnchorElement>('[data-next]');
  const title = (i: number) => chapters[i]?.dataset.title ?? '';
  let active = -1;

  const set = (i: number) => {
    if (i === active || !chapters[i]) return;
    active = i;
    root.dataset.active = String(i);
    chapters.forEach((el, j) => el.classList.toggle('active', j === i));
    rail.forEach((el, j) => {
      const n = j + 1;
      el.dataset.state = n < i ? 'done' : n === i ? 'current' : 'next';
      el.querySelector('a')?.toggleAttribute('aria-current', n === i);
    });
    segs.forEach((el, j) => { el.dataset.state = j + 1 < i ? 'done' : j + 1 === i ? 'current' : ''; });
    if (fill) fill.style.transform = `scaleX(${Math.max(0, i - 1) / total})`;
    if (left) left.textContent = (left.dataset.tpl ?? '').replace('{n}', String(Math.max(1, Math.round(secs.slice(Math.max(0, i - 1)).reduce((a, b) => a + b, 0) / 60))));
    if (chip) chip.textContent = (chip.dataset.tpl ?? '').replace('{n}', pad(i));
    if (prev) prev.href = i > 1 ? `#chapter-${i - 1}` : '#story';
    if (next) {
      next.href = i < total ? `#chapter-${i + 1}` : '#story-end';
      next.textContent = i < total ? `${pad(i + 1)} · ${title(i + 1)}` : nav?.dataset.end ?? '';
    }
    document.dispatchEvent(new CustomEvent('story:chapter', { detail: i }));
    if (i > 0) track('story_chapter', { chapter: i });
    if (i === total) markVisited();
  };

  const io = new IntersectionObserver((entries) => {
    for (const e of entries) if (e.isIntersecting) set(Number((e.target as HTMLElement).dataset.chapter));
  }, { rootMargin: '-45% 0px -45% 0px' });
  chapters.forEach((el) => io.observe(el));
  set(0);

  // The end hides the phone buttons and also counts as having read the story.
  const end = $('#story-end');
  if (end) new IntersectionObserver(([e]) => {
    root.classList.toggle('at-end', e.isIntersecting);
    if (e.isIntersecting) markVisited();
  }).observe(end);

  // Reading bar: share of the chapters scrolled past, updated once per frame.
  const bar = $('[data-read]'), barFill = bar?.firstElementChild as HTMLElement | null;
  const list = $('.chapters');
  let queued = false;
  const update = () => {
    queued = false;
    if (!list || !barFill || !bar) return;
    const r = list.getBoundingClientRect();
    const p = Math.min(1, Math.max(0, (innerHeight * 0.5 - r.top) / r.height));
    barFill.style.transform = `scaleX(${p})`;
    bar.setAttribute('aria-valuenow', String(Math.round(p * 100)));
  };
  const queue = () => { if (!queued) { queued = true; requestAnimationFrame(update); } };
  addEventListener('scroll', queue, { passive: true });
  queue();
}

const root = document.getElementById('story');
if (root) init(root);
