import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import heroImage from "@/assets/persian-sweets-collection.jpg.asset.json";
import storyImage from "@/assets/story/persian-garden-miniature.jpg.asset.json";
import { InstagramSection } from "@/components/site/InstagramSection";
import { ProductCard } from "@/components/site/ProductCard";
import { Reveal } from "@/components/site/Reveal";
import { SectionHeading } from "@/components/site/SectionHeading";
import { Star8 } from "@/components/site/Ornament";
import { Button } from "@/components/ui/button";
import { products } from "@/content/products";
import { site } from "@/content/site";
import { getDictionary } from "@/i18n";
import { useI18n } from "@/i18n/use-i18n";

export const Route = createFileRoute("/")({
  head: ({ match }) => {
    const t = getDictionary(match.context.locale);
    return {
    meta: [
      { title: t.meta.siteTitle },
      { name: "description", content: t.meta.siteDescription },
      { property: "og:title", content: t.meta.siteTitle },
      { property: "og:description", content: t.meta.siteDescription },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    };
  },
  component: Index,
});

function Index() {
  const { t } = useI18n();
  const featured = products.filter((p) => p.featured).slice(0, 4);
  const h = t.home;

  return (
    <>
      {/* Opening section: wide editorial photograph with the headline; no logo here (owner's request) */}
      <section className="bg-background pt-20 text-foreground">
        <div className="relative lg:flex lg:min-h-[calc(100svh-5rem)] lg:items-center">
          <div className="relative lg:absolute lg:inset-0">
            <img
              src={heroImage.url}
              alt={h.heroImageAlt}
              fetchPriority="high"
              width={2064}
              height={1152}
              className="animate-hero-fade aspect-[4/3] w-full object-cover object-[72%_center] sm:aspect-[16/9] lg:aspect-auto lg:h-full lg:object-[60%_center]"
            />
            {/* Keeps the headline readable where it sits over the photograph */}
            <div
              aria-hidden
              className="absolute inset-0 hidden bg-linear-to-r from-background/85 via-background/40 via-35% to-transparent to-60% lg:block"
            />
          </div>
          <div className="relative mx-auto w-full max-w-7xl px-5 py-14 sm:px-8 sm:py-16">
            <div className="mx-auto max-w-xl text-center lg:mx-0 lg:max-w-[22rem] lg:text-left xl:max-w-md">
              <p className="eyebrow text-primary">{h.heroEyebrow}</p>
              <h1 className="mt-6 text-balance text-5xl leading-[1.04] sm:text-6xl lg:text-5xl xl:text-6xl">
                {h.heroTitle}
              </h1>
              <p className="mx-auto mt-6 max-w-xl text-lg leading-relaxed text-foreground/85 sm:text-xl lg:mx-0">
                {h.heroIntro}
              </p>
              <div className="mt-10 flex flex-wrap justify-center gap-4 lg:justify-start">
                <Button asChild size="lg">
                  <Link to="/collection">{t.common.exploreCollection}</Link>
                </Button>
                <Button asChild variant="outline" size="lg">
                  <a href={site.instagramUrl} target="_blank" rel="noreferrer">
                    @{site.instagramHandle}
                  </a>
                </Button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Ingredients line */}
      <section className="border-b border-border">
        <ul className="mx-auto flex max-w-7xl flex-wrap items-center justify-center gap-x-10 gap-y-3 px-5 py-8 sm:gap-x-20 sm:px-8">
          {h.ingredients.map((name, i) => (
            <li
              key={name}
              className="flex items-center gap-x-10 font-display text-2xl italic text-primary sm:gap-x-20 sm:text-3xl"
            >
              {i > 0 ? <Star8 className="hidden sm:inline-flex" /> : null}
              {name}
            </li>
          ))}
        </ul>
      </section>

      {/* Featured */}
      <section className="mx-auto max-w-7xl px-5 py-20 sm:px-8 sm:py-28">
        <Reveal>
          <SectionHeading eyebrow={h.featuredEyebrow} title={h.featuredTitle}>
            {h.featuredIntro}
          </SectionHeading>
        </Reveal>
        <div className="mt-14 grid gap-x-6 gap-y-14 sm:grid-cols-2 lg:grid-cols-4">
          {featured.map((p, i) => (
            <Reveal key={p.slug} delay={i * 90} className="h-full">
              <ProductCard product={p} />
            </Reveal>
          ))}
        </div>
        <div className="mt-16 text-center">
          <Button asChild variant="outline" size="lg">
            <Link to="/collection">
              {h.viewAll}
              <ArrowRight aria-hidden />
            </Link>
          </Button>
        </div>
      </section>

      {/* Story */}
      <section className="pattern-tile bg-secondary">
        <div className="mx-auto grid max-w-7xl items-center gap-12 px-5 py-20 sm:px-8 sm:py-28 lg:grid-cols-2 lg:gap-20">
          <Reveal>
            <img
              src={storyImage.url}
              alt={t.story.storyImageAlt}
              loading="lazy"
              width={720}
              height={1280}
              className="mx-auto block h-auto w-full max-w-sm shadow-soft lg:max-h-[calc(100vh-9rem)] lg:w-auto lg:max-w-md"
            />
          </Reveal>
          <Reveal delay={120}>
            <SectionHeading align="left" eyebrow={h.storyEyebrow} title={h.storyTitle}>
              {h.storyBody}
            </SectionHeading>
            <Link
              to="/story"
              className="eyebrow mt-10 inline-flex items-center gap-3 border-b border-foreground/30 pb-1 transition-colors hover:border-primary hover:text-primary"
            >
              {h.storyLink}
              <ArrowRight className="size-3.5" aria-hidden />
            </Link>
          </Reveal>
        </div>
      </section>

      {/* Invitation to the market research page: interest only, never an order */}
      <section className="mx-auto max-w-4xl px-5 py-20 text-center sm:px-8 sm:py-28">
        <Reveal>
          <SectionHeading eyebrow={h.interestEyebrow} title={t.interest.title}>
            {t.interest.subtitle}
          </SectionHeading>
          <Button asChild size="lg" className="mt-10">
            <Link to="/interest">{h.interestCta}</Link>
          </Button>
        </Reveal>
      </section>

      <InstagramSection />
    </>
  );
}
