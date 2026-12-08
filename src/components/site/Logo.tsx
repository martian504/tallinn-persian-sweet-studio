import { cn } from "@/lib/utils";
import { site } from "@/content/site";

// Type-set wordmark used until the brand's own logo file is added.
// To use the real logo, replace the contents of this component with an <img>.
export function Logo({ className }: { className?: string }) {
  return (
    <span className={cn("inline-flex flex-col items-center leading-none", className)}>
      <span className="font-display text-2xl tracking-[0.14em] uppercase">{site.name}</span>
      <span className="eyebrow mt-1.5 text-[0.5625rem] opacity-70">Pastry · Tallinn</span>
    </span>
  );
}
