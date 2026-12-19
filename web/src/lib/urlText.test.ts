import { describe, expect, it } from 'vitest';
import { bareUrlText } from './urlText';

describe('bareUrlText', () => {
  it('drops the scheme and trailing slash from links whose text is their address', () => {
    expect(bareUrlText('<a href="https://doi.org/10.1/x">https://doi.org/10.1/x</a>')).toBe('<a href="https://doi.org/10.1/x">doi.org/10.1/x</a>');
    expect(bareUrlText('<a href="https://a.org/p/" rel="x">https://a.org/p/</a>')).toBe('<a href="https://a.org/p/" rel="x">a.org/p</a>');
  });
  it('leaves named links alone', () => {
    const html = '<a href="https://a.org/">A paper</a>';
    expect(bareUrlText(html)).toBe(html);
  });
});
