import { describe, expect, it } from "vitest";
import { categories, getProduct, products, productsIn } from "@/content/products";
import { site } from "@/content/site";
import { getDictionary, localeFromCookieHeader, localeIds, pick } from "@/i18n";
import { en } from "@/i18n/locales/en";
import { et } from "@/i18n/locales/et";
import {
  frequencyIds,
  interestSchema,
  locationIds,
  priceRangeIds,
  waitlistSchema,
} from "@/lib/interest.schema";

// The market research page asks which price range feels reasonable, the privacy policy
// explains it and the private dashboard reports it: those are the only places a price may appear.
const { interest, privacy, dashboard, ...portfolioCopy } = en;

// Every piece of portfolio text the site can show: product data, UI copy and brand values.
const {
  interest: _etInterest,
  privacy: _etPrivacy,
  dashboard: _etDashboard,
  ...portfolioCopyEt
} = et;
const allText = JSON.stringify({
  products,
  categories,
  en: portfolioCopy,
  et: portfolioCopyEt,
  site,
});

describe("portfolio, not a shop", () => {
  it("shows no prices anywhere", () => {
    expect(allText).not.toMatch(/€|\bEUR\b|\beuros?\b|priceEur|per kg|per piece|\bprices?\b/i);
    for (const p of products) {
      expect(p).not.toHaveProperty("sizes");
      expect(p).not.toHaveProperty("quantity");
    }
  });

  it("offers no way to order", () => {
    expect(allText).not.toMatch(
      /to order|order via|request an order|dm to|ig\.me|whatsapp|checkout/i,
    );
    expect(site).not.toHaveProperty("instagramDmUrl");
  });

  it("carries the owner's portfolio notice word for word", () => {
    expect(en.footer.notice).toBe(
      "Sweet Tallinn is currently a creative portfolio and brand showcase. Products are displayed for portfolio purposes only and are not available for purchase.",
    );
    expect(en.story.note.title).toBe("A Note About Sweet Tallinn");
    expect(en.story.note.paragraphs).toHaveLength(4);
    expect(en.story.note.paragraphs[2]).toBe(
      "At this time, Sweet Tallinn is not operating as an active food business. No products are currently offered for sale, and this website does not accept orders or payments.",
    );
  });
});

describe("market research page", () => {
  it("measures interest only and says so in the owner's words", () => {
    expect(interest.title).toBe("Help Us Shape Sweet Tallinn");
    expect(interest.notice).toBe(
      "Sweet Tallinn is currently a creative portfolio and market research project. No products are currently offered for sale. This page does not accept orders, reservations or payments. Your selections only help us understand customer interest and do not guarantee future product availability.",
    );
    expect(JSON.stringify({ interest, dashboard })).not.toMatch(
      /checkout|add to cart|buy now|pay now|reserve|pre-?order/i,
    );
  });

  it("asks the owner's three survey questions with her options", () => {
    const q = interest.questions;
    expect(Object.keys(q.frequency.options)).toEqual([...frequencyIds]);
    expect(q.priceRange.label).toBe(
      "Which price range would feel reasonable for a premium Persian pastry box?",
    );
    expect(priceRangeIds.map((id) => q.priceRange.options[id])).toEqual([
      "€15–€25",
      "€25–€35",
      "€35–€45",
      "€45–€55",
      "Over €55",
      "Not sure",
    ]);
    expect(locationIds.map((id) => q.location.options[id])).toEqual([
      "Tallinn",
      "Tartu",
      "Somewhere else in Estonia",
      "Another city in Europe",
      "Somewhere else in the world",
    ]);
  });

  it("offers the same survey options in every language", () => {
    for (const locale of localeIds) {
      const q = getDictionary(locale).interest.questions;
      expect(Object.keys(q.frequency.options).sort()).toEqual([...frequencyIds].sort());
      expect(Object.keys(q.priceRange.options).sort()).toEqual([...priceRangeIds].sort());
      expect(Object.keys(q.location.options).sort()).toEqual([...locationIds].sort());
    }
    expect(priceRangeIds.map((id) => et.interest.questions.priceRange.options[id])).toEqual([
      "15–25 €",
      "25–35 €",
      "35–45 €",
      "45–55 €",
      "Üle 55 €",
      "Ei oska öelda",
    ]);
  });

  it("lets a visitor pick one of the new answers and refuses the retired ones", () => {
    const base = { submissionKey: "3f2c1d9e-7a4b-4c8d-9e1f-0a2b3c4d5e6f", products: ["tiramisu"] };
    expect(interestSchema.safeParse({ ...base, priceRange: "45_55", location: "europe" }).success).toBe(true);
    expect(interestSchema.safeParse({ ...base, location: "world" }).success).toBe(true);
    expect(interestSchema.safeParse({ ...base, priceRange: "under_15" }).success).toBe(false);
    expect(interestSchema.safeParse({ ...base, location: "harjumaa" }).success).toBe(false);
    expect(interestSchema.safeParse({ ...base, location: ["tallinn", "tartu"] }).success).toBe(false);
  });

  it("records waitlist consent in the language the visitor read", () => {
    const input = { email: "sara@example.com", consent: true };
    expect(waitlistSchema.parse(input).locale).toBe("en");
    expect(waitlistSchema.parse({ ...input, locale: "et" }).locale).toBe("et");
    expect(waitlistSchema.safeParse({ ...input, locale: "fr" }).success).toBe(false);
    expect(et.interest.waitlist.consent).not.toBe(en.interest.waitlist.consent);
  });

  it("accepts a wishlist without an email or survey answers", () => {
    const key = "3f2c1d9e-7a4b-4c8d-9e1f-0a2b3c4d5e6f";
    expect(
      interestSchema.safeParse({ submissionKey: key, products: ["persian-qottab"] }).success,
    ).toBe(true);
    expect(interestSchema.safeParse({ submissionKey: key, products: [] }).success).toBe(false);
    expect(
      interestSchema.safeParse({ submissionKey: key, products: ["not-a-product"] }).success,
    ).toBe(false);
    expect(
      interestSchema.safeParse({
        submissionKey: key,
        products: ["persian-qottab", "persian-qottab"],
      }).success,
    ).toBe(false);
  });

  it("joins the waitlist only with a valid email and ticked consent", () => {
    expect(waitlistSchema.safeParse({ email: "sara@example.com", consent: true }).success).toBe(
      true,
    );
    expect(waitlistSchema.safeParse({ email: "sara@example.com", consent: false }).success).toBe(
      false,
    );
    expect(waitlistSchema.safeParse({ email: "sara@example.com" }).success).toBe(false);
    expect(waitlistSchema.safeParse({ email: "not-an-email", consent: true }).success).toBe(false);
    expect(waitlistSchema.parse({ email: "  Sara@Example.com ", consent: true }).email).toBe(
      "sara@example.com",
    );
  });

  it("keeps research data for the 12 months the privacy policy states", () => {
    expect(site.researchRetentionMonths).toBe(12);
    expect(JSON.stringify(privacy)).toContain("{months} months");
    expect(JSON.stringify(et.privacy)).toContain("{months} kuud");
  });
});

describe("collection", () => {
  it("keeps all eighteen creations in their categories", () => {
    expect(products).toHaveLength(18);
    expect(productsIn("cheesecakes").map((p) => p.slug)).toEqual([
      "pistachio-cheesecake",
      "san-sebastian-cheesecake",
      "caramel-cheesecake",
      "oreo-cheesecake",
      "chocolate-cheesecake",
    ]);
    expect(productsIn("modern").map((p) => p.name.en)).toEqual([
      "Biscoff Cake",
      "Tiramisu",
      "New York Cookies",
    ]);
    expect(productsIn("traditional").map((p) => p.slug)).toEqual([
      "persian-qottab",
      "large-cream-puffs",
      "danish-pastry",
      "shirini-keshmeshi",
    ]);
  });

  it("gives every product a unique address and a known category", () => {
    const ids = new Set<string>(categories.map((c) => c.id));
    expect(new Set(products.map((p) => p.slug)).size).toBe(products.length);
    for (const p of products) expect(ids.has(p.category)).toBe(true);
  });

  it("shows Danish Pastry once, with a single photograph", () => {
    expect(products.filter((p) => p.name.en === "Danish Pastry")).toHaveLength(1);
    expect(getProduct("danish-pastry")?.images).toHaveLength(1);
  });
});

// Collects the leaf strings of a dictionary with their paths.
function leaves(value: unknown, path = ""): Record<string, string> {
  if (typeof value === "string") return { [path]: value };
  if (value && typeof value === "object") {
    return Object.assign(
      {},
      ...Object.entries(value).map(([key, child]) => leaves(child, `${path}.${key}`)),
    );
  }
  return {};
}

describe("languages", () => {
  it("offers English and Estonian", () => {
    expect([...localeIds]).toEqual(["en", "et"]);
  });

  it("has Estonian text for every piece of English text", () => {
    const english = leaves(en);
    const estonian = leaves(et);
    expect(Object.keys(estonian).sort()).toEqual(Object.keys(english).sort());
    for (const [path, text] of Object.entries(estonian)) {
      expect(text.trim(), path).not.toBe("");
    }
  });

  it("has every product and category text in both languages", () => {
    const texts = [
      ...categories.flatMap((c) => [c.name, c.intro]),
      ...products.flatMap((p) => [
        p.name,
        p.short,
        p.flavorNote,
        ...p.story,
        ...p.ingredients,
        ...p.flavor,
        ...p.images.map((i) => i.alt),
      ]),
    ];
    for (const text of texts) {
      for (const locale of localeIds) expect(text[locale]?.trim(), text.en).toBeTruthy();
      expect(pick(text, "et")).toBe(text.et);
    }
  });

  it("remembers only a language the site offers", () => {
    expect(localeFromCookieHeader("a=1; sweet-tallinn-locale=et; b=2")).toBe("et");
    expect(localeFromCookieHeader("sweet-tallinn-locale=fr")).toBeNull();
    expect(localeFromCookieHeader(null)).toBeNull();
  });
});

describe("product information", () => {
  it("gives every creation a story, key ingredients and a flavour profile", () => {
    for (const p of products) {
      expect(p.story.length, p.slug).toBeGreaterThan(0);
      expect(p.ingredients.length, p.slug).toBeGreaterThan(0);
      expect(p.flavor.length, p.slug).toBeGreaterThan(0);
      expect(p.flavorNote.en.length, p.slug).toBeGreaterThan(20);
    }
  });

  it("writes each creation its own story and flavour profile", () => {
    expect(new Set(products.map((p) => p.story[0]?.en)).size).toBe(products.length);
    expect(new Set(products.map((p) => p.flavorNote.en)).size).toBe(products.length);
  });
});
