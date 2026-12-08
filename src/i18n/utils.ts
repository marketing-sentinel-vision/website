import { defaultLang, languages, ui, type Lang, type UiKey } from './ui';

export function isLang(value: string | undefined): value is Lang {
  return !!value && value in languages;
}

export function getLangFromUrl(url: URL): Lang {
  const [, first] = url.pathname.split('/');
  return isLang(first) ? first : defaultLang;
}

/** Returns a translator that falls back to English for missing keys. */
export function useTranslations(lang: Lang) {
  return function t(key: UiKey): string {
    const dict: Partial<Record<UiKey, string>> = ui[lang];
    return dict[key] ?? ui.en[key];
  };
}

/** Prefixes an internal path with the locale (no prefix for the default locale). */
export function localizePath(path: string, lang: Lang): string {
  if (/^(https?:|mailto:|tel:|#)/.test(path)) return path;
  const clean = path.startsWith('/') ? path : `/${path}`;
  return lang === defaultLang ? clean : `/${lang}${clean === '/' ? '/' : clean}`;
}
