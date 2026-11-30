// Static demo content. Swap with a CMS later — the shape is ready for it.

const u = (id: string, w = 1600) =>
  `https://images.unsplash.com/${id}?auto=format&fit=crop&crop=faces,center&w=${w}&q=80`;

export const media = {
  cover: u("photo-1571513722275-4b41940f54b8", 1800),
  manifesto: u("photo-1509319117193-57bab727e09d", 2200),
  about: u("photo-1551232864-3f0890e580d9", 2200),
};

/** Same photo, framed to an exact shape (w:h). */
const framed = (id: string, w: number, rw: number, rh: number) =>
  `https://images.unsplash.com/${id}?auto=format&fit=crop&crop=faces,center&w=${w}&h=${Math.round((w * rh) / rw)}&q=75`;

/** Opening statement: words with small photographs set between them. */
export const statement = [
  {
    before: "Diagnose",
    after: "the brand,",
    italic: false,
    image: u("photo-1523381210434-271e8be1f52b", 600),
  },
  {
    before: "treat",
    after: "the store,",
    italic: false,
    image: u("photo-1516762689617-e1cffcef479d", 600),
  },
  {
    before: "grow",
    after: "the sales.",
    italic: false,
    image: u("photo-1525507119028-ed4c629a60a3", 600),
  },
];

/** Who the practice is for. */
export const audiences = [
  "Vintage resellers",
  "Wholesalers",
  "Retailers",
  "Independent labels",
];

/** The three departments of the practice: what it looks like when something is wrong, and what we do about it. */
export const services = [
  {
    id: "brand",
    name: "Brand building",
    symptoms: [
      "Great stock, forgettable name",
      "Looks like every other seller",
      "Photos that undersell the clothes",
    ],
    treatment: [
      "Naming and identity",
      "Photography and lookbook direction",
      "Tone of voice and packaging",
      "Social and launch planning",
    ],
  },
  {
    id: "sales",
    name: "Sales",
    symptoms: [
      "Visitors, but no checkouts",
      "Wholesale buyers go quiet",
      "Drops that sell out too slowly",
    ],
    treatment: [
      "Pricing and product pages",
      "Line sheets and buyer outreach",
      "Email, drops and restocks",
      "Marketplace listings",
    ],
  },
  {
    id: "development",
    name: "Store development",
    symptoms: [
      "A slow, template-looking store",
      "Stuck on the wrong platform",
      "No way to take wholesale orders",
    ],
    treatment: [
      "Shopify and Wix builds",
      "Custom storefronts",
      "Platform migrations",
      "Wholesale and B2B portals",
    ],
    platforms: ["Shopify", "Wix", "Custom", "WooCommerce", "Squarespace"],
  },
];

/** How a project runs, start to finish. */
export const process = [
  {
    name: "Diagnose",
    note: "A free first look at your brand, store and numbers.",
  },
  {
    name: "Prescribe",
    note: "A short plan: what to fix first and what it costs.",
  },
  { name: "Treat", note: "We design, build and launch, with you in the room." },
  { name: "Check-up", note: "Monthly reviews so the results hold." },
];

export const contactHref = "mailto:hello@fusionfad.com?subject=Consultation";

export type SellerType =
  | "Vintage reseller"
  | "Wholesaler"
  | "Retailer"
  | "Independent label";
export const sellerTypes: SellerType[] = [
  "Vintage reseller",
  "Wholesaler",
  "Retailer",
  "Independent label",
];

export type Seller = { handle: string; name: string; type: SellerType };

/** Demo sellers who appear on the board before anyone uploads. */
export const seedSellers: Seller[] = [
  {
    handle: "bombay-vintage-co",
    name: "Bombay Vintage Co.",
    type: "Vintage reseller",
  },
  {
    handle: "loomhouse-wholesale",
    name: "Loomhouse Wholesale",
    type: "Wholesaler",
  },
  { handle: "atelier-noor", name: "Atelier Noor", type: "Retailer" },
  { handle: "second-stitch", name: "Second Stitch", type: "Vintage reseller" },
  { handle: "kora-studio", name: "Kora Studio", type: "Independent label" },
  { handle: "the-rail-room", name: "The Rail Room", type: "Retailer" },
];

export type Pin = {
  id: string;
  src: string;
  ratio: string; // "w:h", e.g. "4:5"
  title: string;
  handle: string;
  type: SellerType;
  link?: string;
  createdAt: number;
  local?: boolean; // uploaded in this browser
};

const pin = (
  id: string,
  photo: string,
  ratio: string,
  title: string,
  handle: string,
): Pin => {
  const [rw, rh] = ratio.split(":").map(Number);
  const seller = seedSellers.find((s) => s.handle === handle)!;
  return {
    id,
    src: framed(photo, 640, rw, rh),
    ratio,
    title,
    handle,
    type: seller.type,
    createdAt: Date.UTC(2026, 10, 20) - Number(id.slice(1)) * 3.6e6,
  };
};

/** Board pins shown to everyone. Uploads from this browser appear above them. */
export const seedPins: Pin[] = [
  pin(
    "s1",
    "photo-1612336307429-8a898d10e223",
    "9:16",
    "Red crepe gown, one of one",
    "atelier-noor",
  ),
  pin(
    "s2",
    "photo-1520006403909-838d6b92c22e",
    "1:1",
    "Printed silk, rail of forty",
    "loomhouse-wholesale",
  ),
  pin(
    "s3",
    "photo-1581044777550-4cfa60707c03",
    "4:5",
    "Tulle blouse, 90s",
    "bombay-vintage-co",
  ),
  pin(
    "s4",
    "photo-1600091166971-7f9faad6c1e2",
    "3:4",
    "Check wool suit, deadstock",
    "second-stitch",
  ),
  pin(
    "s5",
    "photo-1566174053879-31528523f8ae",
    "4:5",
    "Plum velvet drop",
    "kora-studio",
  ),
  pin(
    "s6",
    "photo-1532453288672-3a27e9be9efd",
    "16:9",
    "Shop window, Saturday",
    "the-rail-room",
  ),
  pin(
    "s7",
    "photo-1534528741775-53994a69daeb",
    "2:3",
    "Navy merino, studio",
    "kora-studio",
  ),
  pin(
    "s8",
    "photo-1502716119720-b23a93e5fe1b",
    "9:16",
    "Polka silk, bias cut",
    "bombay-vintage-co",
  ),
  pin(
    "s9",
    "photo-1516762689617-e1cffcef479d",
    "1:1",
    "Knitwear bundle, 25 pcs",
    "loomhouse-wholesale",
  ),
  pin(
    "s10",
    "photo-1562572159-4efc207f5aff",
    "4:5",
    "Ink cotton set",
    "atelier-noor",
  ),
  pin(
    "s11",
    "photo-1524504388940-b1c1722653e1",
    "3:4",
    "Sheer organza top",
    "second-stitch",
  ),
  pin(
    "s12",
    "photo-1617137968427-85924c800a22",
    "2:3",
    "Cobalt two-piece",
    "the-rail-room",
  ),
  pin(
    "s13",
    "photo-1525507119028-ed4c629a60a3",
    "4:3",
    "Denim and stripes, flat lay",
    "bombay-vintage-co",
  ),
  pin(
    "s14",
    "photo-1495385794356-15371f348c31",
    "9:16",
    "Teal satin jumpsuit",
    "kora-studio",
  ),
  pin(
    "s15",
    "photo-1550614000-4895a10e1bfd",
    "4:5",
    "Sequin co-ords, mixed sizes",
    "loomhouse-wholesale",
  ),
  pin(
    "s16",
    "photo-1621072156002-e2fccdc0b176",
    "3:4",
    "White shirt, grey trouser",
    "the-rail-room",
  ),
  pin(
    "s17",
    "photo-1558171813-4c088753af8f",
    "1:1",
    "Washed oxford, restock",
    "atelier-noor",
  ),
  pin(
    "s18",
    "photo-1475180098004-ca77a66827be",
    "4:5",
    "Stone knit, one size",
    "second-stitch",
  ),
];

/** Hero cover looks. They rotate on a slow loop behind the wordmark. */
export const looks = [
  {
    image: u("photo-1611042553365-9b101441c135", 2400),
    caption: "Cream linen, soft felt",
    alt: "Model in a felt hat and cream linen shirt",
  },
  {
    image: u("photo-1618244972963-dbee1a7edc95", 2400),
    caption: "Camel wool against the ivy",
    alt: "Model in a long camel coat beside an ivy-covered wall",
  },
  {
    image: u("photo-1485462537746-965f33f7f6a7", 2400),
    caption: "A rose coat in the arcade",
    alt: "Model in a pink wool coat walking through a stone arcade",
  },
];

export type Article = {
  slug: string;
  title: string;
  dek: string;
  category: string;
  author: string;
  date: string;
  read: string;
  image: string;
  body: string[];
};

export const articles: Article[] = [
  {
    slug: "the-quiet-return-of-tailoring",
    title: "The quiet return of tailoring",
    dek: "Sharp shoulders are out. Soft structure, long lines and a lot of patience are in.",
    category: "Runway",
    author: "Meera Kapoor",
    date: "Nov 24, 2026",
    read: "6 min",
    image: u("photo-1571513722275-4b41940f54b8"),
    body: [
      "Walk through any atelier this season and you'll hear the same word repeated: ease. The suit, long a uniform of power, is being cut for the body that moves inside it.",
      "Designers are dropping the padding and lengthening the jacket, letting wool fall from the shoulder rather than sit on it. The result looks effortless, which is exactly how hard it is to make.",
      "What ties the collections together is restraint. One colour, one fabric, one idea carried all the way through. It's a reminder that the most modern thing a garment can do is last.",
    ],
  },
  {
    slug: "handloom-is-the-new-luxury",
    title: "Handloom is the new luxury",
    dek: "Inside the weaving clusters turning centuries of craft into the most wanted fabric of the year.",
    category: "Craft",
    author: "Arjun Rao",
    date: "Nov 18, 2026",
    read: "9 min",
    image: u("photo-1520006403909-838d6b92c22e"),
    body: [
      "In a small village outside Varanasi, a single sari can take six weeks. The loom clacks from morning until the light goes, and nothing about the rhythm has changed in generations.",
      "What has changed is who's watching. A new generation of labels is partnering directly with weavers, paying fairly, and putting the maker's name on the label.",
      "The appeal is simple: in a world of instant everything, a fabric that holds time inside it feels like the rarest thing you can own.",
    ],
  },
  {
    slug: "white-shirt-forty-ways",
    title: "One white shirt, forty ways",
    dek: "Our editors spent a month with a single shirt. Here's everything it became.",
    category: "Style",
    author: "Sana Iyer",
    date: "Nov 12, 2026",
    read: "4 min",
    image: u("photo-1617019114583-affb34d1b3cd"),
    body: [
      "It started as a dare: could one crisp poplin shirt carry an entire month of dressing? By day thirty, the answer was obvious.",
      "Tucked into wide trousers for the office, knotted over a slip skirt for dinner, worn open as a jacket at the beach. The shirt adapted every time.",
      "The lesson isn't about the shirt. It's about buying fewer, better things and getting creative with what's already in the wardrobe.",
    ],
  },
  {
    slug: "the-colour-of-the-season-is-stone",
    title: "The colour of the season is stone",
    dek: "Neither grey nor beige, the in-between shade quietly running every collection.",
    category: "Trends",
    author: "Kabir Malhotra",
    date: "Nov 06, 2026",
    read: "5 min",
    image: u("photo-1475180098004-ca77a66827be"),
    body: [
      "Look closely at the runways and you'll see it everywhere: a warm, chalky neutral that reads differently in every light.",
      "Stone works because it doesn't compete. It lets texture, cut and silhouette do the talking.",
      "Wear it head to toe for maximum calm, or let it ground a single bright piece.",
    ],
  },
  {
    slug: "street-style-mumbai",
    title: "Street style, Mumbai edition",
    dek: "Monsoon-proof layers, borrowed tailoring and the sneakers everyone's queuing for.",
    category: "Street",
    author: "Ishaan Desai",
    date: "Oct 30, 2026",
    read: "7 min",
    image: u("photo-1588117260148-b47818741c74"),
    body: [
      "Mumbai dresses for weather and for each other. The result is a street style that's practical, playful and impossible to copy.",
      "Oversized shirts double as rain layers. Linen trousers are rolled to the ankle. Footwear is chosen for puddles first and looks a very close second.",
      "Above all, it's personal. Nobody here is dressing for a trend report.",
    ],
  },
  {
    slug: "archive-dressing",
    title: "Why everyone is shopping the archive",
    dek: "Vintage stopped being a niche. It became the smartest way to build a wardrobe.",
    category: "Culture",
    author: "Meera Kapoor",
    date: "Oct 22, 2026",
    read: "8 min",
    image: u("photo-1532453288672-3a27e9be9efd"),
    body: [
      "The most interesting pieces at parties this year weren't new. They were found, inherited or hunted down over months.",
      "Archive dressing rewards patience and knowledge. It's a way of owning something nobody else has, with a story already stitched in.",
      "It also happens to be the most sustainable choice in fashion. Good taste and good sense, for once, pointing the same way.",
    ],
  },
];

export const edit = [
  {
    title: "Wool overshirt",
    note: "Black, horn buttons",
    image: u("photo-1507680434567-5739c80be1ac", 1000),
  },
  {
    title: "Wide trouser",
    note: "High rise, pressed crease",
    image: u("photo-1506629082955-511b1aa562c8", 1000),
  },
  {
    title: "Oxford shirt",
    note: "Washed, pale blue",
    image: u("photo-1558171813-4c088753af8f", 1000),
  },
  {
    title: "Silk slip",
    note: "Bias cut, mist",
    image: u("photo-1539008835657-9e8e9680c956", 1000),
  },
  {
    title: "Leather boot",
    note: "Hand-welted, cognac",
    image: u("photo-1479064555552-3ef4979f8908", 1000),
  },
  {
    title: "Merino roll-neck",
    note: "Powder blue, relaxed",
    image: u("photo-1504703395950-b89145a5425b", 1000),
  },
];

/**
 * Winter lookbook. Placement is on a 12-column grid: `col` is "start / span", `drop` pushes a frame down
 * so the page reads like an exhibition wall rather than a uniform grid.
 */
export const lookbook = [
  {
    title: "Rosso",
    note: "Floor-length crepe",
    col: "2 / span 3",
    drop: "0rem",
    ratio: "3 / 4",
    image: u("photo-1612336307429-8a898d10e223", 900),
  },
  {
    title: "Open field",
    note: "Blush tulle",
    col: "6 / span 2",
    drop: "9rem",
    ratio: "4 / 5",
    image: u("photo-1581044777550-4cfa60707c03", 700),
  },
  {
    title: "Plum",
    note: "Velvet, off the shoulder",
    col: "9 / span 4",
    drop: "3rem",
    ratio: "4 / 5",
    image: u("photo-1566174053879-31528523f8ae", 1100),
  },
  {
    title: "Studio blue",
    note: "Navy merino",
    col: "1 / span 2",
    drop: "7rem",
    ratio: "3 / 4",
    image: u("photo-1534528741775-53994a69daeb", 700),
  },
  {
    title: "Black tie, loosened",
    note: "Check wool, satin bow",
    col: "4 / span 4",
    drop: "0rem",
    ratio: "4 / 5",
    image: u("photo-1600091166971-7f9faad6c1e2", 1100),
  },
  {
    title: "Red dot",
    note: "Silk, cut on the bias",
    col: "10 / span 2",
    drop: "12rem",
    ratio: "2 / 3",
    image: u("photo-1502716119720-b23a93e5fe1b", 700),
  },
  {
    title: "Painted wall",
    note: "Ink cotton separates",
    col: "2 / span 3",
    drop: "4rem",
    ratio: "3 / 4",
    image: u("photo-1562572159-4efc207f5aff", 900),
  },
  {
    title: "Sheer",
    note: "Black organza",
    col: "7 / span 2",
    drop: "10rem",
    ratio: "3 / 4",
    image: u("photo-1524504388940-b1c1722653e1", 700),
  },
  {
    title: "Cobalt",
    note: "Two-piece, tailored",
    col: "10 / span 3",
    drop: "0rem",
    ratio: "2 / 3",
    image: u("photo-1617137968427-85924c800a22", 900),
  },
  {
    title: "Teal hour",
    note: "Satin jumpsuit",
    col: "1 / span 4",
    drop: "2rem",
    ratio: "4 / 5",
    image: u("photo-1495385794356-15371f348c31", 1100),
  },
  {
    title: "After dark",
    note: "Sequins, in pairs",
    col: "6 / span 3",
    drop: "11rem",
    ratio: "3 / 4",
    image: u("photo-1550614000-4895a10e1bfd", 900),
  },
  {
    title: "Glass city",
    note: "White shirt, grey trouser",
    col: "11 / span 2",
    drop: "5rem",
    ratio: "3 / 4",
    image: u("photo-1621072156002-e2fccdc0b176", 700),
  },
];

export const categories = [
  "Runway",
  "Craft",
  "Style",
  "Trends",
  "Street",
  "Culture",
];

export const nav = [
  { href: "/", label: "Home" },
  { href: "/#services", label: "Services" },
  { href: "/board", label: "Board" },
  { href: "/journal", label: "Journal" },
  { href: "/about", label: "About" },
];
