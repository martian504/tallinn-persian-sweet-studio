import { localeIds, locales } from "@/i18n";
import { useI18n } from "@/i18n/use-i18n";
import { cn } from "@/lib/utils";

/** Switches the whole site between its languages; the choice is remembered. */
export function LanguageSwitcher({ className }: { className?: string }) {
  const { locale, setLocale, t } = useI18n();
  return (
    <div
      role="group"
      aria-label={t.nav.language}
      className={cn("flex items-center gap-2 whitespace-nowrap", className)}
    >
      {localeIds.map((id, i) => (
        <span key={id} className="flex items-center gap-2">
          {i > 0 ? (
            <span aria-hidden className="text-brass">
              ·
            </span>
          ) : null}
          <button
            type="button"
            lang={id}
            title={locales[id].label}
            aria-label={locales[id].label}
            aria-pressed={locale === id}
            onClick={() => setLocale(id)}
            className={cn(
              "eyebrow link-underline pb-1 leading-none transition-opacity",
              locale === id ? "bg-[length:100%_1px] text-primary" : "opacity-60 hover:opacity-100",
            )}
          >
            {locales[id].short}
          </button>
        </span>
      ))}
    </div>
  );
}
