import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import {
  Outlet,
  Link,
  createRootRouteWithContext,
  useRouter,
  useRouterState,
  HeadContent,
  Scripts,
  type ErrorComponentProps,
} from "@tanstack/react-router";
import { AuthSessionProvider } from "@lovable.dev/lovable-auth-js";
import { createServerFn } from "@tanstack/react-start";
import { useEffect, type ReactNode } from "react";

import appCss from "../styles.css?url";
import { reportLovableError } from "../lib/lovable-error-reporting";
import { Footer } from "@/components/site/Footer";
import { Header } from "@/components/site/Header";
import { lovable } from "@/integrations/lovable-client";
import {
  defaultLocale,
  getDictionary,
  localeFromCookieHeader,
  locales,
  readStoredLocale,
  toLocale,
  type Locale,
} from "@/i18n";
import { useI18n } from "@/i18n/use-i18n";

// Reads who is signed in (only the site administrator ever is). Never returns the session token.
const getClientSessionFn = createServerFn({ method: "GET" }).handler(async () => {
  const { getRequest, setResponseHeader } = await import("@tanstack/react-start/server");
  const { lovable: lovableServer } = await import("@/integrations/lovable.server");
  setResponseHeader("Cache-Control", "private, no-store");
  const request = getRequest();
  return request ? lovableServer.auth.getClientSession({ request }) : null;
});

// The language the visitor picked, read from the cookie so the first render is already right.
const getLocaleFn = createServerFn({ method: "GET" }).handler(async (): Promise<Locale> => {
  const { getRequest } = await import("@tanstack/react-start/server");
  return localeFromCookieHeader(getRequest()?.headers.get("cookie")) ?? defaultLocale;
});

async function resolveLocale(): Promise<Locale> {
  if (typeof document !== "undefined") return readStoredLocale() ?? defaultLocale;
  return getLocaleFn().catch(() => defaultLocale);
}

function NotFoundComponent() {
  const e = useI18n().t.errors;
  return (
    <div className="flex min-h-screen items-center justify-center bg-background px-4">
      <div className="max-w-md text-center">
        <h1 className="text-7xl text-foreground">404</h1>
        <h2 className="mt-4 text-xl font-semibold text-foreground">{e.notFoundTitle}</h2>
        <p className="mt-2 text-sm text-muted-foreground">
          {e.notFoundBody}
        </p>
        <div className="mt-6">
          <Link
            to="/"
            className="inline-flex items-center justify-center rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90"
          >
            {e.home}
          </Link>
        </div>
      </div>
    </div>
  );
}

function ErrorComponent({ error, reset }: ErrorComponentProps) {
  console.error(error);
  const router = useRouter();
  const e = useI18n().t.errors;
  useEffect(() => {
    reportLovableError(error, { boundary: "tanstack_root_error_component" });
  }, [error]);

  return (
    <div className="flex min-h-screen items-center justify-center bg-background px-4">
      <div className="max-w-md text-center">
        <h1 className="text-xl font-semibold tracking-tight text-foreground">
          {e.failedTitle}
        </h1>
        <p className="mt-2 text-sm text-muted-foreground">
          {e.failedBody}
        </p>
        <div className="mt-6 flex flex-wrap justify-center gap-2">
          <button
            onClick={() => {
              router.invalidate();
              reset();
            }}
            className="inline-flex items-center justify-center rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90"
          >
            {e.retry}
          </button>
          <a
            href="/"
            className="inline-flex items-center justify-center rounded-md border border-input bg-background px-4 py-2 text-sm font-medium text-foreground transition-colors hover:bg-accent"
          >
            {e.home}
          </a>
        </div>
      </div>
    </div>
  );
}

export const Route = createRootRouteWithContext<{ queryClient: QueryClient }>()({
  headers: () => ({ "Cache-Control": "private, no-store" }),
  // A failed read falls back to signed out, so public pages still render.
  beforeLoad: async () => {
    const [session, locale] = await Promise.all([
      getClientSessionFn().catch((error) => {
        console.error("Failed to load the session", error);
        return null;
      }),
      resolveLocale(),
    ]);
    return { session, locale };
  },
  head: ({ match }) => {
    const t = getDictionary(match.context.locale);
    return {
    // Replace these placeholders with the app's name and description when first building the app.
    // Each content route, / included, must still set its own head(). Never add og:image or
    // twitter:image here: every page without its own would inherit the root's preview image.
    meta: [
      { charSet: "utf-8" },
      { name: "viewport", content: "width=device-width, initial-scale=1" },
      { title: t.meta.siteTitle },
      { name: "description", content: t.meta.siteDescription },
      { name: "author", content: "Sweet Tallinn" },
      { property: "og:title", content: t.meta.siteTitle },
      { property: "og:description", content: t.meta.siteDescription },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [
      {
        rel: "stylesheet",
        href: appCss,
      },
      { rel: "icon", href: "/favicon.png", type: "image/png" },
      { rel: "preconnect", href: "https://fonts.googleapis.com" },
      { rel: "preconnect", href: "https://fonts.gstatic.com", crossOrigin: "anonymous" },
      {
        rel: "stylesheet",
        href: "https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,400;0,500;0,600;1,400&family=Jost:wght@300;400;500&display=swap",
      },
    ],
    };
  },
  shellComponent: RootShell,
  component: RootComponent,
  notFoundComponent: NotFoundComponent,
  errorComponent: ErrorComponent,
});

function RootShell({ children }: { children: ReactNode }) {
  const locale = useRouterState({
    select: (state) =>
      toLocale((state.matches[0]?.context as { locale?: unknown } | undefined)?.locale),
  });
  return (
    <html lang={locale} dir={locales[locale].dir}>
      <head>
        <HeadContent />
      </head>
      <body>
        {children}
        <Scripts />
      </body>
    </html>
  );
}

function RootComponent() {
  const { queryClient, session } = Route.useRouteContext();

  return (
    <QueryClientProvider client={queryClient}>
      {/* Required: nested routes render here. Removing <Outlet /> breaks all child routes. */}
      <AuthSessionProvider client={lovable.auth} session={session}>
        <div className="flex min-h-screen flex-col">
          <Header />
          <main className="flex-1">
            <Outlet />
          </main>
          <Footer />
        </div>
      </AuthSessionProvider>
    </QueryClientProvider>
  );
}
