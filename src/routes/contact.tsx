import { createFileRoute } from "@tanstack/react-router";
import { Instagram, MapPin } from "lucide-react";
import { InstagramSection } from "@/components/site/InstagramSection";
import { SectionHeading } from "@/components/site/SectionHeading";
import { Button } from "@/components/ui/button";
import { site } from "@/content/site";
import { getDictionary } from "@/i18n";
import { useI18n } from "@/i18n/use-i18n";


export const Route = createFileRoute("/contact")({
  head: ({ match }) => {
    const t = getDictionary(match.context.locale);
    const title = `${t.contact.title} — Sweet Tallinn`;
    return {
    meta: [
      { title },
      { name: "description", content: t.contact.metaDescription },
      { property: "og:title", content: title },
      { property: "og:description", content: t.contact.metaDescription },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    };
  },
  component: ContactPage,
});

// A portfolio contact page: Instagram is for following the brand only. No forms, no orders.
function ContactPage() {
  const { t } = useI18n();
  const c = t.contact;

  return (
    <div className="pt-20">
      <div className="mx-auto max-w-3xl px-5 pb-20 pt-16 sm:px-8 sm:pb-28 sm:pt-24">
        <SectionHeading as="h1" eyebrow={c.eyebrow} title={c.heading}>
          {c.intro}
        </SectionHeading>

        <div className="pattern-tile mt-12 bg-primary p-8 text-center [--pattern-opacity:0.18] text-primary-foreground sm:p-12">
          <p className="eyebrow text-primary-foreground/70">{c.instagram}</p>
          <a
            href={site.instagramUrl}
            target="_blank"
            rel="noreferrer"
            className="link-underline mt-3 inline-block pb-1 font-display text-4xl italic"
          >
            @{site.instagramHandle}
          </a>
          <p className="mt-4 text-primary-foreground/80">{c.instagramNote}</p>
          <Button asChild variant="cream" size="lg" className="mt-7">
            <a href={site.instagramUrl} target="_blank" rel="noreferrer">
              <Instagram aria-hidden />
              {t.common.followOnInstagram}
            </a>
          </Button>
        </div>

        <p className="mt-8 flex items-center justify-center gap-3 text-muted-foreground">
          <MapPin className="size-4 shrink-0 text-primary" aria-hidden />
          <span>
            <span className="sr-only">{c.location}: </span>
            {site.location}
          </span>
        </p>

        <p className="mx-auto mt-10 max-w-xl border-t border-border pt-8 text-center text-sm leading-relaxed text-muted-foreground">
          {t.footer.notice}
        </p>
      </div>

      <InstagramSection />
    </div>
  );
}
