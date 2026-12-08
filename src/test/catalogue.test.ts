import { describe, expect, it } from "vitest";
import { categories, getProduct, lowestSize, products } from "@/content/products";
import { formatPrice } from "@/i18n";
import { orderInquirySchema } from "@/lib/orders.schema";

const price = (slug: string, label: string) =>
  getProduct(slug)?.sizes.find((s) => s.label.en.startsWith(label))?.priceEur;

describe("menu prices", () => {
  it("shows prices in EUR", () => {
    expect(formatPrice(12)).toBe("€12");
    expect(formatPrice(3.5)).toBe("€3.50");
  });

  it("matches the owner's price list", () => {
    expect(price("persian-qottab", "4 pieces")).toBe(12);
    expect(price("persian-qottab", "6 pieces")).toBe(18);
    expect(price("persian-qottab", "12 pieces")).toBe(32);
    expect(price("swiss-rolls", "Classic vanilla")).toBe(1);
    expect(price("swiss-rolls", "Pistachio cream")).toBe(2);
    expect(price("persian-barbari-bread", "Classic")).toBe(3.5);
    expect(price("persian-barbari-bread", "Sunflower seed")).toBe(4);
    expect(price("persian-barbari-bread", "Dill & sunflower")).toBe(5);
    expect(price("persian-barbari-bread", "Dill")).toBe(4.5);
    expect(price("large-cream-puffs", "One piece")).toBe(1);
    expect(price("persian-baklava", "Classic")).toBe(12);
    expect(price("persian-baklava", "Premium")).toBe(15);
    expect(price("carrot-walnut-cinnamon-cake", "Classic")).toBe(25);
    expect(price("carrot-walnut-cinnamon-cake", "With cream cheese")).toBe(28);
    expect(price("saffron-rosewater-pistachio-cake", "Whole")).toBe(35);
    expect(price("chocolate-bibi-cake", "Whole")).toBe(45);
  });

  it("uses the lowest price for the card", () => {
    const qottab = getProduct("persian-qottab");
    expect(qottab && lowestSize(qottab).priceEur).toBe(12);
  });

  it("gives every product a unique address and a known category", () => {
    const ids = new Set<string>(categories.map((c) => c.id));
    expect(new Set(products.map((p) => p.slug)).size).toBe(products.length);
    for (const p of products) expect(ids.has(p.category)).toBe(true);
  });
});

describe("order inquiry", () => {
  it("needs a name and a way to reach the customer", () => {
    expect(orderInquirySchema.safeParse({ name: "", contact: "@sara" }).success).toBe(false);
    expect(orderInquirySchema.safeParse({ name: "Sara", contact: " " }).success).toBe(false);
    expect(orderInquirySchema.safeParse({ name: "Sara", contact: "@sara" }).success).toBe(true);
  });

  it("rejects overly long messages", () => {
    const r = orderInquirySchema.safeParse({
      name: "Sara",
      contact: "@sara",
      message: "x".repeat(2001),
    });
    expect(r.success).toBe(false);
  });
});
