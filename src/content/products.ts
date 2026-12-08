// The product catalogue. To add, remove or change a product, edit the list below:
// every card and product page is built from it. Prices are in EUR.
// Text is written as { en: "..." }; add `et` / `fa` next to it to translate.
import type { Localized } from "@/i18n";
import barbari from "@/assets/products/barbari-bread.jpg.asset.json";
import baklava from "@/assets/products/pistachio-baklava.jpg.asset.json";
import carrotCake from "@/assets/products/carrot-cake.jpg.asset.json";
import bibiCake from "@/assets/products/chocolate-bibi-cake.jpg.asset.json";
import creamPuffs from "@/assets/products/noon-khamei.jpg.asset.json";
import saffronCake from "@/assets/products/persian-love-cake.jpg.asset.json";
import qottab from "@/assets/products/pistachio-ghotab.jpg.asset.json";
import swissRoll from "@/assets/products/swiss-roll.jpg.asset.json";

export const categories = [
  {
    id: "traditional",
    name: { en: "Traditional Persian Sweets" },
    intro: { en: "The classics of the Persian sweet table, made by hand." },
  },
  {
    id: "baklava",
    name: { en: "Premium Baklava" },
    intro: { en: "Persian baklava scented with saffron." },
  },
  {
    id: "cakes",
    name: { en: "Cakes & Special Creations" },
    intro: { en: "Whole cakes and rolls, made to order." },
  },
  {
    id: "bread",
    name: { en: "Persian Bread" },
    intro: { en: "Freshly baked barbari." },
  },
  {
    id: "seasonal",
    name: { en: "Seasonal Collections" },
    intro: { en: "Limited creations that follow the season." },
  },
] as const satisfies readonly { id: string; name: Localized; intro: Localized }[];

export type CategoryId = (typeof categories)[number]["id"];

export type ProductSize = {
  label: Localized;
  priceEur: number;
  /** e.g. "per kg", "per piece". Leave out for a fixed-price pack. */
  unit?: Localized;
  /** true shows the price as "from €X". */
  from?: boolean;
};

export type Product = {
  slug: string;
  category: CategoryId;
  name: Localized;
  short: Localized;
  /** Weight or quantity line shown on the card. */
  quantity: Localized;
  story: Localized[];
  ingredients: Localized[];
  flavor: Localized[];
  sizes: ProductSize[];
  /** Extra line under the price list, such as an offer. */
  note?: Localized;
  allergens: Localized[];
  storage?: Localized;
  /** First image is the main photograph. */
  images: { url: string; alt: Localized }[];
  featured?: boolean;
};

export const products: Product[] = [
  {
    slug: "persian-qottab",
    category: "traditional",
    name: { en: "Persian Qottab" },
    short: { en: "Traditional Persian pastries, shaped by hand." },
    quantity: { en: "Boxes of 4, 6 or 12 pieces" },
    story: [
      {
        en: "Qottab is one of the best-loved sweets of the Persian table: a small, crescent-shaped pastry made to be shared with tea.",
      },
      { en: "Ours are shaped one by one and prepared fresh to order." },
    ],
    ingredients: [{ en: "Pistachio" }],
    flavor: [{ en: "Nutty" }, { en: "Delicately sweet" }],
    sizes: [
      { label: { en: "4 pieces" }, priceEur: 12 },
      { label: { en: "6 pieces" }, priceEur: 18 },
      { label: { en: "12 pieces" }, priceEur: 32 },
    ],
    note: { en: "Special offer: one complimentary Qottab for every 6 pieces ordered." },
    allergens: [{ en: "Contains tree nuts (pistachio)" }],
    images: [
      { url: qottab.url, alt: { en: "Persian qottab pastries dusted with sugar and pistachio" } },
    ],
    featured: true,
  },
  {
    slug: "large-cream-puffs",
    category: "traditional",
    name: { en: "Large Cream Puffs" },
    short: { en: "Generous choux puffs filled with cream." },
    quantity: { en: "Sold per piece" },
    story: [
      {
        en: "Cream puffs are a fixture of Persian pastry shops, bought by the box for visits and celebrations. Ours are made large and filled generously.",
      },
    ],
    ingredients: [{ en: "Choux pastry" }, { en: "Cream" }],
    flavor: [{ en: "Light" }, { en: "Creamy" }],
    sizes: [{ label: { en: "One piece" }, priceEur: 1, unit: { en: "per piece" } }],
    allergens: [],
    images: [{ url: creamPuffs.url, alt: { en: "Large cream puffs on a ceramic stand" } }],
  },
  {
    slug: "persian-baklava",
    category: "baklava",
    name: { en: "Persian Baklava" },
    short: { en: "Saffron and coconut baklava, with or without pistachio." },
    quantity: { en: "Sold by weight" },
    story: [
      {
        en: "Persian baklava is fragrant rather than heavy. Ours is scented with saffron and made with coconut; the premium version adds pistachio.",
      },
    ],
    ingredients: [{ en: "Saffron" }, { en: "Coconut" }, { en: "Pistachio (premium)" }],
    flavor: [{ en: "Fragrant" }, { en: "Golden" }, { en: "Sweet" }],
    sizes: [
      {
        label: { en: "Classic — saffron & coconut" },
        priceEur: 12,
        unit: { en: "per kg" },
      },
      {
        label: { en: "Premium — saffron, coconut & pistachio" },
        priceEur: 15,
        unit: { en: "per kg" },
      },
    ],
    allergens: [{ en: "Premium contains tree nuts (pistachio)" }],
    images: [{ url: baklava.url, alt: { en: "Pieces of Persian baklava topped with pistachio" } }],
    featured: true,
  },
  {
    slug: "saffron-rosewater-pistachio-cake",
    category: "cakes",
    name: { en: "Persian Saffron, Rosewater & Pistachio Cake" },
    short: { en: "The three great flavours of Persian pastry in one cake." },
    quantity: { en: "Sold by weight" },
    story: [
      {
        en: "Saffron, rosewater and pistachio are the heart of Persian sweets. This cake brings all three together: golden from saffron, perfumed with rosewater and finished with pistachio.",
      },
    ],
    ingredients: [{ en: "Saffron" }, { en: "Rosewater" }, { en: "Pistachio" }],
    flavor: [{ en: "Floral" }, { en: "Warm" }, { en: "Nutty" }],
    sizes: [{ label: { en: "Whole cake" }, priceEur: 35, unit: { en: "per kg" } }],
    allergens: [{ en: "Contains tree nuts (pistachio)" }],
    images: [
      {
        url: saffronCake.url,
        alt: { en: "Saffron cake topped with crushed pistachio and rose petals" },
      },
    ],
    featured: true,
  },
  {
    slug: "carrot-walnut-cinnamon-cake",
    category: "cakes",
    name: { en: "Carrot, Walnut & Cinnamon Cake" },
    short: { en: "A warmly spiced cake, classic or with cream cheese frosting." },
    quantity: { en: "20 cm · sold by weight" },
    story: [
      {
        en: "A 20 cm cake of carrot, walnut and cinnamon. Choose it classic, or finished with cream cheese frosting.",
      },
    ],
    ingredients: [{ en: "Carrot" }, { en: "Walnut" }, { en: "Cinnamon" }],
    flavor: [{ en: "Warmly spiced" }, { en: "Nutty" }],
    sizes: [
      { label: { en: "Classic" }, priceEur: 25, unit: { en: "per kg" } },
      { label: { en: "With cream cheese frosting" }, priceEur: 28, unit: { en: "per kg" } },
    ],
    allergens: [{ en: "Contains tree nuts (walnut)" }],
    images: [{ url: carrotCake.url, alt: { en: "Carrot cake topped with walnuts" } }],
  },
  {
    slug: "chocolate-bibi-cake",
    category: "cakes",
    name: { en: "Chocolate Bibi Cake" },
    short: { en: "Our chocolate cake, for those who want it rich." },
    quantity: { en: "Sold by weight" },
    story: [{ en: "A deeply chocolate cake, made to order." }],
    ingredients: [{ en: "Chocolate" }],
    flavor: [{ en: "Rich" }, { en: "Chocolate" }],
    sizes: [{ label: { en: "Whole cake" }, priceEur: 45, unit: { en: "per kg" } }],
    allergens: [],
    images: [{ url: bibiCake.url, alt: { en: "Chocolate cake with piped chocolate cream" } }],
    featured: true,
  },
  {
    slug: "swiss-rolls",
    category: "cakes",
    name: { en: "Swiss Rolls" },
    short: { en: "Soft sponge rolls — classic vanilla or pistachio cream." },
    quantity: { en: "Sold per piece" },
    story: [
      {
        en: "Soft sponge rolled around its filling. Choose classic vanilla or a pistachio cream filling.",
      },
      { en: "Custom fillings are also available, including seasonal fruits and nuts." },
    ],
    ingredients: [{ en: "Vanilla" }, { en: "Pistachio cream (optional)" }],
    flavor: [{ en: "Soft" }, { en: "Light" }, { en: "Creamy" }],
    sizes: [
      { label: { en: "Classic vanilla" }, priceEur: 1, unit: { en: "per piece" }, from: true },
      { label: { en: "Pistachio cream filling" }, priceEur: 2, unit: { en: "per piece" } },
    ],
    note: { en: "Custom fillings available on request." },
    allergens: [{ en: "Pistachio cream filling contains tree nuts" }],
    images: [{ url: swissRoll.url, alt: { en: "Swiss roll topped with cream and pistachio" } }],
  },
  {
    slug: "persian-barbari-bread",
    category: "bread",
    name: { en: "Persian Barbari Bread" },
    short: { en: "The classic Persian flatbread, plain or with seeds and dill." },
    quantity: { en: "Large loaf" },
    story: [
      {
        en: "Barbari is the everyday bread of Persian mornings: long, golden and ridged. We bake it classic, or topped with sunflower seeds, dill, or both.",
      },
    ],
    ingredients: [{ en: "Sunflower seeds (optional)" }, { en: "Dill (optional)" }],
    flavor: [{ en: "Golden" }, { en: "Savoury" }],
    sizes: [
      { label: { en: "Classic (large)" }, priceEur: 3.5 },
      { label: { en: "Sunflower seed" }, priceEur: 4 },
      { label: { en: "Dill" }, priceEur: 4.5 },
      { label: { en: "Dill & sunflower seeds" }, priceEur: 5 },
    ],
    allergens: [],
    images: [{ url: barbari.url, alt: { en: "Persian barbari bread with sunflower seeds" } }],
  },
];

export function getProduct(slug: string): Product | undefined {
  return products.find((p) => p.slug === slug);
}

export function productsIn(category: CategoryId): Product[] {
  return products.filter((p) => p.category === category);
}

/** The lowest price of a product, used for "From €X" on cards. */
export function lowestSize(product: Product): ProductSize {
  return product.sizes.reduce((min, s) => (s.priceEur < min.priceEur ? s : min));
}
