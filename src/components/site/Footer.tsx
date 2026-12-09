import { Link } from "@tanstack/react-router";
import { Instagram } from "lucide-react";
import { site } from "@/content/site";
import { lovable } from "@/integrations/lovable-client";
import { useI18n } from "@/i18n/use-i18n";
import { Logo } from "./Logo";

export function Footer() {
  const { data: session } = lovable.auth.useSession();
  const { t } = useI18n();
  return (
    <footer className="pattern-tile bg-chocolate pt-5 text-cream [--pattern-opacity:0.07]">
      <div aria-hidden className="frieze opacity-60" />
      <div className="mx-auto max-w-7xl px-5 py-16 sm:px-8 sm:py-20">
        <div className="grid gap-12 md:grid-cols-[1.4fr_1fr_1fr]">
          <div>
            <Logo className="items-start" />
            <p className="mt-6 max-w-xs text-sm leading-relaxed text-cream/70">
              {t.footer.tagline}
            </p>
          </div>
          <div>
            <p className="eyebrow text-brass">{t.footer.explore}</p>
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
                <Link to="/interest" className="link-underline pb-0.5">
                  {t.interest.title}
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
            <p className="eyebrow text-brass">{t.footer.connect}</p>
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
          <p className="mt-5 flex flex-wrap gap-x-6 gap-y-2">
            <span>
              © {new Date().getFullYear()} {site.name}. {t.footer.rights}
            </span>
            <Link to="/privacy" className="link-underline pb-0.5">
              {t.footer.privacy}
            </Link>
            {session ? (
              <Link to="/dashboard" className="link-underline pb-0.5">
                {t.footer.dashboard}
              </Link>
            ) : (
              <Link to="/sign-in" className="link-underline pb-0.5">
                {t.footer.ownerSignIn}
              </Link>
            )}
          </p>
        </div>
      </div>
    </footer>
  );
}
