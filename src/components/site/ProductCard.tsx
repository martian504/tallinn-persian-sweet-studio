import { Link } from "@tanstack/react-router";
import type { Product } from "@/content/products";
import { useI18n } from "@/i18n/use-i18n";
import { ProductPhoto } from "./ProductPhoto";

// Cards show only the photograph and the name; everything else is on the product page.
export function ProductCard({ product }: { product: Product }) {
  const { loc } = useI18n();
  return (
    <article className="h-full">
      <Link to="/collection/$slug" params={{ slug: product.slug }} className="group block">
        <div className="overflow-hidden bg-muted">
          <ProductPhoto
            product={product}
            className="transition-transform duration-[1400ms] ease-out group-hover:scale-[1.04] motion-reduce:transition-none"
          />
        </div>
        <h3 className="mt-6 text-balance text-center text-2xl leading-snug transition-colors group-hover:text-primary">
          {loc(product.name)}
        </h3>
      </Link>
    </article>
  );
}
