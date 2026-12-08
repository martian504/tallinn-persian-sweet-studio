// The portfolio of previous creations. To add, remove or change one, edit the list below:
// every card and product page is built from it. The site is a portfolio, not a shop:
// no prices, pack sizes, availability or ordering details belong here.
// Text is written as { en: "..." }; add `et` / `fa` next to it to translate.
// Photographs: only the owner's own photos. Upload one with lovable-assets, import its
// pointer here and add { url: photo.url, alt: { en: "..." } } to that product's `images`.
import type { Localized } from "@/i18n";
import baklava from "@/assets/products/persian-baklava.jpg.asset.json";
import baklavaBox from "@/assets/products/persian-baklava-box.jpg.asset.json";
import baklavaPieces from "@/assets/products/persian-baklava-pieces.jpg.asset.json";
import saffronCake from "@/assets/products/saffron-pistachio-cake.jpg.asset.json";
import saffronCakeSide from "@/assets/products/saffron-pistachio-cake-side.jpg.asset.json";
import carrotCake from "@/assets/products/carrot-walnut-cake.jpg.asset.json";
import bibiTop from "@/assets/products/bibi-cake-top.jpg.asset.json";
import bibiLayers from "@/assets/products/bibi-cake-layers.jpg.asset.json";
import swissBoxes from "@/assets/products/swiss-rolls-boxes.jpg.asset.json";
import swissWhole from "@/assets/products/swiss-rolls-whole.jpg.asset.json";
import swissStrawberry from "@/assets/products/swiss-rolls-strawberry.jpg.asset.json";
import swissPistachio from "@/assets/products/swiss-rolls-pistachio.jpg.asset.json";
import barbariStack from "@/assets/products/barbari-stack.jpg.asset.json";
import barbariLoaf from "@/assets/products/barbari-loaf.jpg.asset.json";
import barbariBeforeAfter from "@/assets/products/barbari-before-after.jpg.asset.json";
import pistachioCheesecake from "@/assets/products/pistachio-cheesecake.jpg.asset.json";
import sanSebastianSlice from "@/assets/products/san-sebastian-slice.jpg.asset.json";
import sanSebastianSliced from "@/assets/products/san-sebastian-sliced.jpg.asset.json";
import sanSebastianWhole from "@/assets/products/san-sebastian-whole.jpg.asset.json";
import danishPastry from "@/assets/products/danish-pastry.jpg.asset.json";
import shiriniKeshmeshi from "@/assets/products/shirini-keshmeshi.jpg.asset.json";
import shiriniKeshmeshiDough from "@/assets/products/shirini-keshmeshi-dough.jpg.asset.json";
import puffsBoxes from "@/assets/products/cream-puffs-boxes.jpg.asset.json";
import biscoff from "@/assets/products/biscoff-cake.jpg.asset.json";
import biscoffRing from "@/assets/products/biscoff-cake-ring.jpg.asset.json";
import tiramisu from "@/assets/products/tiramisu.jpg.asset.json";
import nyCookies from "@/assets/products/new-york-cookies.jpg.asset.json";
import nyCookiesTray from "@/assets/products/new-york-cookies-tray.jpg.asset.json";
import caramelCheesecake from "@/assets/products/caramel-cheesecake.jpg.asset.json";
import caramelCheesecakeCrumb from "@/assets/products/caramel-cheesecake-crumb.jpg.asset.json";
import caramelCheesecakeSwirl from "@/assets/products/caramel-cheesecake-swirl.jpg.asset.json";
import oreoCheesecake from "@/assets/products/oreo-cheesecake.jpg.asset.json";
import chocolateCheesecake from "@/assets/products/chocolate-cheesecake.jpg.asset.json";
import puffsBowl from "@/assets/products/cream-puffs-bowl.jpg.asset.json";
import puffsFilling from "@/assets/products/cream-puffs-filling.jpg.asset.json";
import qottab from "@/assets/products/persian-qottab.jpg.asset.json";
import qottabCollage from "@/assets/products/persian-qottab-collage.jpg.asset.json";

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
    intro: { en: "Whole cakes and rolls." },
  },
  {
    id: "cheesecakes",
    name: { en: "Cheesecakes" },
    intro: { en: "Baked cheesecakes." },
  },
  {
    id: "modern",
    name: { en: "Modern Desserts" },
    intro: { en: "Contemporary favourites." },
  },
  {
    id: "bread",
    name: { en: "Persian Bread" },
    intro: { en: "Barbari, the Persian flatbread." },
  },
  {
    id: "seasonal",
    name: { en: "Seasonal Collections" },
    intro: { en: "Limited creations that follow the season." },
  },
] as const satisfies readonly { id: string; name: Localized; intro: Localized }[];

export type CategoryId = (typeof categories)[number]["id"];

export type Product = {
  slug: string;
  category: CategoryId;
  name: Localized;
  /** One-line description. Leave out until the owner provides one. */
  short?: Localized;
  /** Story, ingredients and flavour stay empty until the owner provides them. */
  story: Localized[];
  ingredients: Localized[];
  flavor: Localized[];
  /** First image is the main photograph. */
  images: {
    url: string;
    alt: Localized;
    /** Which side to keep when the main photograph is trimmed to the tall frame. Default: centre. */
    keep?: "left" | "right";
  }[];
  featured?: boolean;
};

export const products: Product[] = [
  {
    slug: "persian-qottab",
    category: "traditional",
    name: { en: "Persian Qottab" },
    short: { en: "Traditional Persian pastries, shaped by hand." },
    story: [
      {
        en: "Qottab is one of the best-loved sweets of the Persian table: a small, crescent-shaped pastry made to be shared with tea.",
      },
      { en: "Each one was shaped by hand, one by one." },
    ],
    ingredients: [{ en: "Pistachio" }],
    flavor: [{ en: "Nutty" }, { en: "Delicately sweet" }],
    images: [
      {
        url: qottab.url,
        alt: {
          en: "Persian qottab dusted with sugar and rose petals, two broken open to show the pistachio filling",
        },
      },
      {
        url: qottabCollage.url,
        alt: { en: "Sweet Tallinn pistachio qottab, close up and served in a blue bowl" },
      },
    ],
    featured: true,
  },
  {
    slug: "large-cream-puffs",
    category: "traditional",
    name: { en: "Large Cream Puffs" },
    short: { en: "Generous choux puffs filled with cream." },
    story: [
      {
        en: "Cream puffs are a fixture of Persian pastry shops, bought by the box for visits and celebrations. These were made large and filled generously.",
      },
    ],
    ingredients: [{ en: "Choux pastry" }, { en: "Cream" }],
    flavor: [{ en: "Light" }, { en: "Creamy" }],
    images: [
      { url: puffsBoxes.url, alt: { en: "Two window boxes filled with golden cream puffs" } },
      { url: puffsBowl.url, alt: { en: "Cream puffs piled in a blue floral bowl" } },
      { url: puffsFilling.url, alt: { en: "A cream puff cut in half to show the cream filling" } },
    ],
  },
  {
    slug: "persian-baklava",
    category: "baklava",
    name: { en: "Persian Baklava" },
    short: { en: "Saffron and coconut baklava, with or without pistachio." },
    story: [
      {
        en: "Persian baklava is fragrant rather than heavy. This one is scented with saffron and made with coconut; one version adds pistachio.",
      },
    ],
    ingredients: [{ en: "Saffron" }, { en: "Coconut" }, { en: "Pistachio (in one version)" }],
    flavor: [{ en: "Fragrant" }, { en: "Golden" }, { en: "Sweet" }],
    images: [
      {
        url: baklava.url,
        alt: {
          en: "A box of Persian coconut baklava squares topped with pistachio and rose petals",
        },
      },
      {
        url: baklavaBox.url,
        alt: { en: "Persian coconut baklava in a Sweet Tallinn window box tied with gold ribbon" },
      },
      {
        url: baklavaPieces.url,
        alt: {
          en: "Persian baklava before and after it is finished with pistachio and rose petals",
        },
      },
    ],
    featured: true,
  },
  {
    slug: "saffron-rosewater-pistachio-cake",
    category: "cakes",
    name: { en: "Persian Saffron, Rosewater & Pistachio Cake" },
    short: { en: "The three great flavours of Persian pastry in one cake." },
    story: [
      {
        en: "Saffron, rosewater and pistachio are the heart of Persian sweets. This cake brings all three together: golden from saffron, perfumed with rosewater and finished with pistachio.",
      },
    ],
    ingredients: [{ en: "Saffron" }, { en: "Rosewater" }, { en: "Pistachio" }],
    flavor: [{ en: "Floral" }, { en: "Warm" }, { en: "Nutty" }],
    images: [
      {
        url: saffronCake.url,
        alt: {
          en: "Saffron ring cake seen from above, topped with ground pistachio and rose petals",
        },
      },
      {
        url: saffronCakeSide.url,
        alt: { en: "Persian saffron, rosewater and pistachio ring cake on a gold cake board" },
      },
    ],
    featured: true,
  },
  {
    slug: "carrot-walnut-cinnamon-cake",
    category: "cakes",
    name: { en: "Carrot, Walnut & Cinnamon Cake" },
    short: { en: "A warmly spiced cake, classic or with cream cheese frosting." },
    story: [
      {
        en: "A cake of carrot, walnut and cinnamon, made classic or finished with cream cheese frosting.",
      },
    ],
    ingredients: [{ en: "Carrot" }, { en: "Walnut" }, { en: "Cinnamon" }],
    flavor: [{ en: "Warmly spiced" }, { en: "Nutty" }],
    images: [
      {
        url: carrotCake.url,
        alt: { en: "Carrot ring cake topped with caramelized raisins and walnuts" },
      },
    ],
  },
  {
    slug: "chocolate-bibi-cake",
    category: "cakes",
    name: { en: "Chocolate Bibi Cake" },
    short: { en: "A chocolate cake for those who like it rich." },
    story: [{ en: "A deeply chocolate cake." }],
    ingredients: [{ en: "Chocolate" }],
    flavor: [{ en: "Rich" }, { en: "Chocolate" }],
    images: [
      {
        url: bibiTop.url,
        alt: {
          en: "Chocolate Bibi cake seen from above, covered in chocolate crumbs with two piped lines of chocolate cream",
        },
      },
      {
        url: bibiLayers.url,
        alt: { en: "Chocolate Bibi cake cut open to show its layers of sponge and chocolate cream" },
      },
    ],
    featured: true,
  },
  {
    slug: "swiss-rolls",
    category: "cakes",
    name: { en: "Swiss Rolls" },
    short: { en: "Soft sponge rolls — classic vanilla or pistachio cream." },
    story: [
      {
        en: "Soft sponge rolled around its filling, made with classic vanilla or a pistachio cream filling.",
      },
      { en: "Other versions were filled with seasonal fruits and nuts." },
    ],
    ingredients: [{ en: "Vanilla" }, { en: "Pistachio cream" }],
    flavor: [{ en: "Soft" }, { en: "Light" }, { en: "Creamy" }],
    images: [
      {
        url: swissBoxes.url,
        alt: { en: "Two boxes of Swiss roll slices topped with cream and crushed pistachio" },
      },
      {
        url: swissWhole.url,
        alt: {
          en: "A whole Swiss roll topped with cream, crushed pistachio and a cherry, held on a wooden board",
        },
      },
      {
        url: swissStrawberry.url,
        alt: { en: "Swiss roll slices topped with cream and fresh strawberries" },
      },
      {
        url: swissPistachio.url,
        alt: { en: "Six Swiss roll slices topped with cream and crushed pistachio in a box, seen from above" },
      },
    ],
  },
  {
    slug: "persian-barbari-bread",
    category: "bread",
    name: { en: "Persian Barbari Bread" },
    short: { en: "The classic Persian flatbread, plain or with seeds and dill." },
    story: [
      {
        en: "Barbari is the everyday bread of Persian mornings: long, golden and ridged. It was baked classic, or topped with sunflower seeds, dill, or both.",
      },
    ],
    ingredients: [{ en: "Sunflower seeds" }, { en: "Dill" }],
    flavor: [{ en: "Golden" }, { en: "Savoury" }],
    images: [
      {
        url: barbariStack.url,
        alt: { en: "A stack of seeded barbari bread, cut to show the soft crumb" },
      },
      {
        url: barbariLoaf.url,
        alt: { en: "A long barbari loaf topped with seeds and dill" },
      },
      {
        url: barbariBeforeAfter.url,
        alt: { en: "Barbari bread before baking, topped with dill and seeds, and after baking" },
      },
    ],
  },
  {
    slug: "danish-pastry",
    category: "traditional",
    name: { en: "Danish Pastry" },
    story: [],
    ingredients: [],
    flavor: [],
    images: [
      {
        url: danishPastry.url,
        alt: { en: "Glossy golden Danish pastries topped with sunflower seeds, one showing its cream filling" },
      },
    ],
  },
  {
    slug: "shirini-keshmeshi",
    category: "traditional",
    name: { en: "Shirini Keshmeshi (Persian Raisin Cookies)" },
    story: [],
    ingredients: [],
    flavor: [],
    images: [
      {
        url: shiriniKeshmeshi.url,
        alt: { en: "A white plate of Persian raisin cookies on a red Persian carpet" },
      },
      {
        url: shiriniKeshmeshiDough.url,
        alt: { en: "Raisins folded into cookie dough above freshly baked Persian raisin cookies" },
      },
    ],
  },
  {
    slug: "pistachio-cheesecake",
    category: "cheesecakes",
    name: { en: "Pistachio Cheesecake" },
    story: [],
    ingredients: [],
    flavor: [],
    images: [
      {
        url: pistachioCheesecake.url,
        keep: "left",
        alt: {
          en: "Pistachio cheesecake topped with ground pistachio, a crumb edge and fresh raspberries",
        },
      },
    ],
  },
  {
    slug: "san-sebastian-cheesecake",
    category: "cheesecakes",
    name: { en: "San Sebastian Cheesecake" },
    story: [],
    ingredients: [],
    flavor: [],
    images: [
      {
        url: sanSebastianSlice.url,
        alt: { en: "A slice of San Sebastian cheesecake on a plate with blueberries and vanilla sauce" },
      },
      {
        url: sanSebastianWhole.url,
        alt: { en: "Whole San Sebastian cheesecake topped with vanilla sauce and blueberries" },
      },
      {
        url: sanSebastianSliced.url,
        alt: { en: "San Sebastian cheesecake cut into slices, each topped with blueberries" },
      },
    ],
  },
  {
    slug: "caramel-cheesecake",
    category: "cheesecakes",
    name: { en: "Caramel Cheesecake" },
    story: [],
    ingredients: [],
    flavor: [],
    images: [
      {
        url: caramelCheesecakeCrumb.url,
        alt: { en: "Caramel cheesecake slices seen from above, some topped with biscuit crumbs" },
      },
      {
        url: caramelCheesecakeSwirl.url,
        alt: { en: "Sliced caramel cheesecake in a round tray with caramel swirls and dark crumbs" },
      },
      {
        url: caramelCheesecake.url,
        alt: { en: "A caramel-topped cheesecake cut into slices on a wooden table, one slice on a plate" },
      },
    ],
  },
  {
    slug: "oreo-cheesecake",
    category: "cheesecakes",
    name: { en: "Oreo Cheesecake" },
    story: [],
    ingredients: [],
    flavor: [],
    images: [
      {
        url: oreoCheesecake.url,
        alt: { en: "A cheesecake on a white plate, topped with Oreo biscuits and berries, seen from above" },
      },
    ],
  },
  {
    slug: "chocolate-cheesecake",
    category: "cheesecakes",
    name: { en: "Chocolate Cheesecake" },
    story: [],
    ingredients: [],
    flavor: [],
    images: [
      {
        url: chocolateCheesecake.url,
        alt: { en: "A sliced chocolate cheesecake seen from above, some slices topped with chocolate pearls and crumbs" },
      },
    ],
  },
  {
    slug: "biscoff-cake",
    category: "modern",
    name: { en: "Biscoff Cake" },
    story: [],
    ingredients: [],
    flavor: [],
    images: [
      {
        url: biscoff.url,
        alt: { en: "Layers of dark biscuit and cream topped with a strawberry and biscuit crumbs" },
      },
      {
        url: biscoffRing.url,
        alt: { en: "A ring-shaped cake seen from above, decorated with strawberries, biscuits and chocolate" },
      },
    ],
  },
  {
    slug: "tiramisu",
    category: "modern",
    name: { en: "Tiramisu" },
    story: [],
    ingredients: [],
    flavor: [],
    images: [
      {
        url: tiramisu.url,
        alt: { en: "A round tiramisu ringed with ladyfingers and tied with a red ribbon" },
      },
    ],
  },
  {
    slug: "new-york-cookies",
    category: "modern",
    name: { en: "New York Cookies" },
    story: [],
    ingredients: [],
    flavor: [],
    images: [
      {
        url: nyCookies.url,
        alt: { en: "A red plate piled with cookies topped with chunks of chocolate" },
      },
      {
        url: nyCookiesTray.url,
        alt: { en: "Chocolate chunk cookies on baking paper, seen from above" },
      },
    ],
  },
];

export function getProduct(slug: string): Product | undefined {
  return products.find((p) => p.slug === slug);
}

export function productsIn(category: CategoryId): Product[] {
  return products.filter((p) => p.category === category);
}
