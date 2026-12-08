import { useMutation } from "@tanstack/react-query";
import { useServerFn } from "@tanstack/react-start";
import { Check } from "lucide-react";
import { useState, type FormEvent } from "react";
import { Button } from "@/components/ui/button";
import { products } from "@/content/products";
import { site } from "@/content/site";
import { loc, t } from "@/i18n";
import { submitOrderInquiry } from "@/lib/orders.functions";
import { orderInquirySchema } from "@/lib/orders.schema";

const field =
  "mt-2 block w-full border-0 border-b border-input bg-transparent px-0 py-2.5 text-base font-light text-foreground placeholder:text-muted-foreground/70 focus:border-primary focus:outline-hidden focus:ring-0";
const label = "eyebrow text-muted-foreground";

type Errors = Partial<Record<"name" | "contact" | "quantity" | "message", string>>;

export function OrderForm({ initialProduct }: { initialProduct?: string }) {
  const f = t.contact.fields;
  const submit = useServerFn(submitOrderInquiry);
  const [errors, setErrors] = useState<Errors>({});
  const mutation = useMutation({ mutationFn: submit });

  function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);
    const parsed = orderInquirySchema.safeParse({
      name: fd.get("name"),
      contact: fd.get("contact"),
      product: fd.get("product") || undefined,
      quantity: fd.get("quantity") || undefined,
      message: fd.get("message") || undefined,
    });
    if (!parsed.success) {
      const next: Errors = {};
      for (const issue of parsed.error.issues) {
        const key = issue.path[0];
        if (key === "name" || key === "contact" || key === "quantity" || key === "message") {
          next[key] ??= issue.message;
        }
      }
      setErrors(next);
      return;
    }
    setErrors({});
    mutation.mutate({ data: parsed.data });
  }

  if (mutation.isSuccess) {
    return (
      <div role="status" className="border border-border bg-card p-8 text-center sm:p-12">
        <span className="mx-auto flex size-12 items-center justify-center rounded-full bg-accent text-accent-foreground">
          <Check className="size-5" aria-hidden />
        </span>
        <h3 className="mt-6 text-3xl">{t.contact.successTitle}</h3>
        <p className="mt-3 text-muted-foreground">{t.contact.successBody}</p>
        <Button variant="outline" className="mt-8" onClick={() => mutation.reset()}>
          {t.contact.sendAnother}
        </Button>
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} noValidate className="space-y-8">
      <div className="grid gap-8 sm:grid-cols-2">
        <div>
          <label htmlFor="oi-name" className={label}>
            {f.name}
          </label>
          <input
            id="oi-name"
            name="name"
            autoComplete="name"
            maxLength={100}
            className={field}
            aria-invalid={Boolean(errors.name)}
          />
          {errors.name ? <p className="mt-2 text-sm text-destructive">{errors.name}</p> : null}
        </div>
        <div>
          <label htmlFor="oi-contact" className={label}>
            {f.contact}
          </label>
          <input
            id="oi-contact"
            name="contact"
            maxLength={255}
            placeholder={f.contactPlaceholder}
            className={field}
            aria-invalid={Boolean(errors.contact)}
          />
          {errors.contact ? (
            <p className="mt-2 text-sm text-destructive">{errors.contact}</p>
          ) : null}
        </div>
      </div>
      <div className="grid gap-8 sm:grid-cols-[2fr_1fr]">
        <div>
          <label htmlFor="oi-product" className={label}>
            {f.product}
          </label>
          <select
            id="oi-product"
            name="product"
            defaultValue={initialProduct ?? ""}
            className={field}
          >
            <option value="">{f.productPlaceholder}</option>
            {products.map((p) => (
              <option key={p.slug} value={loc(p.name)}>
                {loc(p.name)}
              </option>
            ))}
            <option value={f.productOther}>{f.productOther}</option>
          </select>
        </div>
        <div>
          <label htmlFor="oi-quantity" className={label}>
            {f.quantity}
          </label>
          <input
            id="oi-quantity"
            name="quantity"
            maxLength={60}
            placeholder={f.quantityPlaceholder}
            className={field}
          />
          {errors.quantity ? (
            <p className="mt-2 text-sm text-destructive">{errors.quantity}</p>
          ) : null}
        </div>
      </div>
      <div>
        <label htmlFor="oi-message" className={label}>
          {f.message}
        </label>
        <textarea
          id="oi-message"
          name="message"
          rows={4}
          maxLength={2000}
          placeholder={f.messagePlaceholder}
          className={field}
        />
        {errors.message ? <p className="mt-2 text-sm text-destructive">{errors.message}</p> : null}
      </div>
      {mutation.isError ? (
        <p role="alert" className="text-sm text-destructive">
          {t.contact.error}{" "}
          <a href={site.instagramDmUrl} target="_blank" rel="noreferrer" className="underline">
            @{site.instagramHandle}
          </a>
        </p>
      ) : null}
      <div className="flex flex-wrap items-center gap-x-6 gap-y-4">
        <Button type="submit" size="lg" disabled={mutation.isPending}>
          {mutation.isPending ? t.contact.sending : t.contact.submit}
        </Button>
        <p className="text-sm text-muted-foreground">{t.contact.formNote}</p>
      </div>
    </form>
  );
}
