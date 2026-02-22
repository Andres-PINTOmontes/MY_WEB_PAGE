import { dictionaries, type SiteDictionary } from './dictionaries';

export const locales = ['es', 'en'] as const;
export type Locale = (typeof locales)[number];
export const defaultLocale: Locale = 'en';

export const projectTags = ['Data Engineering', 'ML', 'Geospatial', 'Statistics', 'Automation'] as const;
export type ProjectTag = (typeof projectTags)[number];

export function isLocale(value: string): value is Locale {
  return locales.includes(value as Locale);
}

export function getDictionary(locale: Locale): SiteDictionary {
  return dictionaries[locale];
}

export function stripLocalePrefix(pathname: string): string {
  const normalized = pathname.startsWith('/') ? pathname : `/${pathname}`;
  const withoutPrefix = normalized.replace(/^\/(es|en)(?=\/|$)/, '');
  return withoutPrefix === '' ? '/' : withoutPrefix;
}

export function localizedPath(locale: Locale, pathname = '/'): string {
  const base = stripLocalePrefix(pathname);
  if (base === '/') {
    return `/${locale}/`;
  }
  return `/${locale}${base.endsWith('/') ? base : `${base}/`}`;
}

export function swapPathLocale(pathname: string, targetLocale: Locale): string {
  return localizedPath(targetLocale, pathname);
}
