import { ext } from './external';

type Props = Record<string, unknown> | undefined;
const toList = (v: unknown): string[] => (Array.isArray(v) ? v.map(String) : typeof v === 'string' ? v.split(/\s+/).filter(Boolean) : []);

/** The hast properties to set on a markdown link so it opens in a new tab, or null for our own links and downloads. */
export function externalProps(p: Props): Record<string, unknown> | null {
  if (!p || 'download' in p) return null;
  const a = ext(typeof p.href === 'string' ? p.href : '');
  if (!a.target) return null;
  return { target: a.target, rel: [...new Set([...toList(p.rel), ...a.rel!.split(' ')])], ariaDescribedBy: a['aria-describedby'] };
}

interface Ctx { setProperty(node: unknown, key: string, value: unknown): void }

/** Sätteri hast plugin: every external link in markdown and content opens in a new tab (see lib/external). */
export const externalLinks = {
  name: 'external-links',
  element: {
    filter: ['a'],
    visit(node: { properties?: Props }, ctx: Ctx) {
      const set = externalProps(node.properties);
      if (set) for (const [k, v] of Object.entries(set)) ctx.setProperty(node, k, v);
    },
  },
};
