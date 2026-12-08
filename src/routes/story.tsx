import { createFileRoute, Link } from "@tanstack/react-router";
import storyImage from "@/assets/story.jpg.asset.json";
import { InstagramSection } from "@/components/site/InstagramSection";
import { Reveal } from "@/components/site/Reveal";
import { SectionHeading } from "@/components/site/SectionHeading";
import { Button } from "@/components/ui/button";
import { t } from "@/i18n";

const title = `${t.story.title} — Sweet Tallinn`;

export const Route = createFileRoute("/story")({
  head: () => ({
    meta: [
      { title },
      { name: "description", content: t.story.metaDescription },
      { property: "og:title", content: title },
      { property: "og:description", content: t.story.metaDescription },
      { property: "og:type", content: "article" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: StoryPage,
});

function StoryPage() {
  const s = t.story;
  return (
    <div className="pt-20">
      <header className="mx-auto max-w-4xl px-5 pb-14 pt-16 text-center sm:px-8 sm:pt-24">
        <SectionHeading as="h1" eyebrow={s.eyebrow} title={s.heading} className="max-w-3xl" />
        <p className="mx-auto mt-8 max-w-2xl font-display text-2xl italic leading-relaxed text-foreground/85 sm:text-3xl">
          {s.lead}
        </p>
      </header>

      <div className="mx-auto grid max-w-7xl gap-12 px-5 pb-20 sm:px-8 lg:grid-cols-[1fr_1.1fr] lg:gap-20">
        <Reveal className="lg:sticky lg:top-28 lg:self-start">
          <img
            src={storyImage.url}
            alt="Saffron, pistachios, rose petals and rosewater on linen"
            fetchPriority="high"
            width={1100}
            height={1375}
            className="aspect-[4/5] w-full object-cover shadow-soft"
          />
        </Reveal>
        <div className="divide-y divide-border">
          {s.sections.map((section, i) => (
            <Reveal key={section.title} className="py-10 first:pt-0">
              <span className="font-display text-xl italic text-saffron">0{i + 1}</span>
              <h2 className="mt-2 text-3xl sm:text-4xl">{section.title}</h2>
              <p className="mt-4 text-lg leading-relaxed text-muted-foreground">{section.body}</p>
            </Reveal>
          ))}
        </div>
      </div>

      <section className="bg-primary text-primary-foreground">
        <div className="mx-auto max-w-7xl px-5 py-20 sm:px-8">
          <ul className="grid gap-12 text-center md:grid-cols-3">
            {s.pillars.map((p) => (
              <li key={p.name}>
                <p className="font-display text-4xl italic sm:text-5xl">{p.name}</p>
                <p className="eyebrow mt-4 text-primary-foreground/70">{p.note}</p>
              </li>
            ))}
          </ul>
          <div className="mt-14 text-center">
            <Button asChild variant="cream" size="lg">
              <Link to="/collection">{s.cta}</Link>
            </Button>
          </div>
        </div>
      </section>

      <InstagramSection />
    </div>
  );
}
