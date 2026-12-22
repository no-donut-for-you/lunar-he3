import { existsSync, readdirSync, readFileSync, statSync } from 'node:fs';
import { join } from 'node:path';
import { describe, expect, it } from 'vitest';
import { EXT_HINT_ID, FAMILY, ext, extHtml, familyLink, opensNewTab } from './external';
import { externalProps } from './externalLinks';

describe('external links', () => {
  it('opens other sites in a new tab, never our own pages or downloads', () => {
    expect(opensNewTab('https://doi.org/10.1/x')).toBe(true);
    expect(opensNewTab('http://example.org/')).toBe(true);
    expect(opensNewTab('https://helunar.com/en/atlas/')).toBe(false);
    expect(opensNewTab('https://data.helunar.com/lha.zip')).toBe(false);
    expect(opensNewTab('/en/learn/')).toBe(false);
    expect(opensNewTab('#src-S3')).toBe(false);
    expect(opensNewTab('https://example.org/grid.tif')).toBe(false);
    expect(opensNewTab('https://github.com/o/r/blob/main/data/samples.csv')).toBe(true);
    expect(opensNewTab('https://example.org/page', true)).toBe(false);
  });

  it('adds target, rel and the hint, keeping extra rel values', () => {
    expect(ext('https://a.org/', 'nofollow')).toEqual({ target: '_blank', rel: 'noopener noreferrer nofollow', 'aria-describedby': EXT_HINT_ID });
    expect(ext('/en/', 'nofollow')).toEqual({ rel: 'nofollow' });
    expect(extHtml('https://a.org/')).toBe(` target="_blank" rel="noopener noreferrer" aria-describedby="${EXT_HINT_ID}"`);
  });

  it('links our other projects in a new tab, with the referrer and without nofollow', () => {
    expect(FAMILY.map((f) => f.href)).toEqual(['https://beangrader.com/', 'https://meatgrader.com/', 'https://cocoagrader.com/']);
    expect(FAMILY.every((f) => opensNewTab(f.href))).toBe(true);
    expect(familyLink.target).toBe('_blank');
    expect(familyLink.rel).toBe('noopener');
  });

  it('marks external links in markdown', () => {
    expect(externalProps({ href: 'https://a.org/', rel: ['nofollow'] })).toEqual({ target: '_blank', rel: ['nofollow', 'noopener', 'noreferrer'], ariaDescribedBy: EXT_HINT_ID });
    expect(externalProps({ href: '/en/' })).toBeNull();
    expect(externalProps({ href: 'https://a.org/x', download: true })).toBeNull();
  });
});

// Scans the last build (run `npx astro build` first): every external <a> in a page must open in a new tab.
const dist = new URL('../../dist/', import.meta.url).pathname;
const pages = (dir: string): string[] => readdirSync(dir).flatMap((f) => {
  const p = join(dir, f);
  return statSync(p).isDirectory() ? pages(p) : p.endsWith('.html') ? [p] : [];
});

describe.skipIf(!existsSync(dist))('built pages', () => {
  it('have no external link that navigates away from the site', () => {
    const bad: string[] = [];
    for (const file of pages(dist)) {
      for (const [tag] of readFileSync(file, 'utf8').matchAll(/<a\s[^>]*>/g)) {
        const href = /\shref="([^"]*)"/.exec(tag)?.[1];
        if (!opensNewTab(href, /\sdownload(?:[\s=>])/.test(tag))) continue;
        if (!/\starget="_blank"/.test(tag) || !/\srel="[^"]*noopener/.test(tag)) bad.push(`${file.slice(dist.length)}: ${tag}`);
      }
    }
    expect(bad.slice(0, 20)).toEqual([]);
  });
});
