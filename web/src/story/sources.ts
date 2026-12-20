const ITEM = /<li>\s*<strong>([A-Za-z]+\d+[a-z]?)<\/strong>([\s\S]*?)<\/li>/g;

/** Source ids in a rendered "Sources" list (items that start with a bold id such as **S3**). */
export function sourceIds(html: string): Set<string> {
  return new Set([...html.matchAll(ITEM)].map((m) => m[1]));
}

/**
 * The story's "# Sources" list, one entry (inner HTML, without the id) per source id, so each chapter lists its own.
 * When the method page lists the same source under the same id, the entry links there.
 */
export function sourceEntries(html: string, method?: { ids: Set<string>; href: string; label: string }) {
  const at = html.search(/<h1[^>]*>/);
  const out = new Map<string, string>();
  if (at < 0) return out;
  for (const [, id, rest] of html.slice(at).matchAll(ITEM)) {
    if (out.has(id)) continue;
    const link = method?.ids.has(id) ? ` <a class="in-method" href="${method.href}#src-${id}">${method.label}</a>` : '';
    out.set(id, `${rest.trim()}${link}`);
  }
  return out;
}
