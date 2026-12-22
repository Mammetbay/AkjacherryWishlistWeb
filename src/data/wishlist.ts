export type CollageLayout =
  | "editorial-lead-left"
  | "swan-spotlight"
  | "editorial-staggered"
  | "editorial-books-spread"
  | "editorial-dji"
  | "editorial-lead-right"
  | "editorial-trio";

export interface WishlistPhoto {
  src: string;
  alt: string;
  title: string;
  material?: string;
  note?: string;
  fit?: "cover" | "contain" | "contain-dark";
}

export interface WishlistCategory {
  id: string;
  number: string;
  title: string;
  caption: string;
  description: string;
  layout: CollageLayout;
  showJewelleryNote?: boolean;
  tags?: string[];
  secondaryQuote?: string;
  subnote?: string;
  photos: WishlistPhoto[];
}

export const WISHLIST_CATEGORIES: WishlistCategory[] = [
  {
    id: "pandora",
    number: "01",
    title: "Pandora Jewellery",
    caption: "Little pieces of something timeless.",
    description:
      "Any Pandora jewellery is welcome — silver bracelets, delicate charms, necklaces, rings, earrings, or elegant sets crafted in cool silver tones.",
    layout: "editorial-trio",
    showJewelleryNote: true,
    subnote:
      "Silver bracelets · Charms · Necklaces · Rings · Earrings · Elegant sets (sterling silver 925 preferred)",
    photos: [
      {
        src: "/images/pandora/snake-bracelet-590702hv.png",
        alt: "Official Pandora Moments barrel clasp snake chain bracelet in sterling silver 925",
        title: "Moments Snake Chain Bracelet",
        material: "Official Pandora · Sterling Silver 925",
        note: "Classic Pandora barrel-clasp snake chain bracelet (590702HV) in sterling silver 925 — ready for charms.",
        fit: "contain",
      },
      {
        src: "/images/pandora/silver-heart-bracelet.jpg",
        alt: "Delicate silver-tone heart bracelet worn softly on wrist",
        title: "Silver Heart Bracelet",
        material: "Silver-Tone · Editorial Inspiration",
        note: "Dainty silver-tone bracelet mood inspired by romantic Pandora Moments pieces.",
      },
      {
        src: "/images/pandora/silver-rings-dark.jpg",
        alt: "Stacked textured silver rings photographed on dark stone",
        title: "Stacked Silver Bands",
        material: "Silver-Tone · Editorial Inspiration",
        note: "Intricate cool-toned silver bands that layer effortlessly for everyday elegance.",
      },
    ],
  },
  {
    id: "swarovski",
    number: "02",
    title: "Swarovski Jewellery",
    caption: "A little sparkle never hurts.",
    description:
      "Any silver-tone Swarovski piece is welcome, though my strongest preference is the iconic Swan necklace — a timeless crystal silhouette in rhodium finish.",
    layout: "swan-spotlight",
    subnote:
      "Material note: Swarovski pieces shown are rhodium-plated silver-tone metal with clear crystals (not sterling silver 925).",
    photos: [
      {
        src: "/images/swarovski/swan-pendant-front.png",
        alt: "Official Swarovski Iconic Swan Pendant medium white rhodium-plated front view",
        title: "Swarovski Iconic Swan Pendant",
        material: "Official Swarovski · Rhodium-Plated · Article 5647872",
        note: "My strongest wish — the iconic Swarovski Swan with wings aloft, adorned in clear pavé crystals on a sleek rhodium-plated chain.",
      },
      {
        src: "/images/swarovski/swan-necklace.jpg",
        alt: "Official Swarovski Iconic Swan Pendant worn over a black ribbed turtleneck",
        title: "Swan Pendant — Styled",
        material: "Official Swarovski · Rhodium-Plated",
        note: "Effortless sparkle against dark knitwear.",
      },
      {
        src: "/images/swarovski/swan-stud-earrings-studio.png",
        alt: "Official Swarovski Swan stud earrings in white crystal and rhodium plating",
        title: "Swan Stud Earrings",
        material: "Official Swarovski · Rhodium-Plated · Article 5647873",
        note: "Matching signature swan stud earrings encrusted in shimmering clear pavé.",
      },
      {
        src: "/images/swarovski/matrix-tennis-bracelet.png",
        alt: "Official Swarovski Matrix Tennis bracelet round cut white crystal rhodium-plated",
        title: "Matrix Tennis Bracelet",
        material: "Official Swarovski · Rhodium-Plated · Article 5648937",
        note: "A seamless stream of round-cut clear crystals set in polished rhodium plating.",
      },
      {
        src: "/images/swarovski/crystal-heart-necklace.png",
        alt: "Official Swarovski mixed-cut heart crystal necklace in white rhodium finish",
        title: "Crystal Heart Necklace",
        material: "Official Swarovski · Rhodium-Plated · Article 5720857",
        note: "A luminous collar of heart-cut white crystals in cool silver-tone finish.",
      },
    ],
  },
  {
    id: "duman",
    number: "03",
    title: "Duman Jewellery",
    caption: "Anything beautiful from Duman Jewellery.",
    description:
      "Any silver or white-silver piece from Duman Jewellery — necklaces, rings, bracelets, earrings, and refined everyday pieces.",
    layout: "editorial-trio",
    subnote:
      "Editorial silver inspirations shown here — necklaces, rings, bracelets, and earrings in cool silver tones.",
    photos: [
      {
        src: "/images/duman/silver-hoop-earrings.jpg",
        alt: "Close-up of silver hoop earring worn delicately",
        title: "Silver Hoop Earrings",
        material: "Silver-Tone · Editorial Inspiration",
        note: "Clean everyday silver hoops with subtle sculpted shimmer.",
      },
      {
        src: "/images/duman/silver-drop-earrings.jpg",
        alt: "Silver-tone earrings with luminous white pearl drops",
        title: "Silver & Pearl Drops",
        material: "Silver-Tone & Pearl · Editorial Inspiration",
        note: "Statement silver earrings softened by clustered pearl details.",
      },
      {
        src: "/images/duman/silver-set-9429458.jpg",
        alt: "Luminous pearl strand resting in clear glass beside open shell in moody lighting",
        title: "Pearls & Cool Tones",
        material: "Silver & Pearl Aesthetic · Editorial Inspiration",
        note: "Soft pearlescent elegance pairing seamlessly with white-silver jewellery.",
      },
    ],
  },
  {
    id: "books",
    number: "04",
    title: "A World of Stories",
    caption: "Surprise me with a book you’d love me to read.",
    description:
      "No fixed titles here — any thoughtful, gripping, or intellectually curious book is welcome across fiction and non-fiction.",
    layout: "editorial-books-spread",
    tags: [
      "Psychology",
      "Science",
      "Philosophy",
      "Detective Fiction",
      "Psychological Thrillers",
      "Mystery",
      "True Crime",
      "Intellectual Literature",
      "Compelling Novels",
      "Books That Make You Think",
    ],
    secondaryQuote: "Any genre, any story — I love discovering new worlds.",
    photos: [
      {
        src: "/images/books/vintage-library.jpg",
        alt: "Rows of antique leather-bound hardcover books on dark wooden shelves",
        title: "Antique Editions",
        note: "Timeless hardcovers, philosophy, and stories meant to be kept and revisited.",
      },
      {
        src: "/images/books/candlelit-reading.jpg",
        alt: "Open book illuminated softly by a tall taper candle in a quiet room",
        title: "Candlelit Evenings",
        note: "Slow nights lost in mystery, psychology, or an unforgettable novel.",
      },
      {
        src: "/images/books/reading-library.jpg",
        alt: "Dimly lit atmospheric library corridor glowing with warm hanging bulbs",
        title: "Dark Academic Shelves",
        note: "Endless corridors of science, true crime, and ideas worth thinking about.",
      },
    ],
  },
  {
    id: "dji",
    number: "05",
    title: "DJI Microphone",
    caption: "For creating more beautiful things.",
    description:
      "Only genuine DJI wireless microphones — any model from the official DJI Mic lineup is deeply appreciated.",
    layout: "editorial-dji",
    tags: ["DJI Mic", "DJI Mic 2", "DJI Mic Mini", "DJI Mic 3"],
    subnote:
      "Authentic DJI wireless systems only — no third-party or generic microphone brands.",
    photos: [
      {
        src: "/images/dji/dji-mic-2-banner.jpg",
        alt: "Official DJI Mic 2 wireless transmitter and charging case held in hand",
        title: "DJI Mic 2 — In Hand",
        material: "Official DJI Product · Wireless Audio",
        note: "Compact Shadow Black transmitter with transparent finish and smart charging case.",
      },
      {
        src: "/images/dji/dji-mic-2-main.png",
        alt: "Official DJI Mic 2 charging case containing receiver and two transmitters",
        title: "DJI Mic 2 Kit",
        material: "Official DJI Product",
        note: "32-bit float internal recording and crisp intelligent noise canceling.",
        fit: "contain-dark",
      },
      {
        src: "/images/dji/dji-mic-3-main.png",
        alt: "Official DJI Mic 3 charging case with dual DJI windscreens",
        title: "DJI Mic 3 Kit",
        material: "Official DJI Product",
        note: "Next-generation compact DJI wireless microphone system.",
        fit: "contain-dark",
      },
      {
        src: "/images/dji/dji-mic-mini-kit.png",
        alt: "Official DJI Mic Mini wireless charging case opened showing receiver and transmitters",
        title: "DJI Mic Mini",
        material: "Official DJI Product",
        note: "Featherweight DJI wireless kit made for effortless everyday filming.",
        fit: "contain-dark",
      },
    ],
  },
  {
    id: "candles",
    number: "06",
    title: "Scented Candles",
    caption: "Something beautiful for slow evenings.",
    description:
      "Black glass jars, deep burgundy tones, minimalist luxury packaging, and warm atmospheric candlelight. The scent is entirely up to your taste.",
    layout: "editorial-lead-right",
    photos: [
      {
        src: "/images/candles/dark-candle-2.jpg",
        alt: "Matte black luxury scented candle jar beside matching black presentation box",
        title: "Matte Black Glass",
        note: "Understated minimalist candle vessels that blend effortlessly into a dark palette.",
      },
      {
        src: "/images/candles/dark-candle-1.jpg",
        alt: "Single glowing taper candle flame set against deep black darkness",
        title: "Quiet Candlelight",
        note: "Warm evening glow for reading, journaling, and slow unwinding.",
      },
      {
        src: "/images/candles/dark-candle-4.jpg",
        alt: "Overhead view of black ceramic candle holders on matte dark slate",
        title: "Noir Ceramic Vessels",
        note: "Sculptural dark holders and moody fragrances.",
      },
      {
        src: "/images/candles/dark-candle-3.jpg",
        alt: "Smoked dark glass scented candle lit on a wooden table",
        title: "Smoked Glass Glow",
        note: "Rich amber warmth glowing through dark glass.",
      },
    ],
  },
  {
    id: "organizer",
    number: "07",
    title: "Jewellery Organizer",
    caption: "A beautiful home for beautiful things.",
    description:
      "A refined jewellery box or storage case with separate compartments for necklaces, bracelets, rings, and earrings — in black, burgundy, pearl, or cream finishes.",
    layout: "editorial-trio",
    subnote:
      "Black velvet · Mirrored lid · Separate compartments · Pearl & cream finishes",
    photos: [
      {
        src: "/images/organizer/storage-boxes.jpg",
        alt: "Minimalist cream jewellery organizer open showing built-in mirror, ring rolls, and compartments",
        title: "Mirrored Compartment Case",
        material: "Pearl / Cream Finish · With Mirror",
        note: "Neat soft-lined compartments with dedicated ring slots and a travel-ready mirror.",
      },
      {
        src: "/images/organizer/velvet-box-2.jpg",
        alt: "Open dark wood jewellery box lined in soft suede against a pure black backdrop",
        title: "Keepsake Suede Box",
        material: "Dark Wood & Suede Lining",
        note: "Intimate presentation for treasured rings, charms, and delicate pieces.",
      },
      {
        src: "/images/pandora/silver-rings-dark.jpg",
        alt: "Silver rings arranged neatly on dark stone representing organized keepsakes",
        title: "A Space for Silver Pieces",
        material: "Dark Minimalist Mood",
        note: "Keeping sterling silver pieces separated, safe, and easy to reach.",
      },
    ],
  },
];

export const FLOWERS_SWEETS_SECTION = {
  eyebrow: "An Optional Romantic Touch",
  title: "Flowers & Sweet Surprises",
  caption: "Flowers and something sweet are always a lovely surprise.",
  note: "Not mandatory at all — simply a romantic little extra if you ever feel like adding one.",
  photos: [
    {
      src: "/images/flowers-sweets/roses-silver-38310513.jpg",
      alt: "Deep red burgundy roses paired elegantly with silver hoop earrings",
      title: "Deep Red Roses",
      note: "Classic velvety blooms with timeless dark feminine romance.",
    },
    {
      src: "/images/flowers-sweets/white-tulips.webp",
      alt: "Fresh bouquet of white tulips arranged delicately in a clear glass vase",
      title: "White Tulips",
      note: "Soft, quiet elegance in pure pearl tones.",
    },
    {
      src: "/images/flowers-sweets/dark-chocolate.jpg",
      alt: "Assorted handcrafted dark chocolate truffles dusted with cocoa",
      title: "Dark Chocolate Truffles",
      note: "Rich artisanal bites meant for unhurried moments.",
    },
    {
      src: "/images/flowers-sweets/macarons-dark.jpg",
      alt: "Delicate French macarons arranged closely in an assortment",
      title: "French Macarons",
      note: "A delicate, sweet little gesture.",
    },
    {
      src: "/images/flowers-sweets/artisan-chocolate.jpg",
      alt: "Artisan dark chocolate broken into rich textured shards",
      title: "Artisan Chocolate",
      note: "Simple, luxurious, and always welcome.",
    },
  ] as WishlistPhoto[],
};

export const PERSONAL_MESSAGE_PARAGRAPHS = [
  "These are simply a few things I like and would be happy to receive.",
  "I created this little wishlist to make choosing a birthday or New Year gift a little easier for anyone who might be looking for an idea.",
  "Nothing here is obligatory, and you absolutely don’t have to follow the list. These are just inspirations, not expectations.",
  "Choose whatever feels right to you. Even a small thoughtful surprise would make me happy.",
  "And if you decide to add a bouquet of flowers or something sweet, that would be an especially lovely surprise.",
  "The most important thing is the thought behind it.",
];
