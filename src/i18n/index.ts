// Language support. English is the only filled-in language today; Estonian and Persian
// are declared so that adding them means adding a dictionary and `et` / `fa` values on
// product text, without touching components.
import { en, type Dictionary } from "./locales/en";

export const locales = {
  en: { label: "English", dir: "ltr" },
  et: { label: "Eesti", dir: "ltr" },
  fa: { label: "فارسی", dir: "rtl" },
} as const;

export type Locale = keyof typeof locales;
export const defaultLocale: Locale = "en";

// Add `et` and `fa` dictionaries here once translated.
const dictionaries: Partial<Record<Locale, Dictionary>> = { en };

export const currentLocale: Locale = defaultLocale;

/** UI copy for the current language. */
export const t: Dictionary = dictionaries[currentLocale] ?? en;

/** Text that can be translated per language. English is required. */
export type Localized = { en: string; et?: string; fa?: string };

/** Picks the current language, falling back to English. */
export function loc(value: Localized): string {
  return value[currentLocale] ?? value.en;
}

/** Prices are always shown in EUR. */
export function formatPrice(amountEur: number): string {
  return new Intl.NumberFormat("en-IE", {
    style: "currency",
    currency: "EUR",
    minimumFractionDigits: Number.isInteger(amountEur) ? 0 : 2,
  }).format(amountEur);
}
