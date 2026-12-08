import { describe, expect, it } from "vitest";
import { categories, getProduct, products, productsIn } from "@/content/products";
import { site } from "@/content/site";
import { en } from "@/i18n/locales/en";

// Every piece of text the site can show: product data, UI copy and brand values.
const allText = JSON.stringify({ products, categories, en, site });

describe("portfolio, not a shop", () => {
  it("shows no prices anywhere", () => {
    expect(allText).not.toMatch(/€|\bEUR\b|\beuros?\b|priceEur|per kg|per piece|\bprices?\b/i);
    for (const p of products) {
      expect(p).not.toHaveProperty("sizes");
      expect(p).not.toHaveProperty("quantity");
    }
  });

  it("offers no way to order", () => {
    expect(allText).not.toMatch(/to order|order via|request an order|dm to|ig\.me|whatsapp|checkout/i);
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

describe("collection", () => {
  it("keeps all twelve creations in their categories", () => {
    expect(products).toHaveLength(12);
    expect(productsIn("cheesecakes").map((p) => p.slug)).toEqual([
      "pistachio-cheesecake",
      "san-sebastian-cheesecake",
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
