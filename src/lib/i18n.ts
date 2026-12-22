import type { Locale, LocaleInfo } from '@/types/content';

export const locales: LocaleInfo[] = [
  { code: 'en', label: 'English', nativeLabel: 'English', htmlLang: 'en', dir: 'ltr' },
  { code: 'kn', label: 'Kannada', nativeLabel: 'ಕನ್ನಡ', htmlLang: 'kn', dir: 'ltr' },
  { code: 'hi', label: 'Hindi', nativeLabel: 'हिन्दी', htmlLang: 'hi', dir: 'ltr' },
  { code: 'mr', label: 'Marathi', nativeLabel: 'मराठी', htmlLang: 'mr', dir: 'ltr' }
];

export const defaultLocale: Locale = 'en';

export function isLocale(value: string): value is Locale {
  return locales.some((l) => l.code === value);
}

export function getLocaleInfo(locale: Locale): LocaleInfo {
  return locales.find((l) => l.code === locale) ?? locales[0];
}

export function localePath(locale: Locale, path: '' | '/' | '/catalogue' | '/#explore' | '/#visit'): string {
  const clean = path === '' ? '/' : path;
  // Hash links on home
  if (clean.startsWith('/#')) {
    const hash = clean.slice(1); // '#explore'
    return locale === defaultLocale ? `/${hash}` : `/${locale}/${hash}`;
  }
  if (clean === '/') {
    return locale === defaultLocale ? '/' : `/${locale}/`;
  }
  // /catalogue
  return locale === defaultLocale ? clean : `/${locale}${clean}`;
}

export function switchLocalePath(currentPathname: string, target: Locale): string {
  const path = currentPathname.replace(/\/+$/, '') || '/';
  const segments = path.split('/').filter(Boolean);
  const first = segments[0];
  const restSegments = first && isLocale(first) ? segments.slice(1) : segments;
  const restPath = restSegments.length ? `/${restSegments.join('/')}` : '/';
  if (target === defaultLocale) return restPath;
  return restPath === '/' ? `/${target}/` : `/${target}${restPath}`;
}

export function getLocaleFromPath(pathname: string): Locale {
  const seg = pathname.split('/').filter(Boolean)[0];
  if (seg && isLocale(seg)) return seg;
  return defaultLocale;
}

export function t(locale: Locale, en: string, kn: string, hi: string, mr: string): string {
  const map: Record<Locale, string> = { en, kn, hi, mr };
  return map[locale] || en;
}
