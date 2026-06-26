// ─────────────────────────────────────────────────────────────────────────────
// TEARDROPS DATA  —  source of truth for all camper content on the site
//
// HOW TO ADD A NEW TEARDROP:
//   1. Copy an existing entry below and paste it at the end of the `campers` array.
//   2. Set a unique `id` (lowercase, hyphenated — used as the URL anchor on /teardrops).
//   3. Fill in all fields. Optional: set a `badge` like "New" or "Off-Grid" or omit it.
//   4. Replace the `image` URL with a real photo (Unsplash URL or /public/images/your-photo.jpg).
//   5. Save. The Teardrops page, Fleet Preview section, and all CTAs update automatically.
//
// HOW TO EDIT AN EXISTING TEARDROP:
//   Just find it below and update any field. All pages that reference it update instantly.
//
// FIELDS:
//   id            — unique slug, used as scroll anchor on /teardrops (e.g. "lone-star")
//   name          — display name shown on all pages (e.g. "The Lone Star")
//   tagline       — one-line positioning phrase (shown under name)
//   description   — 2–3 sentence description of this camper's personality / ideal renter
//   sleeps        — number of guests (typically 2 or 3)
//   lengthFt      — total length in feet
//   weightLbs     — dry weight in pounds (helps renters gauge tow vehicle requirements)
//   pricePerNight — nightly rate in USD (shown on teardrops page and fleet preview)
//   features      — bullet list of key amenities (aim for 6–9 items)
//   image         — URL to a high-quality photo (800px+ wide)
//   badge         — optional call-out label shown on the image card (e.g. "Most Popular")
// ─────────────────────────────────────────────────────────────────────────────

export interface Camper {
  id: string;
  name: string;
  tagline: string;
  description: string;
  sleeps: number;
  lengthFt: number;
  weightLbs: number;
  pricePerNight: number;
  features: string[];
  image: string;
  badge?: string;
}

export const campers: Camper[] = [
  // ── 1. THE LONE STAR ──────────────────────────────────────────────────────
  {
    id: "lone-star",
    name: "The Lone Star",
    tagline: "Classic comfort, iconic style",
    description:
      "Our signature teardrop built for couples who crave adventure without sacrificing a good night's sleep. The Lone Star features a plush queen mattress, LED mood lighting, and a fully stocked galley kitchen that makes camp cooking a pleasure.",
    sleeps: 2,
    lengthFt: 13,
    weightLbs: 1200,
    pricePerNight: 165,
    badge: "Most Popular",
    features: [
      "Queen memory foam mattress",
      "Full galley kitchen with 2-burner propane stove",
      "12V USB & AC outlets",
      "LED mood lighting",
      "Roof vent fan",
      "Bluetooth speaker system",
      "Outdoor camp kitchen",
      "Fresh water tank (10 gal)",
    ],
    image:
      "https://images.unsplash.com/photo-1523987355523-c7b5b0dd90a7?w=800&q=80",
  },

  // ── 2. THE HILL COUNTRY ───────────────────────────────────────────────────
  {
    id: "hill-country",
    name: "The Hill Country",
    tagline: "Elevated luxury for the discerning explorer",
    description:
      "Our premium flagship camper, handcrafted with reclaimed cedar accents and premium finishes throughout. The Hill Country offers a spa-like experience under the stars with its panoramic sky roof and heated mattress pad.",
    sleeps: 2,
    lengthFt: 15,
    weightLbs: 1450,
    pricePerNight: 225,
    badge: "Premium",
    features: [
      "Queen heated memory foam mattress",
      "Panoramic skylight / stargazing roof",
      "Reclaimed cedar interior accents",
      "3-burner propane stove & griddle",
      "Solar panel (200W)",
      "20 gal fresh water tank",
      "Outdoor shower",
      "Premium Bluetooth audio system",
      "Mini-fridge (12V compressor)",
    ],
    image:
      "https://images.unsplash.com/photo-1504280390367-361c6d9f38f4?w=800&q=80",
  },

  // ── 3. THE BIG BEND ───────────────────────────────────────────────────────
  {
    id: "big-bend",
    name: "The Big Bend",
    tagline: "Off-grid ready. Anywhere capable.",
    description:
      "Built for those who venture beyond paved roads. The Big Bend rides on an off-road chassis with all-terrain tires and boasts 300W of solar power to keep you comfortable even in the most remote reaches of West Texas.",
    sleeps: 2,
    lengthFt: 14,
    weightLbs: 1600,
    pricePerNight: 195,
    features: [
      "Off-road chassis & all-terrain tires",
      "300W solar system with lithium battery",
      "Queen XL mattress",
      "Full outdoor kitchen",
      "Outdoor shower (hot water)",
      "25 gal fresh water tank",
      "Integrated tool storage",
      "Satellite connectivity prep",
    ],
    image:
      "https://images.unsplash.com/photo-1566438480900-0609be27a4be?w=800&q=80",
  },

  // ── 4. THE BLUEBONNET ─────────────────────────────────────────────────────
  {
    id: "bluebonnet",
    name: "The Bluebonnet",
    tagline: "Charming, light, and weekend-ready",
    description:
      "Our lightest and most towable camper, perfect for a quick weekend escape. Don't let the compact size fool you — the Bluebonnet packs surprising comfort and clever storage into every inch.",
    sleeps: 2,
    lengthFt: 11,
    weightLbs: 850,
    pricePerNight: 135,
    features: [
      "Full-size mattress",
      "2-burner propane stove",
      "12V USB charging",
      "Roof vent fan",
      "Compact outdoor kitchen",
      "8 gal fresh water tank",
      "LED interior lighting",
    ],
    image:
      "https://images.unsplash.com/photo-1563299796-17596ed6b017?w=800&q=80",
  },

  // ── 5. THE PECOS ──────────────────────────────────────────────────────────
  {
    id: "pecos",
    name: "The Pecos",
    tagline: "Family memories start here",
    description:
      "Our largest teardrop, designed for families or groups who want everyone together under one roof. The Pecos features a cleverly expanded sleeping area and a legendary camp kitchen to feed the whole crew.",
    sleeps: 3,
    lengthFt: 16,
    weightLbs: 1800,
    pricePerNight: 249,
    features: [
      "King-wide sleeping platform (sleeps 3)",
      "Full camp kitchen with 3-burner stove",
      "Solar + shore power",
      "25 gal fresh water tank",
      "Outdoor shower",
      "Integrated cooler storage",
      "Extra gear storage compartments",
      "LED + USB throughout",
    ],
    image:
      "https://images.unsplash.com/photo-1537905569824-f89f14cceb68?w=800&q=80",
  },

  // ── 6. THE GUADALUPE ──────────────────────────────────────────────────────
  {
    id: "guadalupe",
    name: "The Guadalupe",
    tagline: "Riverside luxury at its finest",
    description:
      "Named for the crystal-clear Guadalupe River, this camper is built for warm-weather adventures. With a built-in kayak rack and a river-ready outdoor shower, you'll be set for the perfect Texas summer escape.",
    sleeps: 2,
    lengthFt: 13,
    weightLbs: 1300,
    pricePerNight: 179,
    features: [
      "Queen mattress with cooling topper",
      "Built-in kayak / paddleboard rack",
      "Hot outdoor shower",
      "2-burner propane stove",
      "12V compressor fridge",
      "15 gal fresh water tank",
      "Solar charging (100W)",
    ],
    image:
      "https://images.unsplash.com/photo-1555854877-bab0e564b8d5?w=800&q=80",
  },

  // ── ADD NEW TEARDROPS BELOW THIS LINE ─────────────────────────────────────
  // Copy any entry above, paste here, give it a unique id, update all fields.
];
