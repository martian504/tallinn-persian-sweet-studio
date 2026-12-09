import { createFileRoute } from "@tanstack/react-router";
import { InterestForm } from "@/components/site/InterestForm";
import { Ornament } from "@/components/site/Ornament";
import { getDictionary } from "@/i18n";
import { useI18n } from "@/i18n/use-i18n";


export const Route = createFileRoute("/interest")({
  head: ({ match }) => {
    const t = getDictionary(match.context.locale);
    const title = `${t.interest.title} — Sweet Tallinn`;
    return {
    meta: [
      { title },
      { name: "description", content: t.interest.metaDescription },
      { property: "og:title", content: title },
      { property: "og:description", content: t.interest.metaDescription },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    };
  },
  component: InterestPage,
});

// Market research only: visitors say what they would like to see. Nothing is ordered or sold.
function InterestPage() {
  const { t } = useI18n();
  const i = t.interest;
  return (
    <div className="pt-20">
      <header className="mx-auto max-w-4xl px-5 pb-14 pt-16 text-center sm:px-8 sm:pt-24">
        <p className="eyebrow text-primary">{i.eyebrow}</p>
        <h1 className="mt-6 text-balance text-5xl leading-[1.05] sm:text-6xl">{i.title}</h1>
        <p className="mx-auto mt-6 max-w-2xl text-balance font-display text-2xl italic leading-snug text-primary sm:text-3xl">
          {i.subtitle}
        </p>
        <Ornament className="mt-10 text-foreground" />
        <p className="mx-auto mt-10 max-w-2xl text-lg leading-relaxed text-muted-foreground">
          {i.intro}
        </p>
        <aside
          aria-label={i.noticeLabel}
          className="mx-auto mt-10 max-w-2xl border border-brass/50 bg-card px-6 py-6 text-left sm:px-8"
        >
          <p className="eyebrow text-primary">{i.noticeLabel}</p>
          <p className="mt-3 leading-relaxed text-foreground/85">{i.notice}</p>
        </aside>
      </header>

      <div className="mx-auto max-w-7xl px-5 pb-24 sm:px-8 sm:pb-32">
        <InterestForm />
      </div>
    </div>
  );
}
