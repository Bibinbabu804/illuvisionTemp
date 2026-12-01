/**
 * SITE CONFIGURATION
 * ---------------------------------------------------------------------------
 * Everything that needs business approval lives here so it can be updated
 * without touching layouts. Values set to `null` or empty arrays are
 * intentionally hidden by the UI until approved content is supplied.
 */

export const site = {
  name: "Illuvision",
  tagline: "Project your vision",
  url: process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000",
  // From the customer brochure.
  description:
    "Illuvision supplies digital displays for shops, restaurants, clinics and showrooms across Kerala. Your screen promotes your shop, and can earn from ads.",

  /** Contact details: publish only once approved. `null` hides the item. */
  contact: {
    email: null,
    // Both numbers are printed on the customer brochure and price list.
    phone: "+91 884 845 9136",
    phone2: "+91 6282 825 277",
    whatsapp: process.env.NEXT_PUBLIC_WHATSAPP_NUMBER ?? "+91 884 845 9136",
    address: null,
    hours: null,
  },

  /** Approved social profiles, e.g. { label: "LinkedIn", href: "https://…" } */
  social: [],

  /**
   * Countries / markets where delivery is confirmed. Empty = unknown, so
   * product pages ask for a free-text delivery location instead.
   */
  deliveryMarkets: [],

  /** Feature flags for content that needs a business decision. */
  features: {
    /** Show the "Founding Partner" vs "Buy Outright" options (customer brochure). */
    networkParticipation: true,
    /** Show public prices (Founding Partner Price List 2026). */
    publicPricing: true,
    /** Enable a Buy Now flow. No commerce integration exists yet. */
    checkout: false,
    /** Show the About link in the header (no approved About content yet). */
    about: false,
  },

  /**
   * Where enquiry forms are sent. If unset, forms run in preview mode:
   * they validate and confirm on screen but nothing is transmitted.
   */
  enquiryEndpoint:
    process.env.NEXT_PUBLIC_ENQUIRY_ENDPOINT ||
    (process.env.NEXT_PUBLIC_API_URL ? `${process.env.NEXT_PUBLIC_API_URL}/product-enquiries` : null),
};

export const nav = [
  { label: "Screens", href: "/screens" },
  { label: "Advertise", href: "/advertise" },
  ...(site.features.about ? [{ label: "About", href: "/about" }] : []),
  { label: "Contact", href: "/contact" },
];

/** Business decisions still open (mirrors section 21 of the brief). */
export const approvals = [
  "Final featured product catalogue",
  "Which products show public prices vs Request Quote",
  "Supported countries and delivery markets",
  "Which SKUs support checkout",
  "Warranty, shipping, returns and support information",
  "Whether Buy & Join Network / Display Only is offered",
  "Which screen locations can be shown publicly",
  "Advertising planner calculation rules",
  "Whether advertising submissions are enquiries, quotes, bookings or payments",
  "Company identity, testimonials and contact information",
];

export const faqs = {
  general: [
    {
      q: "How much does a screen cost?",
      a: "Founding Partner prices start at ₹30,000 for a 32 inch wall mount display. Every format, size and display option is listed in the price list on the Screens page. All prices are before GST; 18% GST is added.",
    },
    {
      q: "What is the difference between Founding Partner and Buy Outright?",
      a: "Founding Partners get the display delivered and installed, 3 months of free screen management, free CMS software while partnered, and can earn a share of ad profit from approved ads. With Buy Outright you own the display 100% for your own content only, and installation and transport are charged separately.",
    },
    {
      q: "Which display should I choose, Panasonic or Illuvision?",
      a: "Panasonic displays offer 4K UHD with HDR (43 inch and above), Google TV, Dolby Audio and a 3-year warranty. Illuvision displays are the budget-friendly option, with HD, Android, Wi-Fi and Bluetooth, and a 1-year warranty.",
    },
    {
      q: "Is the income from ads guaranteed?",
      a: "No. Earnings depend on approved advertising activity, and no fixed income is promised.",
    },
    {
      q: "What happens after the free 3 months?",
      a: "Ad video plans are available for both options: Basic at ₹3,499 per month for 4 motion videos, or Growth at ₹5,999 per month for 8 motion videos.",
    },
    {
      q: "Where do you install screens?",
      a: "Illuvision supplies digital displays for shops, restaurants, clinics and showrooms across Kerala. Call us to book a free shop visit.",
    },
  ],
  advertising: [
    {
      q: "Does submitting the planner book a campaign?",
      a: "No. The planner prepares an enquiry. Illuvision reviews your brief and confirms suitable screens, availability, creative requirements, scheduling and commercial terms before anything is booked.",
    },
    {
      q: "Are the screens on the map real locations?",
      a: "Yes. The map displays active screens from Illuvision's advertising screen network across cities. Final slot availability, playback schedules and pricing are confirmed in writing by our team before any campaign goes live.",
    },
    {
      q: "What budget do I need?",
      a: "Advertising rates have not been published yet. Enter the budget you have in mind and we will tell you what is possible within it.",
    },
  ],
};

/**
 * Real partner & installation testimonials with verified installation photos
 * and partner venue addresses across Aluva & Kochi, Kerala.
 */
export const testimonials = [
  {
    quote:
      "Having an Illuvision digital standee right by our entrance on Sea Port Airport Road immediately catches diners walking in. Promotions and partner ads stay crisp all day with zero effort from our staff.",
    name: "Tamam Kuzhimandi",
    org: "Sea Port Airport Road, near Mahilalayam – Thuruth Bridge, Thuruth, Aluva, Chowara, Kerala 683101",
    tag: "Digital standee",
    image: "testimonialTamamKuzhimandi",
  },
  {
    quote:
      "The pole-mounted Illuvision screen fits naturally into our open-air dining space in Thottumugham. Installation was seamless, the display stays bright in daylight, and guests notice every campaign running on it.",
    name: "The Hotspot Restaurant",
    org: "Thottumugham, Aluva, Kerala 683105",
    tag: "Outdoor display",
    image: "testimonialHotspotAluva",
  },
  {
    quote:
      "Mounting the Illuvision display inside our Marottichuvadu dining area elevated the entire space without taking up any floor room. Content updates run automatically and reliably every day.",
    name: "Thaal Kitchen",
    org: "2/1456, near Pantheon Apartments, Marottichuvadu, Edappally, Kochi, Kerala 682024",
    tag: "Wall mount display",
    image: "testimonialThaalKitchen",
  },
  {
    quote:
      "Located right by Muttom Metro Station, we see steady dining footfall all week. The Illuvision wall display stands out clearly against our interiors and gives our venue a modern, high-visibility presence.",
    name: "Meenchatty Restaurant",
    org: "Pillar No: 172, Metro Station, near Muttom P.O, Choornikkara, Aluva, Kochi, Kerala 683106",
    tag: "Wall mount display",
    image: "testimonialMeenchattyMuttom",
  },
  {
    quote:
      "Positioned at our Chalikkavattom hypermarket entrance facing daily Vyttila shoppers, the Illuvision display captures attention the moment customers walk through the door. Setup and support have been hassle-free.",
    name: "We Mart Hypermarket",
    org: "Chalikkavattom, Vyttila, Ernakulam, Kochi, Kerala 682019",
    tag: "Retail display",
    image: "testimonialWeMartVyttila",
  },
];
