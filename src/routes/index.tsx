import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import heroImage from "@/assets/hero.jpg.asset.json";
import storyImage from "@/assets/story.jpg.asset.json";
import { InstagramSection } from "@/components/site/InstagramSection";
import { ProductCard } from "@/components/site/ProductCard";
import { Reveal } from "@/components/site/Reveal";
import { SectionHeading } from "@/components/site/SectionHeading";
import { Button } from "@/components/ui/button";
import { products } from "@/content/products";
import { site } from "@/content/site";
import { t } from "@/i18n";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: t.meta.siteTitle },
      { name: "description", content: t.meta.siteDescription },
      { property: "og:title", content: t.meta.siteTitle },
      { property: "og:description", content: t.meta.siteDescription },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

function Index() {
  const featured = products.filter((p) => p.featured).slice(0, 4);
  const h = t.home;

  return (
    <>
      {/* Hero */}
      <section className="relative isolate flex min-h-svh items-end overflow-hidden bg-chocolate text-background">
        <img
          src={heroImage.url}
          alt=""
          fetchPriority="high"
          width={1792}
          height={1008}
          className="animate-hero-zoom absolute inset-0 -z-20 size-full object-cover"
        />
        <div className="absolute inset-0 -z-10 bg-linear-to-t from-chocolate/85 via-chocolate/35 to-chocolate/40" />
        <div className="mx-auto w-full max-w-7xl px-5 pb-16 pt-40 sm:px-8 sm:pb-24">
          <p className="eyebrow text-background/85">{h.heroEyebrow}</p>
          <h1 className="mt-6 max-w-3xl text-balance text-5xl leading-[1.02] sm:text-7xl lg:text-8xl">
            {h.heroTitle}
          </h1>
          <p className="mt-6 max-w-xl text-lg leading-relaxed text-background/90 sm:text-xl">
            {h.heroIntro}
          </p>
          <div className="mt-10 flex flex-wrap gap-4">
            <Button asChild variant="cream" size="lg">
              <Link to="/collection">{t.common.exploreCollection}</Link>
            </Button>
            <Button asChild variant="outlineLight" size="lg">
              <a href={site.instagramUrl} target="_blank" rel="noreferrer">
                @{site.instagramHandle}
              </a>
            </Button>
          </div>
        </div>
      </section>

      {/* Ingredients line */}
      <section className="border-b border-border">
        <ul className="mx-auto flex max-w-7xl flex-wrap items-center justify-center gap-x-10 gap-y-3 px-5 py-8 sm:gap-x-20 sm:px-8">
          {h.ingredients.map((name) => (
            <li key={name} className="font-display text-2xl italic text-primary sm:text-3xl">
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
      <section className="bg-secondary">
        <div className="mx-auto grid max-w-7xl items-center gap-12 px-5 py-20 sm:px-8 sm:py-28 lg:grid-cols-2 lg:gap-20">
          <Reveal>
            <img
              src={storyImage.url}
              alt="Saffron, pistachios, rose petals and rosewater on linen"
              loading="lazy"
              width={1100}
              height={1375}
              className="aspect-[4/5] w-full object-cover shadow-soft"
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

      {/* How to order */}
      <section className="mx-auto max-w-7xl px-5 py-20 sm:px-8 sm:py-28">
        <Reveal>
          <SectionHeading eyebrow={h.orderEyebrow} title={h.orderTitle} />
        </Reveal>
        <ol className="mt-14 grid gap-10 md:grid-cols-3 md:gap-0 md:divide-x md:divide-border">
          {h.orderSteps.map((step, i) => (
            <li key={step.title} className="md:px-10">
              <Reveal delay={i * 100}>
                <span className="font-display text-5xl italic text-saffron">0{i + 1}</span>
                <h3 className="mt-4 text-2xl">{step.title}</h3>
                <p className="mt-3 leading-relaxed text-muted-foreground">{step.body}</p>
              </Reveal>
            </li>
          ))}
        </ol>
        <div className="mt-14 text-center">
          <Button asChild size="lg">
            <Link to="/contact">{t.common.requestOrder}</Link>
          </Button>
        </div>
      </section>

      <InstagramSection />
    </>
  );
}
