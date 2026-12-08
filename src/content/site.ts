/**
 * ─────────────────────────────────────────────────────────────────────────
 *  KAMSMIC SHOPPING MALL: SITE CONTENT
 *
 *  Almost every word, number and photo on the website comes from this file.
 *  Change it here and every page updates. Search for "TODO" to find the
 *  details that still need confirming with Silver Peak.
 * ─────────────────────────────────────────────────────────────────────────
 */

export const site = {
  name: "Kamsmic Shopping Mall",
  shortName: "Kamsmic Mall",
  domain: "kamsmicmall.com",
  url: "https://kamsmicmall.com",
  tagline: "Shops to let on the Onitsha–Asaba Road",
  description:
    "Kamsmic Shopping Mall is a new three-storey shopping mall on the Onitsha–Asaba Road, Onitsha, with over 200 shops and showrooms, 24-hour power and CCTV.",

  // The official line for calls and WhatsApp.
  // For WhatsApp, use international format with no spaces or "+".
  whatsapp: "2348147701717",
  phoneDisplay: "+234 814 770 1717",
  email: "shop@kamsmicmall.com",

  // TODO: confirm opening hours for inspections.
  inspectionHours: "Monday to Saturday, 9am to 5pm",

  address: {
    line1: "Along MCC, Onitsha–Asaba Road",
    line2: "Opposite Chipet filling station, beside Apams Nig. Ltd",
    city: "Onitsha",
    state: "Anambra State",
    country: "NG",
    // What the map searches for. Once the Google Business Profile is live,
    // change this to "Kamsmic Shopping Mall, Onitsha".
    mapQuery: "Chipet filling station, Onitsha-Asaba Road, Onitsha",
    // TODO: the exact pin of the main gate (in Google Maps, right-click → copy
    // the coordinates). Used by Google search results. Leave null until known.
    lat: null as number | null,
    lng: null as number | null,
  },

  manager: {
    name: "Silver Peak Estate Management Limited",
    // TODO: add the CAC RC number.
    rcNumber: "RC 0000000",
  },

  social: {
    // TODO: fill in once the pages are created. Empty ones are hidden.
    facebook: "https://facebook.com/kamsmicmall",
    instagram: "https://instagram.com/kamsmicmall",
    tiktok: "https://tiktok.com/@kamsmicmall",
    youtube: "",
  },
} as const;

/** The opening offer shown in the hero. */
export const pricing = {
  // TODO: confirm whether ₦1.5m is yearly rent or the purchase price.
  fromLabel: "Small shops from",
  fromPrice: "₦1.5m",
  period: "", // e.g. "a year". Leave empty to hide.
};

export const hero = {
  heading: "Your shop on the Onitsha–Asaba Road",
  body: "A new three-storey shopping mall with over 200 lock-up shops, showrooms and office space. Power all day and night, CCTV, and room for your customers to come and go.",
  image: {
    src: "/images/hero-aerial.webp",
    alt: "Aerial view of Kamsmic Shopping Mall beside the Onitsha–Asaba Road",
  },
};

/** Quick facts in the band under the hero. Keep to three or four. */
export const highlights = [
  { value: "200+", label: "Shops across three floors" },
  { value: "24/7", label: "Solar, transformer and street lights" },
  { value: "CCTV", label: "Cameras across the compound" },
  { value: "Ready", label: "Inspect and move in now" },
];

/**
 * The mall directory: shop types by floor.
 * TODO: replace sizes, counts and prices with the confirmed figures.
 */
export const shopTypes = [
  {
    floor: "Ground floor",
    name: "Lock-up shop",
    size: "TODO m²",
    price: "From ₦1.5m",
    // Shown as "Good for …", so start in lower case.
    goodFor: "fashion, phones and accessories, pharmacy, cosmetics, POS",
    available: true,
  },
  {
    floor: "Ground floor",
    name: "Double shop",
    size: "TODO m²",
    price: "Ask for price",
    goodFor: "supermarkets, electronics, home goods",
    available: true,
  },
  {
    floor: "First floor",
    name: "Shop",
    size: "TODO m²",
    price: "Ask for price",
    goodFor: "boutiques, salons, tailoring, wholesale display",
    available: true,
  },
  {
    floor: "Second floor",
    name: "Open hall",
    size: "TODO m²",
    price: "Ask for price",
    goodFor: "showrooms, offices, training, events",
    available: true,
  },
];

export const facilities = [
  {
    title: "Light all day and night",
    body: "Solar panels, a dedicated transformer and street lights across the compound.",
    image: {
      src: "/images/night-aerial.webp",
      alt: "The mall compound lit up at night",
    },
  },
  {
    title: "CCTV and security",
    body: "Cameras cover the compound and corridors around the clock.",
    image: {
      src: "/images/night-facade.webp",
      alt: "The front block lit at night",
    },
  },
  {
    title: "Water on site",
    body: "Overhead tanks supply water to every floor.",
    image: {
      src: "/images/water-tanks.webp",
      alt: "Water tanks on a steel stand",
    },
  },
  {
    title: "Wide open compound",
    body: "A large paved courtyard for loading, deliveries and customer parking.",
    image: {
      src: "/images/aerial-wide.webp",
      alt: "The courtyard between the blocks seen from above",
    },
  },
];

/** "How to get a shop": a real sequence, so it is numbered on the page. */
export const steps = [
  {
    title: "Send us a message",
    body: "Tell us your trade and the size of shop you need. We reply on WhatsApp.",
  },
  {
    title: "Inspect the shop",
    body: "Come for a guided visit on any inspection day and pick your unit.",
  },
  {
    title: "Reserve it",
    body: "Pay the reservation fee into Silver Peak's company account and get a receipt.",
  },
  {
    title: "Sign and move in",
    body: "Sign your tenancy agreement, collect your keys and open for business.",
  },
];

export const gallery = [
  {
    src: "/images/front-signage.webp",
    alt: "The front block with the Kamsmic Shopping Mall sign",
  },
  {
    src: "/images/open-hall.webp",
    alt: "Visitors walking through a large open hall",
  },
  {
    src: "/images/facade.webp",
    alt: "Shopfronts and balconies on the main block",
  },
  { src: "/images/shop-interior.webp", alt: "Inside an empty tiled shop" },
  {
    src: "/images/night-courtyard.webp",
    alt: "The courtyard lit by street lights at night",
  },
  { src: "/images/aerial-wide.webp", alt: "The full compound from the air" },
];

export const faqs = [
  {
    q: "Where exactly is Kamsmic Shopping Mall?",
    a: "Along MCC on the Onitsha–Asaba Road, opposite Chipet filling station and beside Apams Nig. Ltd, Onitsha.",
  },
  {
    q: "How many shops are in the mall?",
    a: "Over 200 shops across the ground, first and second floors, from small lock-up shops to an open hall for showrooms and offices.",
  },
  {
    q: "How much is a shop?",
    a: "Small shops start from ₦1.5m. Prices depend on the size and floor. Message us for the current price list.", // TODO confirm
  },
  {
    q: "Can I inspect before I pay?",
    a: "Yes. Book an inspection on WhatsApp and a member of our team will show you round.",
  },
  {
    q: "Who manages the mall?",
    a: "Silver Peak Estate Management Limited manages Kamsmic Shopping Mall and handles all shop enquiries and allocations.",
  },
  {
    q: "How do I know I am paying the right people?",
    a: "Pay only into the Silver Peak Estate Management Limited company account given by our official line, +234 814 770 1717. Never pay cash to an agent.",
  },
];

/** Options for the enquiry form. */
export const enquiryOptions = {
  shopSizes: [
    "Small lock-up shop",
    "Double shop",
    "Upper floor shop",
    "Open hall or showroom",
    "Not sure yet",
  ],
};

/** Top navigation. Links starting with # scroll on the home page. */
export const nav = [
  { label: "Shops", href: "/#shops" },
  { label: "Facilities", href: "/#facilities" },
  { label: "Location", href: "/#location" },
  { label: "Blog", href: "/blog" },
];

/** Builds a WhatsApp link with a ready-written message. */
export function whatsappLink(
  message = "Hello, I'd like to ask about a shop at Kamsmic Shopping Mall.",
) {
  return `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(message)}`;
}
