import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { createFileRoute, redirect, useRouter } from "@tanstack/react-router";
import { useServerFn } from "@tanstack/react-start";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { products } from "@/content/products";
import { lovable } from "@/integrations/lovable-client";
import { getDictionary, locales } from "@/i18n";
import { useI18n } from "@/i18n/use-i18n";
import { getDashboard, removeWaitlistEntry } from "@/lib/dashboard.functions";
import { frequencyIds, locationIds, priceRangeIds } from "@/lib/interest.schema";

export const Route = createFileRoute("/dashboard")({
  // The page needs a signed-in account; the results themselves are checked again on the server.
  beforeLoad: ({ context }) => {
    if (!context.session) throw redirect({ to: "/sign-in" });
  },
  head: ({ match }) => ({
    meta: [
      { title: `${getDictionary(match.context.locale).dashboard.title} — Sweet Tallinn` },
      { name: "robots", content: "noindex" },
    ],
  }),
  component: DashboardPage,
});

function Bars({ rows }: { rows: { label: string; count: number }[] }) {
  const max = Math.max(1, ...rows.map((r) => r.count));
  return (
    <ol className="space-y-4">
      {rows.map((row) => (
        <li key={row.label}>
          <div className="grid grid-cols-[minmax(0,1fr)_auto] items-baseline gap-4">
            <span className="min-w-0">{row.label}</span>
            <span className="shrink-0 font-display text-2xl tabular-nums">{row.count}</span>
          </div>
          <div className="mt-2 h-1.5 bg-secondary">
            <div className="h-full bg-primary" style={{ width: `${(row.count / max) * 100}%` }} />
          </div>
        </li>
      ))}
    </ol>
  );
}

function Panel({
  title,
  note,
  children,
}: {
  title: string;
  note?: string;
  children: React.ReactNode;
}) {
  return (
    <section className="border border-border bg-card p-6 sm:p-8">
      <h2 className="text-3xl">{title}</h2>
      {note ? <p className="mt-2 text-sm text-muted-foreground">{note}</p> : null}
      <div className="mt-7">{children}</div>
    </section>
  );
}

function Distribution<T extends string>({
  title,
  ids,
  labels,
  counts,
}: {
  title: string;
  ids: readonly T[];
  labels: Record<T, string>;
  counts: Record<string, number>;
}) {
  const d = useI18n().t.dashboard;
  const rows = ids.map((id) => ({ label: labels[id], count: counts[id] ?? 0 }));
  const any = rows.some((r) => r.count > 0);
  return (
    <Panel title={title}>
      {any ? <Bars rows={rows} /> : <p className="text-muted-foreground">{d.noAnswers}</p>}
    </Panel>
  );
}

function AccountBar() {
  const { locale, t } = useI18n();
  const d = t.dashboard;
  const { data: session } = lovable.auth.useSession();
  const router = useRouter();
  const [problem, setProblem] = useState<string | null>(null);
  const user = session?.user;
  return (
    <div className="mt-8 flex flex-wrap items-center justify-center gap-x-6 gap-y-3 border-y border-border py-4 text-sm">
      <span className="min-w-0 truncate text-muted-foreground">
        {d.signedInAs} <span className="text-foreground">{user?.name ?? user?.email ?? "—"}</span>
      </span>
      <button
        type="button"
        className="eyebrow link-underline pb-1"
        onClick={() => {
          setProblem(null);
          const { error } = lovable.auth.openAccount({ locale });
          if (error) setProblem(d.error);
        }}
      >
        {d.account}
      </button>
      <button
        type="button"
        className="eyebrow link-underline pb-1"
        onClick={() => {
          setProblem(null);
          void lovable.auth.signOut({ callbackURL: "/" }).then(async ({ error }) => {
            if (error) {
              setProblem(d.error);
              return;
            }
            await router.invalidate();
          });
        }}
      >
        {d.signOut}
      </button>
      {problem ? (
        <span role="alert" className="text-destructive">
          {problem}
        </span>
      ) : null}
    </div>
  );
}

function DashboardPage() {
  const { locale, loc, t } = useI18n();
  const d = t.dashboard;
  const fetchDashboard = useServerFn(getDashboard);
  const remove = useServerFn(removeWaitlistEntry);
  const queryClient = useQueryClient();
  const query = useQuery({ queryKey: ["dashboard"], queryFn: () => fetchDashboard() });
  const removal = useMutation({
    mutationFn: (id: string) => remove({ data: { id } }),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ["dashboard"] }),
  });
  const data = query.data;

  return (
    <div className="pt-20">
      <div className="mx-auto max-w-6xl px-5 pb-24 pt-16 sm:px-8 sm:pt-20">
        <header className="text-center">
          <h1 className="text-5xl leading-[1.05] sm:text-6xl">{d.title}</h1>
          <p className="mt-5 text-lg text-muted-foreground">{d.intro}</p>
          <AccountBar />
        </header>

        {query.isPending ? (
          <p className="mt-16 text-center text-muted-foreground">{d.loading}</p>
        ) : query.isError || !data ? (
          <div role="alert" className="mt-16 text-center">
            <p className="text-destructive">{d.error}</p>
            <Button
              type="button"
              variant="outline"
              className="mt-6"
              onClick={() => query.refetch()}
            >
              {d.retry}
            </Button>
          </div>
        ) : !data.authorized ? (
          <div className="mx-auto mt-16 max-w-xl border border-border bg-card px-6 py-12 text-center sm:px-12">
            <h2 className="text-3xl sm:text-4xl">{d.noAccessTitle}</h2>
            <p className="mt-5 leading-relaxed text-muted-foreground">{d.noAccessBody}</p>
            <p className="mt-6 break-all text-sm text-muted-foreground">
              {d.accountId}: <span className="text-foreground">{data.userId}</span>
            </p>
          </div>
        ) : (
          <>
            <dl className="mt-14 grid grid-cols-2 gap-px border border-border bg-border lg:grid-cols-5">
              {[
                { label: d.stats.visitors, value: String(data.visits) },
                { label: d.stats.submissions, value: String(data.submissions) },
                {
                  label: d.stats.conversion,
                  value:
                    data.visits > 0
                      ? `${Math.round((data.submissions / data.visits) * 100)}%`
                      : "—",
                },
                { label: d.stats.surveys, value: String(data.surveys) },
                { label: d.stats.waitlist, value: String(data.waitlistCount) },
              ].map((stat) => (
                <div
                  key={stat.label}
                  className="bg-card px-5 py-7 text-center last:col-span-2 lg:last:col-span-1"
                >
                  <dt className="eyebrow text-muted-foreground">{stat.label}</dt>
                  <dd className="mt-3 font-display text-5xl tabular-nums">{stat.value}</dd>
                </div>
              ))}
            </dl>
            <p className="mt-3 text-center text-sm text-muted-foreground">{d.visitorsNote}</p>

            {data.submissions === 0 ? (
              <p className="mx-auto mt-14 max-w-xl text-center text-lg text-muted-foreground">
                {d.empty}
              </p>
            ) : (
              <div className="mt-14 grid gap-8 lg:grid-cols-2">
                <div className="lg:row-span-3">
                  <Panel title={d.products} note={d.productsNote}>
                    <Bars
                      rows={products
                        .map((p) => ({ label: loc(p.name), count: data.products[p.slug] ?? 0 }))
                        .sort((a, b) => b.count - a.count)}
                    />
                  </Panel>
                </div>
                <Distribution
                  title={d.frequency}
                  ids={frequencyIds}
                  labels={t.interest.questions.frequency.options}
                  counts={data.frequency}
                />
                <Distribution
                  title={d.priceRange}
                  ids={priceRangeIds}
                  labels={t.interest.questions.priceRange.options}
                  counts={data.priceRange}
                />
                <Distribution
                  title={d.location}
                  ids={locationIds}
                  labels={t.interest.questions.location.options}
                  counts={data.location}
                />
              </div>
            )}

            <div className="mt-8">
              <Panel title={d.waitlistTitle} note={d.waitlistNote}>
                {data.waitlist.length === 0 ? (
                  <p className="text-muted-foreground">{d.waitlistEmpty}</p>
                ) : (
                  <ul className="divide-y divide-border">
                    {data.waitlist.map((entry) => (
                      <li
                        key={entry.id}
                        className="grid grid-cols-[minmax(0,1fr)_auto] items-center gap-4 py-3"
                      >
                        <span className="min-w-0">
                          <span className="block truncate">{entry.email}</span>
                          <span className="text-sm text-muted-foreground">
                            {new Date(entry.createdAt).toLocaleDateString(locales[locale].dateLocale, {
                              day: "numeric",
                              month: "short",
                              year: "numeric",
                              timeZone: "UTC",
                            })}
                          </span>
                        </span>
                        <Button
                          type="button"
                          variant="outline"
                          size="sm"
                          className="shrink-0"
                          disabled={removal.isPending}
                          aria-label={`${d.remove} ${entry.email}`}
                          onClick={() => removal.mutate(entry.id)}
                        >
                          {d.remove}
                        </Button>
                      </li>
                    ))}
                  </ul>
                )}
                {removal.isError ? (
                  <p role="alert" className="mt-4 text-sm text-destructive">
                    {d.removeError}
                  </p>
                ) : null}
              </Panel>
            </div>
            <p className="mt-8 text-center text-sm text-muted-foreground">
              {d.retention.replace("{months}", String(data.retentionMonths))}
            </p>
          </>
        )}
      </div>
    </div>
  );
}
