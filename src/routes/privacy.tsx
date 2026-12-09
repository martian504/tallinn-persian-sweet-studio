import { createFileRoute } from "@tanstack/react-router";
import { RichText } from "@/components/site/RichText";
import { site } from "@/content/site";
import { getDictionary } from "@/i18n";
import { useI18n } from "@/i18n/use-i18n";


export const Route = createFileRoute("/privacy")({
  head: ({ match }) => {
    const t = getDictionary(match.context.locale);
    const title = `${t.privacy.title} — Sweet Tallinn`;
    return {
    meta: [
      { title },
      { name: "description", content: t.privacy.metaDescription },
      { property: "og:title", content: title },
      { property: "og:description", content: t.privacy.metaDescription },
      { property: "og:type", content: "article" },
      { name: "twitter:card", content: "summary" },
    ],
    };
  },
  component: PrivacyPage,
});

function PrivacyPage() {
  const { t } = useI18n();
  const p = t.privacy;
  const months = String(site.researchRetentionMonths);
  return (
    <div className="pt-20">
      <article className="mx-auto max-w-3xl px-5 pb-24 pt-16 sm:px-8 sm:pb-32 sm:pt-24">
        <p className="eyebrow text-primary">{p.eyebrow}</p>
        <h1 className="mt-6 text-5xl leading-[1.05] sm:text-6xl">{p.title}</h1>
        <p className="mt-5 text-sm text-muted-foreground">{p.updated}</p>
        {p.sections.map((section) => (
          <section key={section.title} className="mt-12 border-t border-border pt-10">
            <h2 className="text-3xl sm:text-4xl">{section.title}</h2>
            <div className="mt-6 space-y-5 text-lg leading-relaxed text-foreground/85">
              {section.paragraphs.map((text) => (
                <p key={text}>
                  <RichText text={text.replace("{months}", months)} />
                </p>
              ))}
            </div>
          </section>
        ))}
      </article>
    </div>
  );
}
