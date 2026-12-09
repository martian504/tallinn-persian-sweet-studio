import type { Product } from "@/content/products";
import { useI18n } from "@/i18n/use-i18n";
import { cn } from "@/lib/utils";

/** A product's main photograph, or a quiet placeholder until the owner's own photo is added. */
export function ProductPhoto({
  product,
  priority = false,
  className,
}: {
  product: Product;
  priority?: boolean;
  className?: string;
}) {
  const { loc, t } = useI18n();
  const image = product.images[0];
  if (!image) {
    return (
      <div
        className={cn(
          "flex aspect-[4/5] w-full items-center justify-center bg-secondary p-5",
          className,
        )}
      >
        <div className="flex size-full items-center justify-center border border-foreground/10">
          <span className="eyebrow px-4 text-center text-[0.625rem] text-muted-foreground">
            {t.product.photoSoon}
          </span>
        </div>
      </div>
    );
  }
  return (
    <img
      src={image.url}
      alt={loc(image.alt)}
      loading={priority ? undefined : "lazy"}
      fetchPriority={priority ? "high" : undefined}
      width={1100}
      height={1375}
      className={cn(
        "aspect-[4/5] w-full bg-muted object-cover",
        image.keep === "left" && "object-left",
        image.keep === "right" && "object-right",
        className,
      )}
    />
  );
}
