import { useMutation } from "@tanstack/react-query";
import { Link } from "@tanstack/react-router";
import { useServerFn } from "@tanstack/react-start";
import { Check } from "lucide-react";
import { useEffect, useId, useRef, useState, type FormEvent } from "react";
import { Button } from "@/components/ui/button";
import { products } from "@/content/products";
import { useI18n } from "@/i18n/use-i18n";
import { joinWaitlist, recordInterestVisit, submitInterest } from "@/lib/interest.functions";
import { frequencyIds, locationIds, priceRangeIds, waitlistSchema } from "@/lib/interest.schema";
import { cn } from "@/lib/utils";
import { ProductPhoto } from "./ProductPhoto";

const SUBMITTED_KEY = "sweet-tallinn-interest-shared";
const VISIT_KEY = "sweet-tallinn-interest-visit";

type Answers = {
  frequency?: (typeof frequencyIds)[number];
  priceRange?: (typeof priceRangeIds)[number];
  location?: (typeof locationIds)[number];
};

function Question<T extends string>({
  label,
  ids,
  labels,
  value,
  onChange,
}: {
  label: string;
  ids: readonly T[];
  labels: Record<T, string>;
  value: T | undefined;
  onChange: (value: T) => void;
}) {
  const name = useId();
  return (
    <fieldset className="border-t border-border py-8">
      <legend className="float-left w-full font-display text-2xl leading-snug sm:text-3xl">
        {label}
      </legend>
      <div className="clear-both flex flex-wrap gap-3 pt-5">
        {ids.map((id) => (
          <label
            key={id}
            className={cn(
              "cursor-pointer border px-4 py-2.5 text-sm transition-colors has-focus-visible:ring-2 has-focus-visible:ring-ring",
              value === id
                ? "border-primary bg-primary text-primary-foreground"
                : "border-foreground/25 hover:border-foreground/60",
            )}
          >
            <input
              type="radio"
              name={name}
              value={id}
              checked={value === id}
              onChange={() => onChange(id)}
              className="sr-only"
            />
            {labels[id]}
          </label>
        ))}
      </div>
    </fieldset>
  );
}

function StepHeading({ step, title, hint }: { step: string; title: string; hint: string }) {
  return (
    <div className="max-w-2xl">
      <p className="eyebrow text-primary">{step}</p>
      <h2 className="mt-4 text-balance text-4xl leading-tight sm:text-5xl">{title}</h2>
      <p className="mt-4 text-muted-foreground sm:text-lg">{hint}</p>
    </div>
  );
}

export function InterestForm() {
  const { loc, t } = useI18n();
  const i = t.interest;
  const [selected, setSelected] = useState<string[]>([]);
  const [answers, setAnswers] = useState<Answers>({});
  const [shared, setShared] = useState(false);
  const [needSelection, setNeedSelection] = useState(false);
  const [trap, setTrap] = useState("");
  // One key per attempt, so a double click or a retry saves a single row.
  const submissionKey = useRef<string | null>(null);

  const send = useServerFn(submitInterest);
  const visit = useServerFn(recordInterestVisit);

  useEffect(() => {
    if (window.localStorage.getItem(SUBMITTED_KEY)) setShared(true);
    // Count this visit once per browser session.
    if (!window.sessionStorage.getItem(VISIT_KEY)) {
      window.sessionStorage.setItem(VISIT_KEY, "1");
      visit().catch(() => undefined);
    }
  }, [visit]);

  const mutation = useMutation({
    mutationFn: () => {
      submissionKey.current ??= crypto.randomUUID();
      return send({
        data: {
          submissionKey: submissionKey.current,
          products: selected,
          ...answers,
          website: trap,
        },
      });
    },
    onSuccess: () => {
      window.localStorage.setItem(SUBMITTED_KEY, "1");
      setShared(true);
    },
  });

  function toggle(slug: string) {
    setNeedSelection(false);
    setSelected((list) => (list.includes(slug) ? list.filter((s) => s !== slug) : [...list, slug]));
  }

  function onSubmit(event: FormEvent) {
    event.preventDefault();
    if (mutation.isPending) return;
    if (selected.length === 0) {
      setNeedSelection(true);
      return;
    }
    mutation.mutate();
  }

  function startAgain() {
    window.localStorage.removeItem(SUBMITTED_KEY);
    submissionKey.current = null;
    setSelected([]);
    setAnswers({});
    mutation.reset();
    setShared(false);
  }

  const count =
    selected.length === 0
      ? i.selectedNone
      : selected.length === 1
        ? i.selectedOne
        : i.selectedMany.replace("{count}", String(selected.length));

  return (
    <div>
      {shared ? (
        <section
          role="status"
          className="mx-auto max-w-3xl border border-border bg-card px-6 py-14 text-center sm:px-14"
        >
          <span className="mx-auto flex size-12 items-center justify-center rounded-full bg-accent text-olive">
            <Check className="size-5" aria-hidden />
          </span>
          <h2 className="mt-6 text-balance text-4xl sm:text-5xl">{i.successTitle}</h2>
          <p className="mx-auto mt-5 max-w-xl text-lg leading-relaxed text-muted-foreground">
            {i.successBody}
          </p>
          <Button type="button" variant="outline" className="mt-8" onClick={startAgain}>
            {i.again}
          </Button>
        </section>
      ) : (
        <form onSubmit={onSubmit} noValidate>
          <StepHeading step={`01 · ${i.step1}`} title={i.wishlistTitle} hint={i.wishlistHint} />
          <ul className="mt-12 grid grid-cols-2 gap-x-5 gap-y-12 sm:gap-x-8 lg:grid-cols-3 xl:grid-cols-4">
            {products.map((p) => {
              const on = selected.includes(p.slug);
              return (
                <li key={p.slug} className="flex flex-col">
                  <div
                    className={cn(
                      "relative bg-muted",
                      on && "ring-2 ring-primary ring-offset-4 ring-offset-background",
                    )}
                  >
                    <ProductPhoto product={p} />
                  </div>
                  <h3 className="mt-5 flex-1 text-balance text-center text-xl leading-snug sm:text-2xl">
                    {loc(p.name)}
                  </h3>
                  <Button
                    type="button"
                    variant={on ? "default" : "outline"}
                    aria-pressed={on}
                    aria-label={`${i.add} — ${loc(p.name)}`}
                    onClick={() => toggle(p.slug)}
                    className="mt-4 h-auto min-h-11 w-full whitespace-normal px-3 py-2.5 text-center"
                  >
                    {on ? <Check aria-hidden /> : null}
                    {on ? i.added : i.add}
                  </Button>
                </li>
              );
            })}
          </ul>
          <p
            aria-live="polite"
            className="mt-10 text-center font-display text-2xl italic text-primary"
          >
            {count}
          </p>

          <div className="mx-auto mt-20 max-w-3xl sm:mt-28">
            <StepHeading step={`02 · ${i.step2}`} title={i.surveyTitle} hint={i.surveyHint} />
            <div className="mt-10">
              <Question
                label={i.questions.frequency.label}
                ids={frequencyIds}
                labels={i.questions.frequency.options}
                value={answers.frequency}
                onChange={(frequency) => setAnswers((a) => ({ ...a, frequency }))}
              />
              <Question
                label={i.questions.priceRange.label}
                ids={priceRangeIds}
                labels={i.questions.priceRange.options}
                value={answers.priceRange}
                onChange={(priceRange) => setAnswers((a) => ({ ...a, priceRange }))}
              />
              <Question
                label={i.questions.location.label}
                ids={locationIds}
                labels={i.questions.location.options}
                value={answers.location}
                onChange={(location) => setAnswers((a) => ({ ...a, location }))}
              />
            </div>

            {/* Hidden from people; automated senders fill it in and are ignored. */}
            <div aria-hidden className="hidden">
              <label>
                Website
                <input
                  tabIndex={-1}
                  autoComplete="off"
                  value={trap}
                  onChange={(e) => setTrap(e.target.value)}
                />
              </label>
            </div>

            <div className="border-t border-border pt-10 text-center">
              <Button type="submit" size="lg" disabled={mutation.isPending}>
                {mutation.isPending ? i.submitting : i.submit}
              </Button>
              <p role="alert" className="mt-4 min-h-6 text-sm text-destructive">
                {needSelection ? i.needSelection : mutation.isError ? i.error : null}
              </p>
            </div>
          </div>
        </form>
      )}

      <WaitlistForm />
    </div>
  );
}

function WaitlistForm() {
  const { locale, t } = useI18n();
  const w = t.interest.waitlist;
  const [email, setEmail] = useState("");
  const [consent, setConsent] = useState(false);
  const [trap, setTrap] = useState("");
  const [problem, setProblem] = useState<string | null>(null);
  const emailId = useId();
  const consentId = useId();
  const join = useServerFn(joinWaitlist);

  const mutation = useMutation({
    mutationFn: (data: { email: string; consent: true; website: string }) =>
      // The language is sent so the consent wording saved is the one this visitor read.
      join({ data: { ...data, locale } }),
  });

  function onSubmit(event: FormEvent) {
    event.preventDefault();
    if (mutation.isPending) return;
    mutation.reset();
    if (!waitlistSchema.shape.email.safeParse(email).success) {
      setProblem(w.invalidEmail);
      return;
    }
    if (!consent) {
      setProblem(w.needConsent);
      return;
    }
    setProblem(null);
    mutation.mutate({ email, consent: true, website: trap });
  }

  return (
    <section className="mx-auto mt-20 max-w-3xl bg-secondary px-6 py-12 sm:mt-28 sm:px-12 sm:py-14">
      <p className="eyebrow text-primary">{w.step}</p>
      <h2 className="mt-4 text-balance text-3xl leading-tight sm:text-4xl">{w.title}</h2>
      <p className="mt-4 text-muted-foreground">{w.hint}</p>

      {mutation.isSuccess ? (
        <p role="status" className="mt-8 flex items-start gap-3 text-lg text-olive">
          <Check className="mt-1 size-5 shrink-0" aria-hidden />
          {w.success}
        </p>
      ) : (
        <form onSubmit={onSubmit} noValidate className="mt-8">
          <label htmlFor={emailId} className="eyebrow block text-foreground/80">
            {w.emailLabel}
          </label>
          <input
            id={emailId}
            type="email"
            inputMode="email"
            autoComplete="email"
            maxLength={255}
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder={w.emailPlaceholder}
            className="mt-3 h-12 w-full border border-foreground/25 bg-background px-4 text-base outline-hidden transition-colors placeholder:text-muted-foreground/70 focus-visible:border-primary focus-visible:ring-2 focus-visible:ring-ring"
          />
          <div className="mt-6 grid grid-cols-[auto_minmax(0,1fr)] items-start gap-3">
            <input
              id={consentId}
              type="checkbox"
              checked={consent}
              onChange={(e) => setConsent(e.target.checked)}
              className="mt-1 size-5 shrink-0 accent-primary"
            />
            <label htmlFor={consentId} className="text-sm leading-relaxed text-foreground/85">
              {w.consent}
            </label>
          </div>
          <div aria-hidden className="hidden">
            <label>
              Website
              <input
                tabIndex={-1}
                autoComplete="off"
                value={trap}
                onChange={(e) => setTrap(e.target.value)}
              />
            </label>
          </div>
          <Button type="submit" size="lg" className="mt-8" disabled={mutation.isPending}>
            {mutation.isPending ? w.submitting : w.submit}
          </Button>
          <p role="alert" className="mt-4 min-h-6 text-sm text-destructive">
            {problem ?? (mutation.isError ? w.error : null)}
          </p>
        </form>
      )}

      <p className="mt-6 text-sm text-muted-foreground">
        {t.interest.privacyLead}{" "}
        <Link to="/privacy" className="text-primary underline underline-offset-4">
          {t.privacy.title}
        </Link>
        .
      </p>
    </section>
  );
}
