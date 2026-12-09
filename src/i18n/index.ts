// Language support: English and Estonian. Adding a language means adding a dictionary
// here and its values on product text; components read both through `useI18n()`.
import { en, type Dictionary } from "./locales/en";
import { et } from "./locales/et";

export const locales = {
  en: { label: "English", short: "EN", dir: "ltr", dateLocale: "en-GB" },
  et: { label: "Eesti", short: "ET", dir: "ltr", dateLocale: "et-EE" },
} as const;

export type Locale = keyof typeof locales;
export const localeIds = Object.keys(locales) as [Locale, ...Locale[]];
export const defaultLocale: Locale = "en";

const dictionaries: Record<Locale, Dictionary> = { en, et };

export function isLocale(value: unknown): value is Locale {
  return typeof value === "string" && value in locales;
}

export function toLocale(value: unknown): Locale {
  return isLocale(value) ? value : defaultLocale;
}

/** UI copy for one language. */
export function getDictionary(locale: Locale): Dictionary {
  return dictionaries[locale];
}

/** Text that exists in every language of the site. */
export type Localized = Record<Locale, string>;

/** Picks one language, falling back to English. */
export function pick(value: Localized, locale: Locale): string {
  return value[locale] || value.en;
}

// The visitor's choice is kept in a cookie (so the server renders the right language)
// and in browser storage (for browsers that refuse the cookie inside an embedded preview).
export const LOCALE_KEY = "sweet-tallinn-locale";
const ONE_YEAR = 60 * 60 * 24 * 365;

let chosen: Locale | null = null;

export function localeFromCookieHeader(header: string | null | undefined): Locale | null {
  if (!header) return null;
  for (const part of header.split(";")) {
    const [name, value] = part.trim().split("=");
    if (name === LOCALE_KEY && isLocale(value)) return value;
  }
  return null;
}

/** Browser only: the language this visitor picked, if any. */
export function readStoredLocale(): Locale | null {
  if (typeof document === "undefined") return null;
  if (chosen) return chosen;
  const fromCookie = localeFromCookieHeader(document.cookie);
  if (fromCookie) return fromCookie;
  try {
    const stored = window.localStorage.getItem(LOCALE_KEY);
    return isLocale(stored) ? stored : null;
  } catch {
    return null;
  }
}

/** Browser only: remembers the picked language for later pages and visits. */
export function storeLocale(locale: Locale): void {
  chosen = locale;
  const secure = window.location.protocol === "https:";
  document.cookie = `${LOCALE_KEY}=${locale}; path=/; max-age=${ONE_YEAR}; ${
    secure ? "SameSite=None; Secure" : "SameSite=Lax"
  }`;
  try {
    window.localStorage.setItem(LOCALE_KEY, locale);
  } catch {
    // Storage can be unavailable in private windows; the cookie still holds the choice.
  }
}
