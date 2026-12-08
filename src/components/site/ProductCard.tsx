import { Link } from "@tanstack/react-router";
import { ArrowUpRight } from "lucide-react";
import { lowestSize, type Product } from "@/content/products";
import { formatPrice, loc, t } from "@/i18n";

export function ProductPrice({ product }: { product: Product }) {
  const size = lowestSize(product);
  const showFrom = product.sizes.length > 1 || size.from;
  return (
    <span>
      {showFrom ? <span className="text-muted-foreground">{t.common.from} </span> : null}
      <span className="font-normal text-foreground">{formatPrice(size.priceEur)}</span>
      {size.unit ? <span className="text-muted-foreground"> {loc(size.unit)}</span> : null}
    </span>
  );
}

export function ProductCard({ product }: { product: Product }) {
  const image = product.images[0];
  return (
    <article className="group flex h-full flex-col">
      <Link
        to="/collection/$slug"
        params={{ slug: product.slug }}
        className="block overflow-hidden bg-muted"
        aria-label={loc(product.name)}
        tabIndex={-1}
      >
        {image ? (
          <img
            src={image.url}
            alt={loc(image.alt)}
            loading="lazy"
            width={1100}
            height={1375}
            className="aspect-[4/5] w-full object-cover transition-transform duration-[1400ms] ease-out group-hover:scale-[1.04] motion-reduce:transition-none"
          />
        ) : null}
      </Link>
      <div className="flex flex-1 flex-col pt-5">
        <h3 className="text-2xl leading-snug">{loc(product.name)}</h3>
        <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{loc(product.short)}</p>
        <div className="mt-4 flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1 border-t border-border pt-4 text-sm">
          <ProductPrice product={product} />
          <span className="eyebrow text-[0.625rem] text-muted-foreground">
            {loc(product.quantity)}
          </span>
        </div>
        <div className="mt-auto pt-5">
          <Link
            to="/collection/$slug"
            params={{ slug: product.slug }}
            className="eyebrow inline-flex items-center gap-2 border-b border-foreground/30 pb-1 text-foreground transition-colors hover:border-primary hover:text-primary"
          >
            {t.common.viewDetails}
            <ArrowUpRight className="size-3.5" aria-hidden />
          </Link>
        </div>
      </div>
    </article>
  );
}
