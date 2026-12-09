import { createFileRoute, redirect, useRouter } from "@tanstack/react-router";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { lovable } from "@/integrations/lovable-client";
import { getDictionary } from "@/i18n";
import { useI18n } from "@/i18n/use-i18n";

export const Route = createFileRoute("/sign-in")({
  validateSearch: (
    search: Record<string, unknown>,
  ): { error?: string; error_description?: string } => {
    const error = search["error"];
    const description = search["error_description"];
    return {
      ...(typeof error === "string" && error ? { error } : {}),
      ...(typeof description === "string" && description ? { error_description: description } : {}),
    };
  },
  beforeLoad: ({ context }) => {
    if (context.session) throw redirect({ to: "/dashboard" });
  },
  head: ({ match }) => {
    const t = getDictionary(match.context.locale);
    return {
    meta: [
      { title: `${t.signIn.title} — Sweet Tallinn` },
      { name: "description", content: t.signIn.metaDescription },
      { name: "robots", content: "noindex" },
    ],
    };
  },
  component: SignInPage,
});

function SignInPage() {
  const { locale, t } = useI18n();
  const s = t.signIn;
  const search = Route.useSearch();
  const router = useRouter();
  const [failure, setFailure] = useState<string | null>(null);

  const options = {
    callbackURL: "/dashboard",
    errorCallbackURL: "/sign-in",
    locale,
  };

  // Called straight from the click, before any await, so the browser allows the sign-in window.
  function start(action: "signIn" | "signUp") {
    setFailure(null);
    void lovable.auth[action](options).then(async ({ error }) => {
      if (error) {
        setFailure(s.failed);
        return;
      }
      await router.invalidate();
      await router.navigate({ to: "/dashboard" });
    });
  }

  const message =
    failure ?? (search.error ? (search.error === "access_denied" ? s.denied : s.failed) : null);

  return (
    <div className="pt-20">
      <div className="mx-auto max-w-xl px-5 pb-28 pt-20 text-center sm:px-8 sm:pt-28">
        <h1 className="text-5xl leading-[1.05] sm:text-6xl">{s.title}</h1>
        <p className="mt-6 text-lg leading-relaxed text-muted-foreground">{s.intro}</p>
        {message ? (
          <div role="alert" className="mt-8 border border-destructive/40 px-5 py-4 text-left">
            <p className="font-medium text-destructive">{message}</p>
            {search.error_description ? (
              <p className="mt-1 text-sm text-muted-foreground">{search.error_description}</p>
            ) : null}
            <p className="mt-1 text-sm text-muted-foreground">{s.tryAgain}</p>
          </div>
        ) : null}
        <div className="mt-10 flex flex-wrap justify-center gap-4">
          <Button type="button" size="lg" onClick={() => start("signIn")}>
            {s.signIn}
          </Button>
          <Button type="button" size="lg" variant="outline" onClick={() => start("signUp")}>
            {s.signUp}
          </Button>
        </div>
      </div>
    </div>
  );
}
