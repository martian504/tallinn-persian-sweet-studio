import { Instagram } from "lucide-react";
import insta1 from "@/assets/instagram/insta-1.jpg.asset.json";
import insta2 from "@/assets/instagram/insta-2.jpg.asset.json";
import insta3 from "@/assets/instagram/insta-3.jpg.asset.json";
import insta4 from "@/assets/instagram/insta-4.jpg.asset.json";
import insta5 from "@/assets/instagram/insta-5.jpg.asset.json";
import insta6 from "@/assets/instagram/insta-6.jpg.asset.json";
import { Button } from "@/components/ui/button";
import { site } from "@/content/site";
import { useI18n } from "@/i18n/use-i18n";
import { Reveal } from "./Reveal";
import { SectionHeading } from "./SectionHeading";

const tiles = [insta1, insta2, insta3, insta4, insta5, insta6];

export function InstagramSection() {
  const { t } = useI18n();
  return (
    <section className="bg-secondary py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <Reveal>
          <SectionHeading eyebrow={t.instagram.eyebrow} title={t.instagram.title}>
            {t.instagram.body}
          </SectionHeading>
          <p className="mt-4 text-center">
            <a
              href={site.instagramUrl}
              target="_blank"
              rel="noreferrer"
              className="font-display text-2xl italic text-primary link-underline"
            >
              @{site.instagramHandle}
            </a>
          </p>
        </Reveal>
        <Reveal className="mt-12 grid grid-cols-2 gap-2 sm:grid-cols-3 sm:gap-3 lg:grid-cols-6">
          {tiles.map((tile, i) => (
            <a
              key={tile.asset_id}
              href={site.instagramUrl}
              target="_blank"
              rel="noreferrer"
              aria-label={`${t.common.followOnInstagram} — ${i + 1}`}
              className="group relative block aspect-square overflow-hidden bg-muted"
            >
              <img
                src={tile.url}
                alt=""
                loading="lazy"
                width={640}
                height={640}
                className="size-full object-cover transition-transform duration-[1200ms] ease-out group-hover:scale-105 motion-reduce:transition-none"
              />
              <span className="absolute inset-0 flex items-center justify-center bg-chocolate/0 text-background opacity-0 transition duration-500 group-hover:bg-chocolate/35 group-hover:opacity-100 group-focus-visible:bg-chocolate/35 group-focus-visible:opacity-100">
                <Instagram className="size-6" aria-hidden />
              </span>
            </a>
          ))}
        </Reveal>
        <div className="mt-12 text-center">
          <Button asChild variant="outline" size="lg">
            <a href={site.instagramUrl} target="_blank" rel="noreferrer">
              <Instagram aria-hidden />
              {t.common.followOnInstagram}
            </a>
          </Button>
        </div>
      </div>
    </section>
  );
}
