import { Link, useLocation } from "@tanstack/react-router";
import { Instagram, Menu, X } from "lucide-react";
import { useEffect, useState } from "react";
import { site } from "@/content/site";
import { t } from "@/i18n";
import { cn } from "@/lib/utils";
import { Logo } from "./Logo";

const links = [
  { to: "/collection", label: t.nav.collection },
  { to: "/story", label: t.nav.story },
  { to: "/interest", label: t.nav.interest },
  { to: "/contact", label: t.nav.contact },
] as const;

export function Header() {
  const { pathname } = useLocation();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => setOpen(false), [pathname]);

  // On the home page the header floats over the opening section until the visitor scrolls.
  const overlay = pathname === "/" && !scrolled && !open;

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-50 transition-colors duration-500",
        overlay
          ? "bg-transparent text-foreground"
          : "border-b border-border/70 bg-background/90 text-foreground backdrop-blur-md",
      )}
    >
      <div className="mx-auto grid h-20 max-w-7xl grid-cols-[1fr_auto_1fr] items-center gap-x-4 px-5 sm:px-8">
        <nav
          className="hidden items-center gap-5 whitespace-nowrap lg:flex xl:gap-9"
          aria-label="Main"
        >
          {links.map((l) => (
            <Link
              key={l.to}
              to={l.to}
              className="eyebrow link-underline pb-1 leading-none lg:tracking-[0.2em] xl:tracking-[0.28em]"
              activeProps={{ className: "bg-[length:100%_1px]" }}
            >
              {l.label}
            </Link>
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

        <Link to="/" aria-label={`${site.name} — ${t.nav.home}`} className="justify-self-center">
          <Logo className="[&>span:first-child]:text-xl xl:[&>span:first-child]:text-2xl" />
        </Link>

        <div className="flex items-center justify-end gap-6">
          <a
            href={site.instagramUrl}
            target="_blank"
            rel="noreferrer"
            className="group eyebrow inline-flex items-center gap-2 whitespace-nowrap leading-none"
            aria-label={`Instagram @${site.instagramHandle}`}
          >
            <Instagram className="size-[1.125rem]" aria-hidden />
            <span className="hidden border-b border-transparent pb-1 transition-colors group-hover:border-current sm:inline">
              {site.instagramHandle}
            </span>
          </a>
        </div>
      </div>

      {open ? (
        <nav
          className="border-t border-border bg-background px-5 pb-8 pt-4 lg:hidden"
          aria-label="Mobile"
        >
          <ul className="flex flex-col">
            {[{ to: "/", label: t.nav.home } as const, ...links].map((l) => (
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
