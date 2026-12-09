import { useRouter, useRouterState } from "@tanstack/react-router";
import { useCallback } from "react";
import { getDictionary, pick, storeLocale, toLocale, type Locale, type Localized } from "./index";

/** The current language, its UI copy, a reader for product text and the language switch. */
export function useI18n() {
  const router = useRouter();
  // The root route puts the language into its context for every page, error pages included.
  const locale = useRouterState({
    select: (state) =>
      toLocale((state.matches[0]?.context as { locale?: unknown } | undefined)?.locale),
  });
  const loc = useCallback((value: Localized) => pick(value, locale), [locale]);
  const setLocale = useCallback(
    (next: Locale) => {
      storeLocale(next);
      void router.invalidate();
    },
    [router],
  );
  return { locale, t: getDictionary(locale), loc, setLocale };
}
