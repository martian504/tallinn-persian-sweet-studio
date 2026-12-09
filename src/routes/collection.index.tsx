import { createFileRoute } from "@tanstack/react-router";
import { ProductCard } from "@/components/site/ProductCard";
import { Reveal } from "@/components/site/Reveal";
import { SectionHeading } from "@/components/site/SectionHeading";
import { categories, productsIn } from "@/content/products";
import { site } from "@/content/site";
import { getDictionary } from "@/i18n";
import { useI18n } from "@/i18n/use-i18n";


export const Route = createFileRoute("/collection/")({
  head: ({ match }) => {
    const t = getDictionary(match.context.locale);
    const title = `${t.collection.title} — Sweet Tallinn`;
    return {
    meta: [
      { title },
      { name: "description", content: t.collection.metaDescription },
      { property: "og:title", content: title },
      { property: "og:description", content: t.collection.metaDescription },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    };
  },
  component: CollectionPage,
});

function CollectionPage() {
  const { loc, t } = useI18n();
  return (
    <div className="pt-20">
      <header className="mx-auto max-w-7xl px-5 pb-10 pt-16 sm:px-8 sm:pt-24">
        <SectionHeading as="h1" eyebrow={t.collection.eyebrow} title={t.collection.title}>
          {t.collection.intro}
        </SectionHeading>
        <nav aria-label={t.collection.categories} className="mt-12 border-y border-brass/40">
          <ul className="flex flex-wrap items-center justify-center gap-x-8 gap-y-2 py-4">
            {categories.map((c) => (
              <li key={c.id}>
                <a
                  href={`#${c.id}`}
                  className="eyebrow link-underline pb-1 text-muted-foreground hover:text-foreground"
                >
                  {loc(c.name)}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </header>

      {categories.map((c, index) => {
        const items = productsIn(c.id);
        return (
          <section
            key={c.id}
            id={c.id}
            className="mx-auto max-w-7xl scroll-mt-24 px-5 py-14 sm:px-8 sm:py-20"
          >
            <Reveal className="flex flex-col gap-3 border-b border-border pb-8 md:flex-row md:items-end md:justify-between">
              <div>
                <span className="font-display text-xl italic text-brass">0{index + 1}</span>
                <h2 className="mt-1 text-4xl sm:text-5xl">{loc(c.name)}</h2>
              </div>
              <p className="max-w-sm text-muted-foreground md:text-right">{loc(c.intro)}</p>
            </Reveal>
            {items.length > 0 ? (
              <div className="mt-12 grid gap-x-8 gap-y-16 sm:grid-cols-2 lg:grid-cols-3">
                {items.map((p, i) => (
                  <Reveal key={p.slug} delay={(i % 3) * 90} className="h-full">
                    <ProductCard product={p} />
                  </Reveal>
                ))}
              </div>
            ) : (
              <p className="mt-10 max-w-xl text-lg leading-relaxed text-muted-foreground">
                {t.collection.emptyCategory}{" "}
                <a
                  href={site.instagramUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="text-primary underline underline-offset-4"
                >
                  @{site.instagramHandle}
                </a>
              </p>
            )}
          </section>
        );
      })}

      <p className="mx-auto max-w-2xl px-5 pb-24 pt-6 text-center text-sm text-muted-foreground sm:px-8">
        {t.footer.notice}
      </p>
    </div>
  );
}
