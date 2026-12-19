/** Moves to the same page in another locale and keeps query and hash (atlas view state). */
export function switchLocale(path: string) {
  const { pathname, search, hash } = window.location;
  const rest = pathname.replace(/^\/[^/]+/, '');
  try { localStorage.setItem('helunar.locale', path); } catch { /* storage blocked */ }
  window.location.href = `/${path}${rest || '/'}${search}${hash}`;
}
