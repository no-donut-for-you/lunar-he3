export const LOCALES = [
  { code: 'en', short: 'EN', path: 'en', label: 'English', htmlLang: 'en', dir: 'ltr' },
  { code: 'zh-Hans', short: '中文', path: 'zh-hans', label: '简体中文', htmlLang: 'zh-Hans', dir: 'ltr' },
  { code: 'ja', short: '日本語', path: 'ja', label: '日本語', htmlLang: 'ja', dir: 'ltr' },
  { code: 'ko', short: '한국어', path: 'ko', label: '한국어', htmlLang: 'ko', dir: 'ltr' },
  { code: 'pt-BR', short: 'PT', path: 'pt-br', label: 'Português (Brasil)', htmlLang: 'pt-BR', dir: 'ltr' },
  { code: 'es', short: 'ES', path: 'es', label: 'Español', htmlLang: 'es', dir: 'ltr' },
  { code: 'de', short: 'DE', path: 'de', label: 'Deutsch', htmlLang: 'de', dir: 'ltr' },
  { code: 'fr', short: 'FR', path: 'fr', label: 'Français', htmlLang: 'fr', dir: 'ltr' },
] as const;

export type Locale = (typeof LOCALES)[number];
export type LocalePath = Locale['path'];
export const DEFAULT_LOCALE: Locale = LOCALES[0];

export function localeByPath(path: string): Locale {
  return LOCALES.find((l) => l.path === path) ?? DEFAULT_LOCALE;
}

export function localeStaticPaths() {
  return LOCALES.map((l) => ({ params: { locale: l.path } }));
}
