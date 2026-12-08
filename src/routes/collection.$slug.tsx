import { createFileRoute, Link, notFound, type ErrorComponentProps } from "@tanstack/react-router";
import { ArrowLeft, Instagram } from "lucide-react";
import { ProductCard } from "@/components/site/ProductCard";
import { ProductPhoto } from "@/components/site/ProductPhoto";
import { Reveal } from "@/components/site/Reveal";
import { Button } from "@/components/ui/button";
import { categories, getProduct, products } from "@/content/products";
import { site } from "@/content/site";
import { formatPrice, loc, t } from "@/i18n";

export const Route = createFileRoute("/collection/$slug")({
  loader: ({ params }) => {
    const product = getProduct(params.slug);
    if (!product) throw notFound();
    return { product };
  },
  head: ({ loaderData }) => {
    if (!loaderData) {
      return { meta: [{ title: "Sweet Tallinn" }, { name: "robots", content: "noindex" }] };
    }
    const title = `${loc(loaderData.product.name)} — Sweet Tallinn`;
    const { short } = loaderData.product;
    const description = short ? loc(short) : t.product.metaFallback;
    return {
      meta: [
        { title },
        { name: "description", content: description },
        { property: "og:title", content: title },
        { property: "og:description", content: description },
        { property: "og:type", content: "product" },
        { name: "twitter:card", content: "summary_large_image" },
      ],
    };
  },
  component: ProductPage,
  notFoundComponent: ProductNotFound,
  errorComponent: ProductError,
});

function ProductNotFound() {
  return (
    <div className="mx-auto max-w-xl px-5 pb-28 pt-44 text-center">
      <h1 className="text-5xl">{t.product.notFoundTitle}</h1>
      <p className="mt-4 text-muted-foreground">{t.product.notFoundBody}</p>
      <Button asChild className="mt-8">
        <Link to="/collection">{t.common.exploreCollection}</Link>
      </Button>
    </div>
  );
}

function ProductError({ error }: ErrorComponentProps) {
  console.error(error);
  return <ProductNotFound />;
}

function Detail({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section className="border-t border-border py-7">
      <h2 className="eyebrow font-sans text-primary">{title}</h2>
      <div className="mt-4 leading-relaxed text-foreground/90">{children}</div>
    </section>
  );
}

function ProductPage() {
  const { product } = Route.useLoaderData();
  const category = categories.find((c) => c.id === product.category);
  const rest = product.images.slice(1);
  const related = products
    .filter((p) => p.slug !== product.slug)
    .sort(
      (a, b) => Number(b.category === product.category) - Number(a.category === product.category),
    )
    .slice(0, 3);

  return (
    <div className="pt-20">
      <div className="mx-auto max-w-7xl px-5 pt-8 sm:px-8">
        <Link
          to="/collection"
          className="eyebrow inline-flex items-center gap-2 text-muted-foreground transition-colors hover:text-foreground"
        >
          <ArrowLeft className="size-3.5" aria-hidden />
          {t.product.back}
        </Link>
      </div>

      <article className="mx-auto grid max-w-7xl gap-10 px-5 pb-20 pt-8 sm:px-8 lg:grid-cols-[1.05fr_1fr] lg:gap-20">
        <div className="space-y-4 lg:sticky lg:top-28 lg:self-start">
          <ProductPhoto product={product} priority />
          {/* Extra photographs are shown whole, never cropped. */}
          {rest.length > 0 ? (
            <div className={rest.length > 1 ? "grid grid-cols-2 items-start gap-4" : undefined}>
              {rest.map((img) => (
                <img
                  key={img.url}
                  src={img.url}
                  alt={loc(img.alt)}
                  className="h-auto w-full bg-muted"
                />
              ))}
            </div>
          ) : null}
        </div>

        <div className="lg:pt-6">
          {category ? <p className="eyebrow text-primary">{loc(category.name)}</p> : null}
          <h1 className="mt-4 text-balance text-5xl leading-[1.05] sm:text-6xl">
            {loc(product.name)}
          </h1>
          {product.short ? (
            <p className="mt-5 text-lg leading-relaxed text-muted-foreground">
              {loc(product.short)}
            </p>
          ) : null}

          <div className="mt-8 flex flex-wrap gap-3">
            <Button asChild size="lg">
              <a href={site.instagramDmUrl} target="_blank" rel="noreferrer">
                <Instagram aria-hidden />
                {t.common.orderViaInstagram}
              </a>
            </Button>
            <Button asChild variant="outline" size="lg">
              <Link to="/contact" search={{ product: product.slug }}>
                {t.common.requestOrder}
              </Link>
            </Button>
          </div>

          <div className="mt-10">
            <Detail title={t.product.sizes}>
              <ul className="divide-y divide-border/70">
                {product.sizes.map((s) => (
                  <li
                    key={loc(s.label)}
                    className="grid grid-cols-[minmax(0,1fr)_auto] items-baseline gap-6 py-3"
                  >
                    <span className="min-w-0">{loc(s.label)}</span>
                    <span className="shrink-0 font-display text-2xl">
                      {s.from ? (
                        <span className="mr-1 font-sans text-sm text-muted-foreground">
                          {t.common.from.toLowerCase()}
                        </span>
                      ) : null}
                      {formatPrice(s.priceEur)}
                      {s.unit ? (
                        <span className="ml-1.5 font-sans text-sm text-muted-foreground">
                          {loc(s.unit)}
                        </span>
                      ) : null}
                    </span>
                  </li>
                ))}
              </ul>
              {product.note ? (
                <p className="mt-4 border-l-2 border-saffron bg-secondary px-4 py-3 text-sm">
                  {loc(product.note)}
                </p>
              ) : null}
            </Detail>

            {product.story.length > 0 ? (
              <Detail title={t.product.story}>
                <div className="space-y-4">
                  {product.story.map((p) => (
                    <p key={loc(p)}>{loc(p)}</p>
                  ))}
                </div>
              </Detail>
            ) : null}

            <Detail title={t.product.ingredients}>
              {product.ingredients.length > 0 ? (
                <p>{product.ingredients.map(loc).join(" · ")}</p>
              ) : null}
              <p className="mt-2 text-sm text-muted-foreground">{t.product.ingredientsNote}</p>
            </Detail>

            {product.flavor.length > 0 ? (
              <Detail title={t.product.flavor}>
                <ul className="flex flex-wrap gap-2">
                  {product.flavor.map((f) => (
                    <li
                      key={loc(f)}
                      className="bg-accent/60 px-3 py-1.5 text-sm text-accent-foreground"
                    >
                      {loc(f)}
                    </li>
                  ))}
                </ul>
              </Detail>
            ) : null}

            <Detail title={t.product.allergens}>
              {product.allergens.length > 0 ? (
                <ul className="space-y-1">
                  {product.allergens.map((a) => (
                    <li key={loc(a)}>{loc(a)}</li>
                  ))}
                </ul>
              ) : null}
              <p className="mt-2 text-sm text-muted-foreground">{t.product.allergensNote}</p>
            </Detail>

            {product.storage ? (
              <Detail title={t.product.storage}>
                <p>{loc(product.storage)}</p>
              </Detail>
            ) : null}
          </div>
        </div>
      </article>

      <section className="border-t border-border bg-secondary">
        <div className="mx-auto max-w-7xl px-5 py-20 sm:px-8">
          <h2 className="text-center text-4xl">{t.product.more}</h2>
          <div className="mt-12 grid gap-x-8 gap-y-14 sm:grid-cols-2 lg:grid-cols-3">
            {related.map((p, i) => (
              <Reveal key={p.slug} delay={i * 90} className="h-full">
                <ProductCard product={p} />
              </Reveal>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
