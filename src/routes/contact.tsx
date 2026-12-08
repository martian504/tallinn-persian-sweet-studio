import { createFileRoute } from "@tanstack/react-router";
import { Instagram, MapPin } from "lucide-react";
import { OrderForm } from "@/components/site/OrderForm";
import { SectionHeading } from "@/components/site/SectionHeading";
import { Button } from "@/components/ui/button";
import { getProduct } from "@/content/products";
import { site } from "@/content/site";
import { loc, t } from "@/i18n";

const title = `${t.contact.title} — Sweet Tallinn`;

export const Route = createFileRoute("/contact")({
  // ?product=<slug> pre-selects a product in the form.
  validateSearch: (search: Record<string, unknown>): { product?: string } => {
    const product = search["product"];
    return typeof product === "string" && product ? { product } : {};
  },
  head: () => ({
    meta: [
      { title },
      { name: "description", content: t.contact.metaDescription },
      { property: "og:title", content: title },
      { property: "og:description", content: t.contact.metaDescription },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: ContactPage,
});

function ContactPage() {
  const c = t.contact;
  const { product: slug } = Route.useSearch();
  const selected = slug ? getProduct(slug) : undefined;

  return (
    <div className="pt-20">
      <div className="mx-auto grid max-w-7xl gap-14 px-5 pb-24 pt-16 sm:px-8 sm:pt-24 lg:grid-cols-[1fr_1.15fr] lg:gap-24">
        <div>
          <SectionHeading as="h1" align="left" eyebrow={c.eyebrow} title={c.heading}>
            {c.intro}
          </SectionHeading>

          <div className="mt-12 bg-primary p-8 text-primary-foreground sm:p-10">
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
              <a href={site.instagramDmUrl} target="_blank" rel="noreferrer">
                <Instagram aria-hidden />
                {t.common.orderViaInstagram}
              </a>
            </Button>
          </div>

          <p className="mt-8 flex items-center gap-3 text-muted-foreground">
            <MapPin className="size-4 shrink-0 text-primary" aria-hidden />
            <span>
              <span className="sr-only">{c.location}: </span>
              {site.location}
            </span>
          </p>
        </div>

        <section aria-labelledby="order-form-title" className="lg:pt-10">
          <h2 id="order-form-title" className="text-4xl">
            {c.formTitle}
          </h2>
          <div className="mt-10">
            <OrderForm {...(selected ? { initialProduct: loc(selected.name) } : {})} />
          </div>
        </section>
      </div>
    </div>
  );
}
