import { Link } from "@tanstack/react-router";
import { Instagram } from "lucide-react";
import { site } from "@/content/site";
import { t } from "@/i18n";
import { Logo } from "./Logo";

export function Footer() {
  return (
    <footer className="bg-chocolate text-cream">
      <div className="mx-auto max-w-7xl px-5 py-16 sm:px-8 sm:py-20">
        <div className="grid gap-12 md:grid-cols-[1.4fr_1fr_1fr]">
          <div>
            <Logo className="items-start" />
            <p className="mt-6 max-w-xs text-sm leading-relaxed text-cream/70">
              {t.footer.tagline}
            </p>
          </div>
          <div>
            <p className="eyebrow text-pistachio">{t.footer.explore}</p>
            <ul className="mt-5 space-y-3 text-sm">
              <li>
                <Link to="/collection" className="link-underline pb-0.5">
                  {t.nav.collection}
                </Link>
              </li>
              <li>
                <Link to="/story" className="link-underline pb-0.5">
                  {t.nav.story}
                </Link>
              </li>
              <li>
                <Link to="/contact" className="link-underline pb-0.5">
                  {t.nav.contact}
                </Link>
              </li>
            </ul>
          </div>
          <div>
            <p className="eyebrow text-pistachio">{t.footer.connect}</p>
            <ul className="mt-5 space-y-3 text-sm">
              <li>
                <a
                  href={site.instagramUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2"
                >
                  <Instagram className="size-4" aria-hidden />
                  <span className="link-underline pb-0.5">@{site.instagramHandle}</span>
                </a>
              </li>
              <li className="text-cream/70">{site.location}</li>
            </ul>
          </div>
        </div>
        <div className="mt-14 border-t border-cream/15 pt-6 text-xs text-cream/55">
          <p className="max-w-2xl text-sm leading-relaxed text-cream/75">{t.footer.notice}</p>
          <p className="mt-5">
            © {new Date().getFullYear()} {site.name}. {t.footer.rights}
          </p>
        </div>
      </div>
    </footer>
  );
}
