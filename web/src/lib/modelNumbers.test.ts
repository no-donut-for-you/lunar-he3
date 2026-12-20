import { readdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import { describe, expect, it } from 'vitest';
import { fillModel, modelVars, unresolved } from './modelNumbers';

const CONTENT = join(__dirname, '../../../content');
const LOCALES = join(__dirname, '../i18n/locales');
const manifest = JSON.parse(readFileSync(join(__dirname, '../../public/grids/manifest.json'), 'utf8'));
const CODE: Record<string, string> = { en: 'en', de: 'de', es: 'es', fr: 'fr', ja: 'ja', ko: 'ko', 'pt-br': 'pt-BR', 'zh-hans': 'zh-Hans' };

describe('model numbers in the copy', () => {
  it('resolves every {{token}} in every content file and locale string', () => {
    for (const dir of readdirSync(CONTENT)) {
      for (const f of readdirSync(join(CONTENT, dir))) {
        const text = fillModel(readFileSync(join(CONTENT, dir, f), 'utf8'), CODE[dir] ?? 'en');
        expect(unresolved(text), `${dir}/${f}`).toEqual([]);
      }
    }
    for (const f of readdirSync(LOCALES)) {
      const text = fillModel(readFileSync(join(LOCALES, f), 'utf8'), f.replace('.json', ''));
      expect(unresolved(text), f).toEqual([]);
    }
  });
  it('reads the numbers from the manifest, the same in every language', () => {
    const inv = manifest.layers.he3.inventory;
    expect(modelVars('en').model).toBe(manifest.model);
    expect(modelVars('en')['t.central']).toBe(new Intl.NumberFormat('en').format(Math.round(inv.tonnesTop3m.central / 1000) * 1000));
    expect(modelVars('de')['floor']).toBe('0,85');
    for (const code of Object.values(CODE)) expect(modelVars(code)['cov.cal']).toBe(manifest.layers.he3.validationLoo[`${manifest.model} / 11 tests`].coverageCalibrationLoo.split('/')[0]);
  });
  it('keeps old model values out of the copy', () => {
    const OLD = [/423[.,  ]?000/, /423[.,  ]?327/, /1[.,  ]?323[.,  ]?902/, /66[.,  ]?632/, /LHA-1\.1(?![.\d])/];
    for (const dir of readdirSync(CONTENT)) {
      for (const f of readdirSync(join(CONTENT, dir))) {
        const text = readFileSync(join(CONTENT, dir, f), 'utf8');
        for (const re of OLD) expect(re.test(text), `${dir}/${f} ${re}`).toBe(false);
      }
    }
  });

  it("counts Chang'e-5 one way and never claims open code", () => {
    // The copy says "Chang'e-6 outside" in words: fail if the data stop saying so.
    for (const k of [`${manifest.model} / 11 tests`, `${manifest.previousModel.id} / 11 tests`]) {
      expect(manifest.layers.he3.validationLoo[k].rows.find((r: { site: string }) => r.site === "Chang'e-6").inside, k).toBe(false);
    }
    // Chang'e-5 is not scored anywhere: the old independent-coverage tokens and the false open-code line stay out.
    const BANNED = [/\{\{\s*cov(12)?\.ind/, /open pipeline/i];
    for (const dir of readdirSync(CONTENT)) {
      for (const f of readdirSync(join(CONTENT, dir))) {
        const text = readFileSync(join(CONTENT, dir, f), 'utf8');
        for (const re of BANNED) expect(re.test(text), `${dir}/${f} ${re}`).toBe(false);
      }
    }
    for (const f of readdirSync(LOCALES)) expect(/\{\{\s*cov(12)?\.ind/.test(readFileSync(join(LOCALES, f), 'utf8')), f).toBe(false);
  });

  it('writes Japanese totals in 万', () => {
    expect(modelVars('ja')['t.central']).toMatch(/^[\d.]+万$/);
    expect(modelVars('en')['t.central']).toMatch(/^\d{3},\d{3}$/);
  });

  it('keeps the decimal point inside code blocks', () => {
    expect(fillModel('<pre class="x"><code>{{floor}}</code></pre> {{floor}}', 'de')).toBe('<pre class="x"><code>0.85</code></pre> 0,85');
  });
});
