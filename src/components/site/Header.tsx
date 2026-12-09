import { Link, useLocation } from "@tanstack/react-router";
import { Menu, X } from "lucide-react";
import { useEffect, useState } from "react";
import { site } from "@/content/site";
import { readStoredLocale } from "@/i18n";
import { useI18n } from "@/i18n/use-i18n";
import { cn } from "@/lib/utils";
import { LanguageSwitcher } from "./LanguageSwitcher";
import { Logo } from "./Logo";

type To = "/collection" | "/story" | "/interest" | "/contact";

const navClass = "hidden items-center gap-8 whitespace-nowrap lg:flex xl:gap-12";

function NavLink({ to, label }: { to: To; label: string }) {
  return (
    <Link
      to={to}
      className="eyebrow link-underline pb-1 leading-none lg:tracking-[0.2em] xl:tracking-[0.28em]"
      activeProps={{ className: "bg-[length:100%_1px]" }}
    >
      {label}
    </Link>
  );
}

export function Header() {
  const { pathname } = useLocation();
  const { t, locale, setLocale } = useI18n();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  // The brand name sits in the exact centre, with two links on each side of it.
  const leftLinks: { to: To; label: string }[] = [
    { to: "/collection", label: t.nav.collection },
    { to: "/story", label: t.nav.story },
  ];
  const rightLinks: { to: To; label: string }[] = [
    { to: "/interest", label: t.nav.interest },
    { to: "/contact", label: t.nav.contact },
  ];

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => setOpen(false), [pathname]);

  // If the server could not read the saved language (some browsers withhold the cookie
  // inside an embedded preview), apply the choice kept in the browser.
  useEffect(() => {
    const stored = readStoredLocale();
    if (stored && stored !== locale) setLocale(stored);
  }, [locale, setLocale]);

  // On the home page the header floats over the opening section until the visitor scrolls.
  const overlay = pathname === "/" && !scrolled && !open;

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-50 transition-colors duration-500",
        overlay
          ? "bg-transparent text-foreground"
          : "border-b border-brass/30 bg-background/90 text-foreground backdrop-blur-md",
      )}
    >
      <div className="mx-auto grid h-20 max-w-7xl grid-cols-[1fr_auto_1fr] items-center gap-x-6 px-5 sm:px-8 xl:gap-x-14">
        <div className="flex items-center lg:justify-end">
          <nav className={navClass} aria-label={t.nav.main}>
            {leftLinks.map((l) => (
              <NavLink key={l.to} to={l.to} label={l.label} />
            ))}
          </nav>
          <button
            type="button"
            className="-ml-2 inline-flex size-10 items-center justify-center lg:hidden"
            aria-label={open ? t.nav.closeMenu : t.nav.openMenu}
            aria-expanded={open}
            onClick={() => setOpen((v) => !v)}
          >
            {open ? <X className="size-5" /> : <Menu className="size-5" />}
          </button>
        </div>

        <Link to="/" aria-label={`${site.name} — ${t.nav.home}`} className="justify-self-center">
          <Logo className="[&>span:first-child]:text-xl xl:[&>span:first-child]:text-2xl" />
        </Link>

        <div className="flex items-center justify-end gap-x-6 lg:justify-between">
          <nav className={navClass} aria-label={t.nav.more}>
            {rightLinks.map((l) => (
              <NavLink key={l.to} to={l.to} label={l.label} />
            ))}
          </nav>
          <LanguageSwitcher />
        </div>
      </div>

      {open ? (
        <nav
          className="border-t border-border bg-background px-5 pb-8 pt-4 lg:hidden"
          aria-label={t.nav.mobile}
        >
          <ul className="flex flex-col">
            {[{ to: "/" as const, label: t.nav.home }, ...leftLinks, ...rightLinks].map((l) => (
              <li key={l.to} className="border-b border-border/70">
                <Link to={l.to} className="block py-4 font-display text-2xl">
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      ) : null}
    </header>
  );
}
