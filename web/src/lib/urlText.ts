/**
 * Bare URL links (Markdown autolinks) show the address without the scheme, so a citation reads
 * "doi.org/10.1016/..." instead of "https://doi.org/10.1016/...". The href is unchanged.
 * Lighthouse "link-text" fails anchors whose visible text is a full http(s) URL.
 */
export function bareUrlText(html: string): string {
  return html.replace(/<a href="(https?:\/\/([^"]+))"([^>]*)>\1<\/a>/g, (_, href: string, rest: string, attrs: string) =>
    `<a href="${href}"${attrs}>${rest.replace(/\/$/, '')}</a>`);
}
