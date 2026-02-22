import type { Locale } from '../i18n';
import { localizedPath, stripLocalePrefix } from '../i18n';

const FALLBACK_SITE = 'https://andres-camilo-portfolio.onrender.com';

export function siteUrl(): string {
  return import.meta.env.SITE ?? FALLBACK_SITE;
}

export function absoluteUrl(pathname: string): string {
  return new URL(normalizePath(pathname), siteUrl()).toString();
}

export function normalizePath(pathname: string): string {
  if (!pathname) {
    return '/';
  }

  const withLeadingSlash = pathname.startsWith('/') ? pathname : `/${pathname}`;
  return withLeadingSlash.replace(/\/{2,}/g, '/');
}

export function pathForLocale(pathname: string, locale: Locale): string {
  return localizedPath(locale, pathname);
}

export function pathWithoutLocale(pathname: string): string {
  return stripLocalePrefix(pathname);
}
