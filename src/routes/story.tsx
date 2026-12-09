import { createFileRoute, Link } from "@tanstack/react-router";
import storyImage from "@/assets/story/persian-garden-miniature.jpg.asset.json";
import saffronImage from "@/assets/story/saffron.jpg.asset.json";
import pistachioImage from "@/assets/story/pistachio.jpg.asset.json";
import rosewaterImage from "@/assets/story/rosewater.jpg.asset.json";
import { InstagramSection } from "@/components/site/InstagramSection";
import { Ornament } from "@/components/site/Ornament";
import { Reveal } from "@/components/site/Reveal";
import { Button } from "@/components/ui/button";
import { getProduct } from "@/content/products";
import { getDictionary } from "@/i18n";
import { useI18n } from "@/i18n/use-i18n";


export const Route = createFileRoute("/story")({
  head: ({ match }) => {
    const t = getDictionary(match.context.locale);
    const title = `${t.story.title} — Sweet Tallinn`;
    return {
    meta: [
      { title },
      { name: "description", content: t.story.metaDescription },
      { property: "og:title", content: title },
      { property: "og:description", content: t.story.metaDescription },
      { property: "og:type", content: "article" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    };
  },
  component: StoryPage,
});

// Ingredient pictures, in the same order as t.story.ingredients.
const ingredientImages = [saffronImage.url, pistachioImage.url, rosewaterImage.url];

function StoryPage() {
  const { loc, t } = useI18n();
  const s = t.story;
  const [opening, ...paragraphs] = s.paragraphs;
  // The sweets pictured here are the owner's own photograph, taken from the catalogue.
  const sweet = getProduct("persian-qottab");
  const sweetPhoto = sweet?.images[0];

  return (
    <div className="pt-20">
      <header className="mx-auto max-w-5xl px-5 pb-16 pt-16 text-center sm:px-8 sm:pb-20 sm:pt-24">
        <p className="eyebrow text-primary">{s.eyebrow}</p>
        <h1 className="mx-auto mt-6 max-w-4xl text-balance text-4xl leading-[1.1] sm:text-5xl lg:text-6xl">
          {s.heading}
        </h1>
        <Ornament className="mt-10 text-foreground" />
      </header>

      {/* The founder's story */}
      <section className="mx-auto grid max-w-7xl gap-12 px-5 pb-20 sm:px-8 sm:pb-28 lg:grid-cols-[1fr_1.05fr] lg:gap-20">
        <Reveal className="lg:sticky lg:top-28 lg:self-start">
          <img
            src={storyImage.url}
            alt={s.storyImageAlt}
            fetchPriority="high"
            width={720}
            height={1280}
            className="mx-auto block h-auto w-full max-w-sm shadow-soft lg:max-h-[calc(100vh-9rem)] lg:w-auto lg:max-w-md"
          />
        </Reveal>
        <div className="lg:py-6">
          <Reveal>
            <p className="font-display text-3xl leading-snug text-foreground sm:text-4xl">
              {opening}
            </p>
          </Reveal>
          <div className="mt-10 space-y-7 border-l border-brass/60 pl-6 sm:pl-8">
            {paragraphs.map((p, i) => (
              <Reveal key={p} delay={i * 60}>
                <p className="text-lg leading-relaxed text-foreground/80">{p}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Heritage and its three ingredients */}
      <section className="bg-secondary">
        <div className="mx-auto max-w-7xl px-5 py-20 sm:px-8 sm:py-28">
          <div className="grid gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:gap-20">
            <Reveal>
              <p className="eyebrow text-primary">{s.heritage.eyebrow}</p>
              <h2 className="mt-4 text-balance text-4xl leading-tight sm:text-5xl">
                {s.heritage.title}
              </h2>
            </Reveal>
            <Reveal delay={100} className="space-y-6">
              {s.heritage.paragraphs.map((p) => (
                <p key={p} className="text-lg leading-relaxed text-foreground/80">
                  {p}
                </p>
              ))}
            </Reveal>
          </div>

          <ul className="mt-16 grid gap-x-8 gap-y-14 sm:mt-20 md:grid-cols-3">
            {s.ingredients.map((item, i) => (
              <li key={item.name} className={i === 1 ? "md:mt-12" : undefined}>
                <Reveal delay={i * 100}>
                  <img
                    src={ingredientImages[i]}
                    alt={item.alt}
                    loading="lazy"
                    width={1152}
                    height={1440}
                    className="arch aspect-[4/5] w-full bg-muted object-cover"
                  />
                  <p className="mt-6 font-display text-3xl italic text-primary sm:text-4xl">
                    {item.name}
                  </p>
                  <p className="mt-2 leading-relaxed text-muted-foreground">{item.body}</p>
                </Reveal>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Tradition and craft, beside one of the owner's own photographs */}
      <section className="mx-auto grid max-w-7xl gap-12 px-5 py-20 sm:px-8 sm:py-28 lg:grid-cols-[1.05fr_1fr] lg:gap-20">
        <div>
          <p className="eyebrow text-primary">{s.craft.eyebrow}</p>
          <div className="mt-6 divide-y divide-border">
            {s.craft.notes.map((note, i) => (
              <Reveal key={note.title} className="py-9 first:pt-0">
                <span className="font-display text-xl italic text-brass">0{i + 1}</span>
                <h2 className="mt-2 text-3xl sm:text-4xl">{note.title}</h2>
                <p className="mt-4 text-lg leading-relaxed text-muted-foreground">{note.body}</p>
              </Reveal>
            ))}
          </div>
        </div>
        {sweet && sweetPhoto ? (
          <Reveal className="lg:sticky lg:top-28 lg:self-start">
            <figure>
              <Link to="/collection/$slug" params={{ slug: sweet.slug }} className="block">
                <img
                  src={sweetPhoto.url}
                  alt={loc(sweetPhoto.alt)}
                  loading="lazy"
                  width={1100}
                  height={1375}
                  className="aspect-[4/5] w-full bg-muted object-cover shadow-soft"
                />
              </Link>
              <figcaption className="eyebrow mt-4 text-muted-foreground">
                {loc(sweet.name)} · {s.craft.photoCaption}
              </figcaption>
            </figure>
          </Reveal>
        ) : null}
      </section>

      {/* Closing */}
      <section className="pattern-tile bg-primary text-primary-foreground [--pattern-opacity:0.18]">
        <div className="mx-auto max-w-3xl px-5 py-20 text-center sm:px-8 sm:py-28">
          <Reveal>
            <Ornament />
            <h2 className="mt-8 text-4xl sm:text-5xl">{s.dream.title}</h2>
            <p className="mt-8 text-lg leading-relaxed text-primary-foreground/85">
              {s.dream.body}
            </p>
            <p className="mt-8 text-balance font-display text-3xl italic leading-snug sm:text-4xl">
              {s.dream.closing}
            </p>
            <Button asChild variant="cream" size="lg" className="mt-12">
              <Link to="/collection">{s.cta}</Link>
            </Button>
          </Reveal>
        </div>
      </section>

      {/* The portfolio notice, in the owner's exact words */}
      <section
        aria-labelledby="portfolio-note"
        className="mx-auto max-w-3xl px-5 py-20 sm:px-8 sm:py-28"
      >
        <Reveal className="border border-brass/40 bg-card px-6 py-12 text-center sm:px-14 sm:py-16">
          <Ornament className="text-foreground" />
          <h2 id="portfolio-note" className="mt-8 text-4xl sm:text-5xl">
            {s.note.title}
          </h2>
          <div className="mt-8 space-y-5 text-lg leading-relaxed text-foreground/85">
            {s.note.paragraphs.map((p) => (
              <p key={p}>{p}</p>
            ))}
          </div>
        </Reveal>
      </section>

      <InstagramSection />
    </div>
  );
}
