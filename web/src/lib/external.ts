/** Links that leave helunar.com open in a new tab; downloads and our own pages stay as they are. */
export const SITE_HOST = 'helunar.com';
/** Id of the visually hidden "opens in a new tab" text in the base layout, named by every external link. */
export const EXT_HINT_ID = 'ext-hint';
const DOWNLOAD = /\.(csv|json|ics|tiff?|zip|gz)(?:[?#]|$)/i;
/** A file shown on a GitHub page (blob/tree) is a web page, not a download. */
const VIEWER = /^https?:\/\/github\.com\/[^/]+\/[^/]+\/(?:blob|tree)\//i;

export function isExternal(href: string | null | undefined): boolean {
  const m = href ? /^https?:\/\/([^/?#]+)/i.exec(href) : null;
  if (!m) return false;
  const host = m[1].toLowerCase().replace(/:\d+$/, '');
  return host !== SITE_HOST && !host.endsWith(`.${SITE_HOST}`);
}

export const isDownload = (href: string | null | undefined) => !!href && DOWNLOAD.test(href) && !VIEWER.test(href);

/** Whether a link must open in a new tab: it leaves the site and is not a file download. */
export const opensNewTab = (href: string | null | undefined, download = false) => !download && isExternal(href) && !isDownload(href);

export interface ExtAttrs { target?: '_blank'; rel?: string; 'aria-describedby'?: string }

/** Attributes for an anchor: new tab + noopener for external links, plus any extra rel (e.g. nofollow). */
export function ext(href: string | null | undefined, extraRel?: string): ExtAttrs {
  if (!opensNewTab(href)) return extraRel ? { rel: extraRel } : {};
  return { target: '_blank', rel: ['noopener', 'noreferrer', extraRel].filter(Boolean).join(' '), 'aria-describedby': EXT_HINT_ID };
}

/** The other projects by the same maker, linked from the footer. They keep the referrer and are never nofollow. */
export const FAMILY = [
  { name: 'BeanGrader', href: 'https://beangrader.com/' },
  { name: 'MeatGrader', href: 'https://meatgrader.com/' },
  { name: 'CocoaGrader', href: 'https://cocoagrader.com/' },
] as const;
export const familyLink = { target: '_blank', rel: 'noopener', 'aria-describedby': EXT_HINT_ID } as const;

/** The same attributes as an HTML attribute string, for code that builds anchors as text. */
export function extHtml(href: string, extraRel?: string): string {
  return Object.entries(ext(href, extraRel)).map(([k, v]) => ` ${k}="${v}"`).join('');
}
