const ITEM = /<li>\s*<strong>([A-Za-z]+\d+[a-z]?)<\/strong>([\s\S]*?)<\/li>/g;

/** Source ids in a rendered "Sources" list (items that start with a bold id such as **S3**). */
export function sourceIds(html: string): Set<string> {
  return new Set([...html.matchAll(ITEM)].map((m) => m[1]));
}

/**
 * The story's "# Sources" list as HTML with an anchor per source id (story-src-S3), plus the ids found.
 * Each id is listed once; when the method page lists the same source under the same id, the entry links there.
 */
export function storySources(html: string, method?: { ids: Set<string>; href: string; label: string }) {
  const at = html.search(/<h1[^>]*>/);
  if (at < 0) return { html: '', ids: new Set<string>() };
  const ids = new Set<string>();
  const list = html.slice(at).replace(/<h1[^>]*>[\s\S]*?<\/h1>/, '').replace(ITEM, (_, id: string, rest: string) => {
    if (ids.has(id)) return '';
    ids.add(id);
    const link = method?.ids.has(id) ? ` <a class="in-method" href="${method.href}#src-${id}">${method.label}</a>` : '';
    return `<li id="story-src-${id}"><strong>${id}</strong>${rest}${link}</li>`;
  });
  return { html: list, ids };
}
