import { describe, expect, it } from "vitest";
import { categories, getProduct, products, productsIn } from "@/content/products";
import { site } from "@/content/site";
import { en } from "@/i18n/locales/en";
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
const allText = JSON.stringify({ products, categories, en: portfolioCopy, site });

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
    expect(Object.values(q.priceRange.options)).toEqual([
      "Under €15",
      "€15–€25",
      "€25–€40",
      "Over €40",
      "Not sure",
    ]);
    expect(Object.keys(q.priceRange.options).sort()).toEqual([...priceRangeIds].sort());
    expect(Object.keys(q.location.options)).toEqual([...locationIds]);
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
  });
});

describe("collection", () => {
  it("keeps all twenty creations in their categories", () => {
    expect(products).toHaveLength(20);
    expect(productsIn("cheesecakes").map((p) => p.slug)).toEqual([
      "pistachio-cheesecake",
      "san-sebastian-cheesecake",
      "classic-cheesecake",
      "caramel-cheesecake",
      "oreo-cheesecake",
      "chocolate-cheesecake",
      "peanut-butter-cheesecake",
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
