/**
 * TEMPORARY STOCK PHOTOGRAPHY
 * ---------------------------------------------------------------------------
 * Every image below is a free Unsplash photo used as a visual placeholder
 * until approved Illuvision photography is supplied. None of these photos
 * shows an actual Illuvision product, installation or advertising location.
 *
 * To replace an image: swap `src` for a local import (e.g.
 * `import heroWall from "@/assets/images/hero-wall.webp"`) or a new URL.
 * Layouts and components only reference the keys, so nothing else changes.
 * See assets/images/STOCK_IMAGES.md for the full list.
 */

const unsplash = (id) => `https://images.unsplash.com/photo-${id}`;

export const media = {
  heroCurvedWall: {
    src: unsplash("1793081114216-915fde0cc53f"),
    alt: "Large curved display wall showing ocean waves in a dark room",
  },
  outdoorLedFacade: {
    src: unsplash("1757564591721-4105db68cd6e"),
    alt: "Curved outdoor LED screen wrapping a building at night",
  },
  indoorVideoWall: {
    src: unsplash("1663841366340-c0fee65c6a11"),
    alt: "Multi-panel indoor video wall in a dark blue room",
  },
  wallDisplay: {
    src: unsplash("1567690187548-f07b1d7bf5a9"),
    alt: "Wall-mounted flat display above a minimal white console",
  },
  brickWallDisplay: {
    src: unsplash("1619233543829-665423afedc3"),
    alt: "Flat display mounted on an exposed brick wall",
  },
  interactiveStandee: {
    src: unsplash("1764795849694-34b3316b3de4"),
    alt: "Two people using a freestanding interactive display",
  },
  standeeInStore: {
    src: unsplash("1790156590226-5dc136fbf150"),
    alt: "Portrait digital display on a wheeled stand in a cafeteria",
  },
  menuBoard: {
    src: unsplash("1790156591773-4d398ccbf38a"),
    alt: "Digital menu screens above a food service counter",
  },
  retailScreens: {
    src: unsplash("1788347101903-ab6b0167dae5"),
    alt: "Clothing store with a portrait digital display near the entrance",
  },
  meetingRoom: {
    src: unsplash("1676275774895-7fbba85dce94"),
    alt: "Meeting room with a large wall display and people at a table",
  },
  receptionScreen: {
    src: unsplash("1788106324679-68fdeec8f471"),
    alt: "Modern store interior with a large wall-mounted digital display",
  },
  airportAd: {
    src: unsplash("1771945038211-7f80e91ca24a"),
    alt: "Digital advertising screen in an airport walkway",
  },
  corridorAd: {
    src: unsplash("1687134287259-55a6cb1af12e"),
    alt: "Illuminated advertising display in a long transit corridor",
  },
  transitDisplay: {
    src: unsplash("1790584163678-957ae0aad6f0"),
    alt: "Digital information display under a transit shelter canopy",
  },
  silhouetteScreen: {
    src: unsplash("1763256340568-c75b0e95029c"),
    alt: "Person walking past a large bright screen in a dark space",
  },
  hallwayScreens: {
    src: unsplash("1776333089054-bfed3bd9a1f4"),
    alt: "Two large landscape advertising screens on a white wall",
  },
  blueWall: {
    src: unsplash("1785227908142-d25091b9eb23"),
    alt: "People walking past a wide blue screen showing a beach scene",
  },
  ledMacro: {
    src: unsplash("1643642969389-6db6b7a0fa56"),
    alt: "Close-up of LED pixels glowing in multiple colours",
  },
  cityBillboards: {
    src: unsplash("1762417582191-e69cd1cb0609"),
    alt: "Bright digital billboards on buildings at night",
  },
  testimonialTamamKuzhimandi: {
    src: "/images/testimonials/tamam-kuzhimandi-aluva.webp",
    alt: "Illuvision floor-standing digital standee installed at Tamam Kuzhimandi, Sea Port Airport Road, Aluva",
  },
  testimonialHotspotAluva: {
    src: "/images/testimonials/hotspot-restaurant-aluva.webp",
    alt: "Illuvision pole-mounted digital display installed at The Hotspot Restaurant, Thottumugham, Aluva",
  },
  testimonialThaalKitchen: {
    src: "/images/testimonials/thaal-kitchen-edappally.webp",
    alt: "Illuvision wall-mounted digital display installed at Thaal Kitchen, Marottichuvadu, Edappally, Kochi",
  },
  testimonialMeenchattyMuttom: {
    src: "/images/testimonials/meenchatty-restaurant-muttom.webp",
    alt: "Illuvision wall-mounted digital display installed at Meenchatty Restaurant, near Muttom Metro Station, Aluva, Kochi",
  },
  testimonialWeMartVyttila: {
    src: "/images/testimonials/we-mart-hypermarket-vyttila.webp",
    alt: "Illuvision pole-mounted retail digital display installed at We Mart Hypermarket, Chalikkavattom, Vyttila, Kochi",
  },
};

/** Gallery wall (home): Illuvision screens photographed in real spaces. */
const illu = (name) => encodeURI(`/images/illuvisonImages/WhatsApp Image 2026-11-24 at ${name}.jpeg`);

export const gallery = [
  { src: illu("23.44.14 (9)"), alt: "Illuvision LED video wall on a building facade above a busy street at dusk" },
  { src: illu("23.44.13 (8)"), alt: "Full-glass digital standee in a bright shopping mall atrium" },
  { src: illu("23.44.13 (19)"), alt: "Couple browsing a multi-touch table display in a shopping mall" },
  { src: illu("23.44.14"), alt: "Traveller using an airport information kiosk near the departures board" },
  { src: illu("23.44.13 (14)"), alt: "Teacher using an interactive smart board in a classroom" },
  { src: illu("23.44.14 (6)"), alt: "Guests using a digital coffee table in a hotel lounge" },
  { src: illu("23.44.13 (11)"), alt: "Wall-mounted digital display on a pillar in a food court" },
  { src: illu("23.44.13 (5)"), alt: "Floor-standing digital kiosk at the entrance of a clothing store" },
  { src: illu("23.44.13 (16)"), alt: "Speaker at a digital podium presenting to a lecture hall" },
  { src: illu("23.44.13 (2)"), alt: "A-frame digital standee at the entrance of a restaurant" },
];

/** "Why Illuvision" cards (home): one image per pillar. */
export const whyMedia = {
  formats: { src: illu("23.44.13"), alt: "White and black Illuvision A-frame digital standees side by side" },
  space: { src: illu("23.44.14 (6)"), alt: "Guests using a digital coffee table in a hotel lounge" },
  quote: { src: illu("23.44.13 (20)"), alt: "Illuvision information kiosk with a touchscreen on a white pedestal" },
  earn: { src: illu("23.44.13 (6)"), alt: "Full-glass digital standee displaying a brand advertisement" },
};

/**
 * /advertise "Where ads run" panels. Pre-cropped to exactly 2:3 (720x1080)
 * from public/images/illuvisonImages, because the reeded-glass ribs map
 * slices of the image by those proportions.
 */
export const placementMedia = {
  retail: { src: "/images/placements/retail.jpg", alt: "Digital standee showing a brand ad in a shopping mall atrium" },
  transit: { src: "/images/placements/transit.jpg", alt: "Traveller using an airport information kiosk" },
  outdoor: { src: "/images/placements/outdoor.jpg", alt: "Illuvision LED video wall on a building above a busy street" },
  food: { src: "/images/placements/food.jpg", alt: "Wall-mounted display showing a brand ad in a food court" },
};

/** Scroll stories (/advertise wall of screens, /screens pixel-to-wall). */
export const storyMedia = {
  // Illuvision screens running a "YOUR BRAND" ad in real places (16:9 tiles;
  // `position` keeps the on-screen ad in frame when a portrait photo is cropped)
  adWall: [
    { src: illu("23.44.14 (9)"), position: "50% 50%", alt: "Illuvision LED video wall on a building facade above a busy street" },
    { src: illu("23.44.13 (8)"), position: "50% 38%", alt: "Digital standee showing a brand ad in a shopping mall" },
    { src: illu("23.44.13 (11)"), position: "50% 30%", alt: "Wall-mounted display showing a brand ad in a food court" },
    { src: illu("23.44.13 (5)"), position: "50% 40%", alt: "Floor-standing kiosk showing a brand ad at a store entrance" },
    { src: illu("23.44.13 (2)"), position: "50% 45%", alt: "A-frame digital standee showing a brand ad outside a restaurant" },
    { src: illu("23.44.14 (7)"), position: "50% 55%", alt: "Illuvision LED video wall displaying a brand message" },
  ],
  ledMacroBlue: { src: unsplash("1635783101962-e2d7d0a077f0"), alt: "Grid of cyan LEDs on a dark panel" },
};

export const STOCK_CREDIT = "Temporary stock photography via Unsplash";

/**
 * VIDEOS — supplied clips from assets/videos, served from public/videos.
 * Posters are first frames (public/videos/posters). Videos are muted,
 * loop, and only load/play while near the viewport (see LazyVideo).
 */
const vid = (name) => ({ src: `/videos/${name}.mp4`, poster: `/videos/posters/${name}.jpg` });

export const videos = {
  banner: vid("banner"), // hero: city going from day to night (plays before the scroll film)
  heroCity: vid("vid1"), // night city with digital billboards
  heroMobile: vid("mobvid3"), // portrait neon sign on a crane
  reelDream: vid("vid2"), // neon "Dream" creative
  reelRetro: vid("vid3"), // neon "Retro" creative
  brand: { ...vid("brand"), webm: "/videos/brand.webm" }, // night street standee playing a "YOUR BRAND" ad
  streetKiosk: vid("vid5"), // street kiosk screen coming to life
  kioskAd: vid("vid4"), // street kiosk lights up with an ad (home "Switch it on" step); MP4 converted from assets/videos/vid4.mov
  adIntro: vid("video011"), // home "Put your brand on the big screen" background
  nightCity: vid("video022"), // night city aerial: contact page header + home "Project your vision" showreel
  // "What we do" inline chips: portrait night-screen clips, WebM only (no MP4 supplied)
  chipCity: { src: "/videos/mobvid2.webm", poster: "/videos/posters/mobvid2.jpg" }, // city lit with billboards
  chipShowroom: { src: "/videos/mobvid4.webm", poster: "/videos/posters/mobvid4.jpg" }, // wall of product displays
  chipStreetAd: { src: "/videos/mobvid1.webm", poster: "/videos/posters/mobvid1.jpg" }, // street billboard running an ad
};
