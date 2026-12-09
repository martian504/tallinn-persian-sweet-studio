import logoAsset from "@/assets/sweet-tallinn-logo.png.asset.json";
import { cn } from "@/lib/utils";
import { site } from "@/content/site";
import { useI18n } from "@/i18n/use-i18n";

/** The background colour of the logo artwork, so it can sit on a matching surface. */
export const logoBackground = "#e6e3d9";

// Type-set brand name used in the header and footer, where the full emblem would be too small to read.
export function Logo({ className }: { className?: string }) {
  const { t } = useI18n();
  return (
    <span className={cn("inline-flex flex-col items-center leading-none", className)}>
      <span className="font-display text-2xl font-semibold tracking-[0.14em] uppercase">
        {site.name}
      </span>
      <span className="eyebrow mt-1.5 text-[0.5625rem] opacity-70">{t.brand.tagline}</span>
    </span>
  );
}

// The owner's original logo artwork, shown unaltered (only scaled).
export function LogoEmblem({ className }: { className?: string }) {
  return (
    <img
      src={logoAsset.url}
      alt={`${site.name} logo`}
      width={1563}
      height={1563}
      fetchPriority="high"
      className={cn("aspect-square h-auto w-full object-contain", className)}
    />
  );
}
