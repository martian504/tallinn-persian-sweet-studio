import { createFileRoute, Link, notFound, type ErrorComponentProps } from "@tanstack/react-router";
import { ArrowLeft } from "lucide-react";
import { ProductCard } from "@/components/site/ProductCard";
import { ProductPhoto } from "@/components/site/ProductPhoto";
import { Reveal } from "@/components/site/Reveal";
import { Button } from "@/components/ui/button";
import { categories, getProduct, products } from "@/content/products";
import { getDictionary, pick } from "@/i18n";
import { useI18n } from "@/i18n/use-i18n";
import { Lightbox } from "@/components/site/Lightbox";
import { useState } from "react";

export const Route = createFileRoute("/collection/$slug")({
  loader: ({ params }) => {
    const product = getProduct(params.slug);
    if (!product) throw notFound();
    return { product };
  },
  head: ({ loaderData, match }) => {
    if (!loaderData) {
      return { meta: [{ title: "Sweet Tallinn" }, { name: "robots", content: "noindex" }] };
    }
    const { locale } = match.context;
    const title = `${pick(loaderData.product.name, locale)} — Sweet Tallinn`;
    const description =
      pick(loaderData.product.short, locale) || getDictionary(locale).product.metaFallback;
    return {
      meta: [
        { title },
        { name: "description", content: description },
        { property: "og:title", content: title },
        { property: "og:description", content: description },
        { property: "og:type", content: "article" },
        { name: "twitter:card", content: "summary_large_image" },
      ],
    };
  },
  component: ProductPage,
  notFoundComponent: ProductNotFound,
  errorComponent: ProductError,
});

function ProductNotFound() {
  const { t } = useI18n();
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
  const { loc, t } = useI18n();
  const { product } = Route.useLoaderData();
  // Which photograph is open in the full-screen viewer; null when it is closed.
  const [viewing, setViewing] = useState<number | null>(null);
  const zoomClass =
    "block w-full cursor-zoom-in focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ring";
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
          {product.images.length > 0 ? (
            <button
              type="button"
              className={zoomClass}
              aria-label={`${t.product.gallery.open} — ${loc(product.name)}`}
              onClick={() => setViewing(0)}
            >
              <ProductPhoto product={product} priority />
            </button>
          ) : (
            <ProductPhoto product={product} priority />
          )}
          {/* Extra photographs are shown whole, never cropped. */}
          {rest.length > 0 ? (
            <div className={rest.length > 1 ? "grid grid-cols-2 items-start gap-4" : undefined}>
              {rest.map((img, i) => (
                <button
                  key={img.url}
                  type="button"
                  className={zoomClass}
                  aria-label={`${t.product.gallery.open} — ${loc(img.alt)}`}
                  onClick={() => setViewing(i + 1)}
                >
                  <img src={img.url} alt={loc(img.alt)} className="h-auto w-full bg-muted" />
                </button>
              ))}
            </div>
          ) : null}
        </div>

        <div className="lg:pt-6">
          {category ? <p className="eyebrow text-primary">{loc(category.name)}</p> : null}
          <h1 className="mt-4 text-balance text-5xl leading-[1.05] sm:text-6xl">
            {loc(product.name)}
          </h1>
          <p className="mt-5 text-lg leading-relaxed text-muted-foreground">{loc(product.short)}</p>

          <div className="mt-10">
            {/* Every creation shows all three sections. */}
            <Detail title={t.product.story}>
              <div className="space-y-4">
                {product.story.map((p) => (
                  <p key={p.en}>{loc(p)}</p>
                ))}
              </div>
            </Detail>

            <Detail title={t.product.ingredients}>
              <p>{product.ingredients.map(loc).join(" · ")}</p>
            </Detail>

            <Detail title={t.product.flavor}>
                <p>{loc(product.flavorNote)}</p>
                <ul className="mt-5 flex flex-wrap gap-2">
                  {product.flavor.map((f) => (
                    <li
                      key={f.en}
                      className="bg-accent/60 px-3 py-1.5 text-sm text-accent-foreground"
                    >
                      {loc(f)}
                    </li>
                  ))}
                </ul>
            </Detail>

            <p className="border-t border-border pt-7 text-sm leading-relaxed text-muted-foreground">
              {t.footer.notice}
            </p>
          </div>
        </div>
      </article>

      <Lightbox
        images={product.images.map((img) => ({ url: img.url, alt: loc(img.alt) }))}
        index={viewing}
        onIndexChange={setViewing}
        onClose={() => setViewing(null)}
      />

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
