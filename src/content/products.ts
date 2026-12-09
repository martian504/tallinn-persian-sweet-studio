// The portfolio of previous creations. To add, remove or change one, edit the list below:
// every card and product page is built from it. The site is a portfolio, not a shop:
// no prices, pack sizes, availability or ordering details belong here.
// Every text is written in both languages: { en: "...", et: "..." }.
// Never state an ingredient or method the owner has not confirmed or her photographs do not show.
// Photographs: only the owner's own photos. Upload one with lovable-assets, import its
// pointer here and add { url: photo.url, alt: { en: "...", et: "..." } } to that product's `images`.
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
    name: { en: "Traditional Persian Sweets", et: "Traditsioonilised Pärsia maiustused" },
    intro: {
      en: "The classics of the Persian sweet table, made by hand.",
      et: "Pärsia magusalaua klassika, käsitsi valmistatud.",
    },
  },
  {
    id: "baklava",
    name: { en: "Premium Baklava", et: "Esinduslik baklava" },
    intro: { en: "Persian baklava scented with saffron.", et: "Safraniga lõhnastatud Pärsia baklava." },
  },
  {
    id: "cakes",
    name: { en: "Cakes & Special Creations", et: "Koogid ja erilooming" },
    intro: { en: "Whole cakes and rolls.", et: "Terved koogid ja rullid." },
  },
  {
    id: "cheesecakes",
    name: { en: "Cheesecakes", et: "Juustukoogid" },
    intro: { en: "Baked cheesecakes.", et: "Küpsetatud juustukoogid." },
  },
  {
    id: "modern",
    name: { en: "Modern Desserts", et: "Kaasaegsed magustoidud" },
    intro: { en: "Contemporary favourites.", et: "Tänapäevased lemmikud." },
  },
  {
    id: "bread",
    name: { en: "Persian Bread", et: "Pärsia leib" },
    intro: { en: "Barbari, the Persian flatbread.", et: "Barbari – Pärsia lameleib." },
  },
  {
    id: "seasonal",
    name: { en: "Seasonal Collections", et: "Hooajalised kollektsioonid" },
    intro: {
      en: "Limited creations that follow the season.",
      et: "Piiratud looming, mis järgib aastaaega.",
    },
  },
] as const satisfies readonly { id: string; name: Localized; intro: Localized }[];

export type CategoryId = (typeof categories)[number]["id"];

export type Product = {
  slug: string;
  category: CategoryId;
  name: Localized;
  /** One-line description. */
  short: Localized;
  /** The Story: background, heritage or inspiration. At least one paragraph. */
  story: Localized[];
  /** Key Ingredients: only what the owner confirmed or her photographs show. */
  ingredients: Localized[];
  /** Flavour Profile: a sentence on taste, aroma and texture, plus short tags. */
  flavorNote: Localized;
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
    name: { en: "Persian Qottab", et: "Pärsia qottab" },
    short: {
      en: "Traditional Persian pastries, shaped by hand.",
      et: "Traditsioonilised Pärsia küpsetised, käsitsi vormitud.",
    },
    story: [
      {
        en: "Qottab is one of the best-loved sweets of the Persian table: a small, crescent-shaped pastry made to be shared with tea. It is most closely associated with the cities of Yazd and Kerman, where it has been made for generations.",
        et: "Qottab on üks Pärsia laua armastatumaid maiustusi: väike poolkuukujuline küpsetis, mida jagatakse tee kõrvale. Kõige tihedamalt seostatakse seda Yazdi ja Kermani linnaga, kus seda on valmistatud põlvkondade kaupa.",
      },
      {
        en: "Each one was shaped by hand, one by one, filled with pistachio and finished with a dusting of sugar and rose petals.",
        et: "Iga tükk vormiti käsitsi, ükshaaval, täideti pistaatsiaga ning viimistleti tuhksuhkru ja roosi kroonlehtedega.",
      },
    ],
    ingredients: [
      { en: "Pistachio", et: "Pistaatsia" },
      { en: "Powdered sugar", et: "Tuhksuhkur" },
      { en: "Rose petals", et: "Roosi kroonlehed" },
    ],
    flavorNote: {
      en: "A delicate pastry shell gives way to a soft, nutty pistachio centre. The sweetness is gentle, lifted by the light floral note of rose petals and a fine veil of sugar.",
      et: "Õrna taignakooriku all peitub pehme pähkline pistaatsiasüda. Magusus on mahe ning seda täiendavad roosi kroonlehtede kerge lilleline noot ja õhuke suhkruloor.",
    },
    flavor: [
      { en: "Nutty", et: "Pähkline" },
      { en: "Delicately sweet", et: "Õrnalt magus" },
      { en: "Floral", et: "Lilleline" },
    ],
    images: [
      {
        url: qottab.url,
        alt: {
          en: "Persian qottab dusted with sugar and rose petals, two broken open to show the pistachio filling",
          et: "Tuhksuhkru ja roosi kroonlehtedega kaetud Pärsia qottab'id, kaks neist pooleks murtud, et näha oleks pistaatsiatäidis",
        },
      },
      {
        url: qottabCollage.url,
        alt: {
          en: "Sweet Tallinn pistachio qottab, close up and served in a blue bowl",
          et: "Sweet Tallinna pistaatsia-qottab'id lähivaates ja sinises kausis serveerituna",
        },
      },
    ],
    featured: true,
  },
  {
    slug: "large-cream-puffs",
    category: "traditional",
    name: { en: "Large Cream Puffs", et: "Suured tuuletaskud" },
    short: {
      en: "Generous choux puffs filled with cream.",
      et: "Heldelt kreemiga täidetud keedutaignast tuuletaskud.",
    },
    story: [
      {
        en: "Cream puffs — noon khamei, literally “cream bread” — are a fixture of Persian pastry shops, bought by the box for visits and celebrations. These were made large and filled generously.",
        et: "Tuuletaskud – noon khamei, sõna-sõnalt „kooreleib“ – on Pärsia kondiitriäride lahutamatu osa; neid ostetakse karbikaupa külaskäikudeks ja pidupäevadeks. Need siin valmisid suured ja said heldelt täidetud.",
      },
    ],
    ingredients: [
      { en: "Choux pastry", et: "Keedutaigen" },
      { en: "Cream", et: "Kreem" },
    ],
    flavorNote: {
      en: "A light, airy choux shell with a tender bite, filled with soft, cool cream. Mild and milky rather than very sweet.",
      et: "Kerge ja õhuline keedutaignast kest, mille sees on pehme jahe kreem. Maitse on pigem mahe ja piimjas kui väga magus.",
    },
    flavor: [
      { en: "Light", et: "Kerge" },
      { en: "Creamy", et: "Kreemjas" },
    ],
    images: [
      {
        url: puffsBoxes.url,
        alt: {
          en: "Two window boxes filled with golden cream puffs",
          et: "Kaks aknaga karpi kuldsete tuuletaskutega",
        },
      },
      {
        url: puffsBowl.url,
        alt: {
          en: "Cream puffs piled in a blue floral bowl",
          et: "Tuuletaskud sinises lillemustrilises kausis",
        },
      },
      {
        url: puffsFilling.url,
        alt: {
          en: "A cream puff cut in half to show the cream filling",
          et: "Pooleks lõigatud tuuletasku, mille seest paistab kreemitäidis",
        },
      },
    ],
  },
  {
    slug: "persian-baklava",
    category: "baklava",
    name: { en: "Persian Baklava", et: "Pärsia baklava" },
    short: {
      en: "Saffron and coconut baklava, with or without pistachio.",
      et: "Safrani-kookosebaklava, pistaatsiaga või ilma.",
    },
    story: [
      {
        en: "Persian baklava is fragrant rather than heavy. This one is scented with saffron and made with coconut; one version adds pistachio.",
        et: "Pärsia baklava on pigem lõhnav kui raske. See siin on lõhnastatud safraniga ja valmistatud kookosega; ühes variandis lisandub pistaatsia.",
      },
      {
        en: "In Iran, baklava is cut into small pieces and offered with tea, and it has a special place on the table at Nowruz, the Persian New Year.",
        et: "Iraanis lõigatakse baklava väikesteks tükkideks ja pakutakse tee kõrvale ning sellel on eriline koht Nowruzi ehk Pärsia uusaasta laual.",
      },
    ],
    ingredients: [
      { en: "Saffron", et: "Safran" },
      { en: "Coconut", et: "Kookos" },
      { en: "Pistachio (in one version)", et: "Pistaatsia (ühes variandis)" },
    ],
    flavorNote: {
      en: "Golden and fragrant, with the warm, honeyed aroma of saffron and the soft sweetness of coconut. Pistachio adds a gentle nuttiness and a little bite.",
      et: "Kuldne ja lõhnav, safrani sooja meekarva aroomi ja kookose pehme magususega. Pistaatsia lisab õrna pähklisust ja kerget krõmpsu.",
    },
    flavor: [
      { en: "Fragrant", et: "Lõhnav" },
      { en: "Golden", et: "Kuldne" },
      { en: "Sweet", et: "Magus" },
    ],
    images: [
      {
        url: baklava.url,
        alt: {
          en: "A box of Persian coconut baklava squares topped with pistachio and rose petals",
          et: "Karp Pärsia kookosebaklava ruutudega, peal pistaatsia ja roosi kroonlehed",
        },
      },
      {
        url: baklavaBox.url,
        alt: {
          en: "Persian coconut baklava in a Sweet Tallinn window box tied with gold ribbon",
          et: "Pärsia kookosebaklava kuldse paelaga seotud Sweet Tallinna aknaga karbis",
        },
      },
      {
        url: baklavaPieces.url,
        alt: {
          en: "Persian baklava before and after it is finished with pistachio and rose petals",
          et: "Pärsia baklava enne ja pärast pistaatsia ja roosi kroonlehtedega viimistlemist",
        },
      },
    ],
    featured: true,
  },
  {
    slug: "saffron-rosewater-pistachio-cake",
    category: "cakes",
    name: {
      en: "Persian Saffron, Rosewater & Pistachio Cake",
      et: "Pärsia safrani-, roosivee- ja pistaatsiakook",
    },
    short: {
      en: "The three great flavours of Persian pastry in one cake.",
      et: "Pärsia kondiitrikunsti kolm suurt maitset ühes koogis.",
    },
    story: [
      {
        en: "Saffron, rosewater and pistachio are the heart of Persian sweets. This cake brings all three together: golden from saffron, perfumed with rosewater and finished with pistachio.",
        et: "Safran, roosivesi ja pistaatsia on Pärsia maiustuste süda. See kook toob kõik kolm kokku: safranist kuldne, roosiveest lõhnav ja pistaatsiaga viimistletud.",
      },
      {
        en: "A cake of this kind is often called Persian love cake.",
        et: "Sellist kooki nimetatakse sageli Pärsia armastuskoogiks.",
      },
    ],
    ingredients: [
      { en: "Saffron", et: "Safran" },
      { en: "Rosewater", et: "Roosivesi" },
      { en: "Pistachio", et: "Pistaatsia" },
      { en: "Rose petals", et: "Roosi kroonlehed" },
    ],
    flavorNote: {
      en: "Warm saffron and floral rosewater on a soft, tender crumb, finished with the gentle crunch of ground pistachio. Aromatic and perfumed rather than heavy.",
      et: "Soe safran ja lilleline roosivesi pehmes õrnas koogipõhjas, mida viimistleb jahvatatud pistaatsia kerge krõmps. Pigem aromaatne ja lõhnav kui raske.",
    },
    flavor: [
      { en: "Floral", et: "Lilleline" },
      { en: "Warm", et: "Soe" },
      { en: "Nutty", et: "Pähkline" },
    ],
    images: [
      {
        url: saffronCake.url,
        alt: {
          en: "Saffron ring cake seen from above, topped with ground pistachio and rose petals",
          et: "Safranine rõngaskook ülaltvaates, kaetud jahvatatud pistaatsia ja roosi kroonlehtedega",
        },
      },
      {
        url: saffronCakeSide.url,
        alt: {
          en: "Persian saffron, rosewater and pistachio ring cake on a gold cake board",
          et: "Pärsia safrani-, roosivee- ja pistaatsia-rõngaskook kuldsel koogialusel",
        },
      },
    ],
    featured: true,
  },
  {
    slug: "carrot-walnut-cinnamon-cake",
    category: "cakes",
    name: {
      en: "Carrot, Walnut & Cinnamon Cake",
      et: "Porgandi-, kreeka pähkli ja kaneelikook",
    },
    short: {
      en: "A warmly spiced cake, classic or with cream cheese frosting.",
      et: "Soojalt vürtsine kook, klassikaline või toorjuustukreemiga.",
    },
    story: [
      {
        en: "Carrot cake is a long-standing favourite of home baking, loved for its warm spice. This one was made with carrot, walnut and cinnamon, either classic or finished with cream cheese frosting.",
        et: "Porgandikook on koduküpsetajate kauaaegne lemmik, mida armastatakse sooja vürtsikuse pärast. See siin valmis porgandi, kreeka pähklite ja kaneeliga – kas klassikalisena või toorjuustukreemiga viimistletult.",
      },
      {
        en: "It was topped with caramelized raisins and walnuts.",
        et: "Kooki kaunistasid karamellistatud rosinad ja kreeka pähklid.",
      },
    ],
    ingredients: [
      { en: "Carrot", et: "Porgand" },
      { en: "Walnut", et: "Kreeka pähkel" },
      { en: "Cinnamon", et: "Kaneel" },
      { en: "Caramelized raisins", et: "Karamellistatud rosinad" },
      { en: "Cream cheese frosting (in one version)", et: "Toorjuustukreem (ühes variandis)" },
    ],
    flavorNote: {
      en: "Warmly spiced with cinnamon, with a soft, tender crumb and the gentle crunch of walnut. Caramelized raisins add a deep, toffee-like sweetness.",
      et: "Kaneelist soojalt vürtsine, pehme ja õrna koogipõhjaga, milles on tunda kreeka pähkli kerget krõmpsu. Karamellistatud rosinad lisavad sügavat iirisemaitselist magusust.",
    },
    flavor: [
      { en: "Warmly spiced", et: "Soojalt vürtsine" },
      { en: "Nutty", et: "Pähkline" },
    ],
    images: [
      {
        url: carrotCake.url,
        alt: {
          en: "Carrot ring cake topped with caramelized raisins and walnuts",
          et: "Porgandi-rõngaskook karamellistatud rosinate ja kreeka pähklitega",
        },
      },
    ],
  },
  {
    slug: "chocolate-bibi-cake",
    category: "cakes",
    name: { en: "Chocolate Bibi Cake", et: "Šokolaadine Bibi kook" },
    short: {
      en: "A chocolate cake for those who like it rich.",
      et: "Šokolaadikook neile, kes armastavad rikkalikku maitset.",
    },
    story: [
      {
        en: "A deeply chocolate layer cake: soft sponge layered with chocolate cream, covered in fine chocolate crumbs and finished with piped chocolate cream.",
        et: "Sügavalt šokolaadine kihiline kook: pehme biskviit vaheldumisi šokolaadikreemiga, kaetud peene šokolaadipuruga ja kaunistatud pritsitud šokolaadikreemiga.",
      },
    ],
    ingredients: [
      { en: "Chocolate", et: "Šokolaad" },
      { en: "Sponge cake", et: "Biskviit" },
      { en: "Chocolate cream", et: "Šokolaadikreem" },
    ],
    flavorNote: {
      en: "Rich and deeply chocolatey, with soft sponge, smooth cream between the layers and a fine crumb coating that melts on the tongue.",
      et: "Rikkalik ja sügavalt šokolaadine: pehme biskviit, siidine kreem kihtide vahel ja peen purukate, mis sulab keelel.",
    },
    flavor: [
      { en: "Rich", et: "Rikkalik" },
      { en: "Chocolate", et: "Šokolaadine" },
    ],
    images: [
      {
        url: bibiTop.url,
        alt: {
          en: "Chocolate Bibi cake seen from above, covered in chocolate crumbs with two piped lines of chocolate cream",
          et: "Šokolaadine Bibi kook ülaltvaates, kaetud šokolaadipuruga ja kahe pritsitud šokolaadikreemi joonega",
        },
      },
      {
        url: bibiLayers.url,
        alt: {
          en: "Chocolate Bibi cake cut open to show its layers of sponge and chocolate cream",
          et: "Lahti lõigatud šokolaadine Bibi kook, näha on biskviidi- ja šokolaadikreemikihid",
        },
      },
    ],
    featured: true,
  },
  {
    slug: "swiss-rolls",
    category: "cakes",
    name: { en: "Swiss Rolls", et: "Rullbiskviidid" },
    short: {
      en: "Soft sponge rolls — classic vanilla or pistachio cream.",
      et: "Pehmed biskviidirullid – klassikalise vanilli või pistaatsiakreemiga.",
    },
    story: [
      {
        en: "Rolled sponge cakes — known in Iran as rolet — are a familiar sight in Persian pastry shops. These were made with classic vanilla or a pistachio cream filling.",
        et: "Rullbiskviidid – Iraanis tuntud kui rolet – on Pärsia kondiitriärides tuttav vaatepilt. Need siin valmisid klassikalise vanilli või pistaatsiakreemitäidisega.",
      },
      {
        en: "Other versions were filled with seasonal fruits and nuts.",
        et: "Teised variandid said täidiseks hooajalisi puuvilju ja pähkleid.",
      },
    ],
    ingredients: [
      { en: "Sponge cake", et: "Biskviit" },
      { en: "Vanilla", et: "Vanill" },
      { en: "Pistachio cream", et: "Pistaatsiakreem" },
      { en: "Cream", et: "Kreem" },
    ],
    flavorNote: {
      en: "Soft, airy sponge and light cream, with either the gentle warmth of vanilla or the rounded nuttiness of pistachio.",
      et: "Pehme õhuline biskviit ja kerge kreem – kas vanilli õrna soojuse või pistaatsia ümara pähklimaitsega.",
    },
    flavor: [
      { en: "Soft", et: "Pehme" },
      { en: "Light", et: "Kerge" },
      { en: "Creamy", et: "Kreemjas" },
    ],
    images: [
      {
        url: swissBoxes.url,
        alt: {
          en: "Two boxes of Swiss roll slices topped with cream and crushed pistachio",
          et: "Kaks karpi rullbiskviidi viiludega, peal kreem ja purustatud pistaatsia",
        },
      },
      {
        url: swissWhole.url,
        alt: {
          en: "A whole Swiss roll topped with cream, crushed pistachio and a cherry, held on a wooden board",
          et: "Terve rullbiskviit kreemi, purustatud pistaatsia ja kirsiga puidust alusel",
        },
      },
      {
        url: swissStrawberry.url,
        alt: {
          en: "Swiss roll slices topped with cream and fresh strawberries",
          et: "Rullbiskviidi viilud kreemi ja värskete maasikatega",
        },
      },
      {
        url: swissPistachio.url,
        alt: {
          en: "Six Swiss roll slices topped with cream and crushed pistachio in a box, seen from above",
          et: "Kuus rullbiskviidi viilu kreemi ja purustatud pistaatsiaga karbis, ülaltvaates",
        },
      },
    ],
  },
  {
    slug: "persian-barbari-bread",
    category: "bread",
    name: { en: "Persian Barbari Bread", et: "Pärsia barbari leib" },
    short: {
      en: "The classic Persian flatbread, plain or with seeds and dill.",
      et: "Klassikaline Pärsia lameleib, lihtsalt või seemnete ja tilliga.",
    },
    story: [
      {
        en: "Barbari is the everyday bread of Persian mornings: long, golden and ridged. It was baked classic, or topped with sunflower seeds, dill, or both.",
        et: "Barbari on Pärsia hommikute igapäevane leib: pikk, kuldne ja vaoline. See küpsetati klassikalisena või kaeti päevalilleseemnete, tilli või mõlemaga.",
      },
      {
        en: "In Iran it is traditionally eaten fresh at breakfast, with cheese, herbs and sweet tea.",
        et: "Iraanis süüakse seda traditsiooniliselt värskelt hommikusöögiks koos juustu, ürtide ja magusa teega.",
      },
    ],
    ingredients: [
      { en: "Sunflower seeds", et: "Päevalilleseemned" },
      { en: "Dill", et: "Till" },
    ],
    flavorNote: {
      en: "A crisp, golden crust with a soft, airy crumb. The seeds add a toasted, nutty note, and dill a fresh, herbal aroma.",
      et: "Krõbe kuldne koorik ja pehme õhuline sisu. Seemned lisavad röstitud pähklise noodi ning till värske ürdise aroomi.",
    },
    flavor: [
      { en: "Golden", et: "Kuldne" },
      { en: "Savoury", et: "Soolane" },
    ],
    images: [
      {
        url: barbariStack.url,
        alt: {
          en: "A stack of seeded barbari bread, cut to show the soft crumb",
          et: "Virn seemnetega barbari leiba, lõigatud nii, et näha on pehme sisu",
        },
      },
      {
        url: barbariLoaf.url,
        alt: {
          en: "A long barbari loaf topped with seeds and dill",
          et: "Pikk barbari leib seemnete ja tilliga",
        },
      },
      {
        url: barbariBeforeAfter.url,
        alt: {
          en: "Barbari bread before baking, topped with dill and seeds, and after baking",
          et: "Barbari leib enne küpsetamist, kaetud tilli ja seemnetega, ning pärast küpsetamist",
        },
      },
    ],
  },
  {
    slug: "danish-pastry",
    category: "traditional",
    name: { en: "Danish Pastry", et: "Viini saiakesed" },
    short: {
      en: "Glossy cream-filled pastries, a Persian pastry-shop favourite.",
      et: "Läikivad kreemitäidisega saiakesed – Pärsia kondiitriäride lemmik.",
    },
    story: [
      {
        en: "Danish pastry — shirini danmarki in Persian — came to Iran from Europe and became one of the most familiar pastries of Iranian pastry shops, enjoyed with tea.",
        et: "Viini saiake, mida pärsia keeles tuntakse nime all shirini danmarki ehk „Taani maiustus“, jõudis Iraani Euroopast ja sai üheks Iraani kondiitriäride tuntuimaks küpsetiseks, mida nauditakse tee kõrvale.",
      },
      {
        en: "These were filled with cream and finished with a shining glaze and a scattering of sunflower seeds.",
        et: "Need siin täideti kreemiga ning viimistleti läikiva glasuuri ja päevalilleseemnetega.",
      },
    ],
    ingredients: [
      { en: "Cream filling", et: "Kreemitäidis" },
      { en: "Sunflower seeds", et: "Päevalilleseemned" },
    ],
    flavorNote: {
      en: "Soft and tender, with a glossy, lightly sweet surface, a smooth cream centre and the mild nuttiness of sunflower seeds.",
      et: "Pehme ja õrn, läikiva kergelt magusa pinna, siidise kreemisüdame ja päevalilleseemnete maheda pähklisusega.",
    },
    flavor: [
      { en: "Soft", et: "Pehme" },
      { en: "Lightly sweet", et: "Kergelt magus" },
      { en: "Creamy", et: "Kreemjas" },
    ],
    images: [
      {
        url: danishPastry.url,
        alt: {
          en: "Glossy golden Danish pastries topped with sunflower seeds, one showing its cream filling",
          et: "Läikivad kuldsed Viini saiakesed päevalilleseemnetega, ühest paistab kreemitäidis",
        },
      },
    ],
  },
  {
    slug: "shirini-keshmeshi",
    category: "traditional",
    name: {
      en: "Shirini Keshmeshi (Persian Raisin Cookies)",
      et: "Shirini Keshmeshi (Pärsia rosinaküpsised)",
    },
    short: {
      en: "Classic Persian raisin cookies, made to go with tea.",
      et: "Klassikalised Pärsia rosinaküpsised tee kõrvale.",
    },
    story: [
      {
        en: "Shirini keshmeshi are among the most familiar cookies of Iranian pastry shops and home kitchens: small, round and dotted with raisins, a classic companion to a glass of tea.",
        et: "Shirini keshmeshi on Iraani kondiitriäride ja koduköökide ühed tuntuimad küpsised: väikesed, ümarad ja rosinatega pikitud – klassikaline kaaslane klaasile teele.",
      },
      {
        en: "The dough was piped by hand into small rounds before baking.",
        et: "Taigen pritsiti enne küpsetamist käsitsi väikesteks ümarateks küpsisteks.",
      },
    ],
    ingredients: [{ en: "Raisins", et: "Rosinad" }],
    flavorNote: {
      en: "Lightly crisp at the edge and tender in the middle, with a mellow sweetness and small, juicy bursts of raisin.",
      et: "Servast kergelt krõbe ja keskelt pehme, maheda magususe ja väikeste mahlaste rosinatega.",
    },
    flavor: [
      { en: "Tender", et: "Õrn" },
      { en: "Mellow", et: "Mahe" },
      { en: "Fruity", et: "Puuviljane" },
    ],
    images: [
      {
        url: shiriniKeshmeshi.url,
        alt: {
          en: "A white plate of Persian raisin cookies on a red Persian carpet",
          et: "Valge taldrik Pärsia rosinaküpsistega punasel Pärsia vaibal",
        },
      },
      {
        url: shiriniKeshmeshiDough.url,
        alt: {
          en: "Raisins folded into cookie dough above freshly baked Persian raisin cookies",
          et: "Küpsisetaignasse segatud rosinad ja nende all värskelt küpsetatud Pärsia rosinaküpsised",
        },
      },
    ],
  },
  {
    slug: "pistachio-cheesecake",
    category: "cheesecakes",
    name: { en: "Pistachio Cheesecake", et: "Pistaatsia-juustukook" },
    short: {
      en: "A cheesecake crowned with ground pistachio.",
      et: "Jahvatatud pistaatsiaga kroonitud juustukook.",
    },
    story: [
      {
        en: "Pistachio is one of the defining flavours of Persian pastry. Here it meets a European classic: a cheesecake on a crumb base, covered with ground pistachio and finished with fresh raspberries.",
        et: "Pistaatsia on üks Pärsia kondiitrikunsti iseloomulikumaid maitseid. Siin kohtub see Euroopa klassikaga: purupõhjal juustukook, mis on kaetud jahvatatud pistaatsiaga ja kaunistatud värskete vaarikatega.",
      },
    ],
    ingredients: [
      { en: "Pistachio", et: "Pistaatsia" },
      { en: "Biscuit crumb base", et: "Küpsisepurust põhi" },
      { en: "Raspberries", et: "Vaarikad" },
    ],
    flavorNote: {
      en: "Creamy and smooth, with the rounded, nutty flavour of pistachio, a crumbly base and the bright acidity of raspberry.",
      et: "Kreemjas ja siidine, pistaatsia ümara pähklimaitse, mureda põhja ja vaarika särtsaka happesusega.",
    },
    flavor: [
      { en: "Creamy", et: "Kreemjas" },
      { en: "Nutty", et: "Pähkline" },
      { en: "Fresh", et: "Värske" },
    ],
    images: [
      {
        url: pistachioCheesecake.url,
        keep: "left",
        alt: {
          en: "Pistachio cheesecake topped with ground pistachio, a crumb edge and fresh raspberries",
          et: "Pistaatsia-juustukook jahvatatud pistaatsia, puruserva ja värskete vaarikatega",
        },
      },
    ],
  },
  {
    slug: "san-sebastian-cheesecake",
    category: "cheesecakes",
    name: { en: "San Sebastian Cheesecake", et: "San Sebastiáni juustukook" },
    short: {
      en: "The burnt-top cheesecake of the Basque Country.",
      et: "Baskimaa kõrbenud pealispinnaga juustukook.",
    },
    story: [
      {
        en: "San Sebastian cheesecake comes from the Basque city of San Sebastián in Spain. It is known for its deeply caramelised, almost burnt top and soft, creamy centre, and it is made without a biscuit base.",
        et: "San Sebastiáni juustukook pärineb Hispaaniast Baskimaalt San Sebastiáni linnast. Seda tuntakse tugevalt karamellistunud, peaaegu kõrbenud pealispinna ja pehme kreemja sisu järgi ning see valmib ilma küpsisepõhjata.",
      },
      {
        en: "This one was served with vanilla sauce and blueberries.",
        et: "Seda siin serveeriti vanillikastme ja mustikatega.",
      },
    ],
    ingredients: [
      { en: "Vanilla sauce", et: "Vanillikaste" },
      { en: "Blueberries", et: "Mustikad" },
    ],
    flavorNote: {
      en: "A dark, caramelised surface with a gentle bitterness gives way to a soft, creamy centre. Vanilla sauce adds sweetness, and blueberries a fresh, tart contrast.",
      et: "Tume karamellistunud pealispind oma õrna mõrkjusega peidab pehmet kreemjat sisu. Vanillikaste lisab magusust ning mustikad värsket hapukat kontrasti.",
    },
    flavor: [
      { en: "Caramelised", et: "Karamelline" },
      { en: "Creamy", et: "Kreemjas" },
      { en: "Vanilla", et: "Vanilline" },
    ],
    images: [
      {
        url: sanSebastianSlice.url,
        alt: {
          en: "A slice of San Sebastian cheesecake on a plate with blueberries and vanilla sauce",
          et: "Viil San Sebastiáni juustukooki taldrikul mustikate ja vanillikastmega",
        },
      },
      {
        url: sanSebastianWhole.url,
        alt: {
          en: "Whole San Sebastian cheesecake topped with vanilla sauce and blueberries",
          et: "Terve San Sebastiáni juustukook vanillikastme ja mustikatega",
        },
      },
      {
        url: sanSebastianSliced.url,
        alt: {
          en: "San Sebastian cheesecake cut into slices, each topped with blueberries",
          et: "Viiludeks lõigatud San Sebastiáni juustukook, igal viilul mustikad",
        },
      },
    ],
  },
  {
    slug: "caramel-cheesecake",
    category: "cheesecakes",
    name: { en: "Caramel Cheesecake", et: "Karamelli-juustukook" },
    short: {
      en: "A cheesecake finished with caramel.",
      et: "Karamelliga viimistletud juustukook.",
    },
    story: [
      {
        en: "A cheesecake in the classic style, finished with caramel. Some slices were topped with swirls of caramel, others with biscuit crumbs.",
        et: "Klassikalises stiilis juustukook, mis on viimistletud karamelliga. Osa viile kaunistati karamellikeeristega, teised küpsisepuruga.",
      },
    ],
    ingredients: [
      { en: "Caramel", et: "Karamell" },
      { en: "Biscuit crumbs", et: "Küpsisepuru" },
    ],
    flavorNote: {
      en: "Smooth and creamy, with the deep, toasted sweetness of caramel and a light crunch from the biscuit crumbs.",
      et: "Siidine ja kreemjas, karamelli sügava röstise magususe ja küpsisepuru kerge krõmpsuga.",
    },
    flavor: [
      { en: "Creamy", et: "Kreemjas" },
      { en: "Caramel", et: "Karamelline" },
    ],
    images: [
      {
        url: caramelCheesecakeCrumb.url,
        alt: {
          en: "Caramel cheesecake slices seen from above, some topped with biscuit crumbs",
          et: "Karamelli-juustukoogi viilud ülaltvaates, osal peal küpsisepuru",
        },
      },
      {
        url: caramelCheesecakeSwirl.url,
        alt: {
          en: "Sliced caramel cheesecake in a round tray with caramel swirls and dark crumbs",
          et: "Viilutatud karamelli-juustukook ümmargusel alusel karamellikeeriste ja tumeda puruga",
        },
      },
      {
        url: caramelCheesecake.url,
        alt: {
          en: "A caramel-topped cheesecake cut into slices on a wooden table, one slice on a plate",
          et: "Karamelliga kaetud viiludeks lõigatud juustukook puidust laual, üks viil taldrikul",
        },
      },
    ],
  },
  {
    slug: "oreo-cheesecake",
    category: "cheesecakes",
    name: { en: "Oreo Cheesecake", et: "Oreo juustukook" },
    short: {
      en: "A creamy cheesecake with dark cocoa biscuits.",
      et: "Kreemjas juustukook tumedate kakaoküpsistega.",
    },
    story: [
      {
        en: "A modern favourite that pairs a creamy cheesecake with the dark cocoa biscuit known around the world. It was finished with whole Oreo biscuits and fresh berries.",
        et: "Tänapäevane lemmik, mis ühendab kreemja juustukoogi kogu maailmas tuntud tumeda kakaoküpsisega. Kook viimistleti tervete Oreo küpsiste ja värskete marjadega.",
      },
    ],
    ingredients: [
      { en: "Oreo biscuits", et: "Oreo küpsised" },
      { en: "Fresh berries", et: "Värsked marjad" },
    ],
    flavorNote: {
      en: "Creamy and mild, set against the dark cocoa note and crunch of the biscuits, with berries for freshness.",
      et: "Kreemjas ja mahe, vastukaaluks küpsiste tume kakaonoot ja krõmps ning marjade värskus.",
    },
    flavor: [
      { en: "Creamy", et: "Kreemjas" },
      { en: "Cocoa", et: "Kakaone" },
    ],
    images: [
      {
        url: oreoCheesecake.url,
        alt: {
          en: "A cheesecake on a white plate, topped with Oreo biscuits and berries, seen from above",
          et: "Juustukook valgel taldrikul Oreo küpsiste ja marjadega, ülaltvaates",
        },
      },
    ],
  },
  {
    slug: "chocolate-cheesecake",
    category: "cheesecakes",
    name: { en: "Chocolate Cheesecake", et: "Šokolaadi-juustukook" },
    short: {
      en: "A cheesecake for chocolate lovers.",
      et: "Juustukook šokolaadisõpradele.",
    },
    story: [
      {
        en: "A cheesecake for chocolate lovers, cut into slices and finished with chocolate pearls or fine crumbs.",
        et: "Juustukook šokolaadisõpradele – viiludeks lõigatud ning viimistletud šokolaadipärlite või peene puruga.",
      },
    ],
    ingredients: [
      { en: "Chocolate", et: "Šokolaad" },
      { en: "Chocolate pearls", et: "Šokolaadipärlid" },
    ],
    flavorNote: {
      en: "Dense and velvety, with a deep cocoa flavour and a rounded sweetness; the pearls add a little crunch.",
      et: "Tihe ja sametine, sügava kakaomaitse ja ümara magususega; pärlid lisavad kerget krõmpsu.",
    },
    flavor: [
      { en: "Velvety", et: "Sametine" },
      { en: "Chocolate", et: "Šokolaadine" },
    ],
    images: [
      {
        url: chocolateCheesecake.url,
        alt: {
          en: "A sliced chocolate cheesecake seen from above, some slices topped with chocolate pearls and crumbs",
          et: "Viilutatud šokolaadi-juustukook ülaltvaates, osal viiludel šokolaadipärlid ja puru",
        },
      },
    ],
  },
  {
    slug: "biscoff-cake",
    category: "modern",
    name: { en: "Biscoff Cake", et: "Biscoffi kook" },
    short: {
      en: "Layers of biscuit and cream.",
      et: "Küpsise- ja kreemikihid.",
    },
    story: [
      {
        en: "Biscoff is the caramelised, lightly spiced biscuit from Belgium that has become a favourite of modern pastry. In this cake, layers of biscuit and cream were finished with biscuit crumbs and strawberry.",
        et: "Biscoff on Belgiast pärit karamelline ja kergelt vürtsine küpsis, millest on saanud tänapäevase kondiitrikunsti lemmik. Selles koogis vahelduvad küpsise- ja kreemikihid, viimistluseks küpsisepuru ja maasikas.",
      },
    ],
    ingredients: [
      { en: "Biscoff biscuits", et: "Biscoffi küpsised" },
      { en: "Cream", et: "Kreem" },
      { en: "Strawberry", et: "Maasikas" },
    ],
    flavorNote: {
      en: "Caramelised and gently spiced, with soft layers of cream and biscuit and a fresh note of strawberry.",
      et: "Karamelline ja õrnalt vürtsine, pehmete kreemi- ja küpsisekihtide ning maasika värske noodiga.",
    },
    flavor: [
      { en: "Caramelised", et: "Karamelline" },
      { en: "Gently spiced", et: "Õrnalt vürtsine" },
      { en: "Creamy", et: "Kreemjas" },
    ],
    images: [
      {
        url: biscoff.url,
        alt: {
          en: "Layers of dark biscuit and cream topped with a strawberry and biscuit crumbs",
          et: "Tumeda küpsise ja kreemi kihid, peal maasikas ja küpsisepuru",
        },
      },
      {
        url: biscoffRing.url,
        alt: {
          en: "A ring-shaped cake seen from above, decorated with strawberries, biscuits and chocolate",
          et: "Rõngakujuline kook ülaltvaates, kaunistatud maasikate, küpsiste ja šokolaadiga",
        },
      },
    ],
  },
  {
    slug: "tiramisu",
    category: "modern",
    name: { en: "Tiramisu", et: "Tiramisu" },
    short: {
      en: "The Italian classic, ringed with ladyfingers.",
      et: "Itaalia klassika, ümbritsetud savoiardi-küpsistega.",
    },
    story: [
      {
        en: "Tiramisu is one of Italy's best-known desserts; its name means “pick me up”. It is traditionally made by layering coffee-soaked ladyfingers with mascarpone cream.",
        et: "Tiramisu on üks Itaalia tuntumaid magustoite; selle nimi tähendab „tõsta mind üles“. Traditsiooniliselt valmib see kohvis immutatud savoiardi-küpsiste ja mascarpone-kreemi kihtidest.",
      },
      {
        en: "This one was made round, ringed with ladyfingers and tied with a ribbon.",
        et: "See siin valmis ümmargusena, ümbritsetud savoiardi-küpsistega ja seotud paelaga.",
      },
    ],
    ingredients: [
      { en: "Ladyfingers", et: "Savoiardi-küpsised" },
      { en: "Cream", et: "Kreem" },
    ],
    flavorNote: {
      en: "Soft and creamy, with light, airy layers and the delicate sponge of the ladyfingers.",
      et: "Pehme ja kreemjas, kergete õhuliste kihtide ja savoiardi-küpsiste õrna biskviidiga.",
    },
    flavor: [
      { en: "Creamy", et: "Kreemjas" },
      { en: "Light", et: "Kerge" },
    ],
    images: [
      {
        url: tiramisu.url,
        alt: {
          en: "A round tiramisu ringed with ladyfingers and tied with a red ribbon",
          et: "Ümmargune tiramisu, ümbritsetud savoiardi-küpsistega ja seotud punase paelaga",
        },
      },
    ],
  },
  {
    slug: "new-york-cookies",
    category: "modern",
    name: { en: "New York Cookies", et: "New Yorgi küpsised" },
    short: {
      en: "Thick cookies with chunks of chocolate.",
      et: "Paksud küpsised šokolaaditükkidega.",
    },
    story: [
      {
        en: "New York cookies take their name from the thick, generous cookies made famous by the city's bakeries: baked large, with a soft centre.",
        et: "New Yorgi küpsised on saanud nime paksude heldete küpsiste järgi, mille tegid kuulsaks selle linna pagaritöökojad: suured ja pehme südamega.",
      },
      {
        en: "These were topped with chunks of chocolate.",
        et: "Need siin kaeti šokolaaditükkidega.",
      },
    ],
    ingredients: [{ en: "Chocolate chunks", et: "Šokolaaditükid" }],
    flavorNote: {
      en: "Crisp at the edge and soft in the middle, with generous pieces of melting chocolate.",
      et: "Servast krõbe ja keskelt pehme, heldete sulava šokolaadi tükkidega.",
    },
    flavor: [
      { en: "Soft-centred", et: "Pehme südamega" },
      { en: "Chocolate", et: "Šokolaadine" },
    ],
    images: [
      {
        url: nyCookies.url,
        alt: {
          en: "A red plate piled with cookies topped with chunks of chocolate",
          et: "Punane taldrik šokolaaditükkidega küpsistega",
        },
      },
      {
        url: nyCookiesTray.url,
        alt: {
          en: "Chocolate chunk cookies on baking paper, seen from above",
          et: "Šokolaaditükkidega küpsised küpsetuspaberil, ülaltvaates",
        },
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
