// ─────────────────────────────────────────────────────────────────────────────
// BLOG DATA  —  source of truth for all blog content on the site
//
// HOW TO ADD A NEW POST:
//   1. Add a new object to the `posts` array below.
//   2. Set a unique `slug` (lowercase, hyphenated — used in the URL /blog/your-slug).
//   3. Fill in all required fields. `videos` and `playlist` are optional.
//
// YOUTUBE EMBEDS:
//   • Single video in post body: add it as a paragraph starting with [youtube:VIDEO_ID]
//     e.g.  "[youtube:dQw4w9WgXcQ]" renders an embedded player at that point.
//   • videos[] array: videos shown in a dedicated "Watch" section below the article.
//   • playlist: a named playlist of videos shown as a scrollable grid.
//
// FIELDS:
//   slug         — URL-safe identifier (e.g. "big-bend-trip-report")
//   title        — article title
//   excerpt      — 1–2 sentence teaser shown on the blog index
//   date         — ISO date string "YYYY-MM-DD"
//   readMin      — estimated reading time in minutes
//   category     — tag label (e.g. "Destinations", "Tips & Advice", "Trip Reports")
//   image        — hero/thumbnail image URL (800px+ wide)
//   body         — article body. Supports:
//                    ## Heading     → renders as <h2>
//                    **Bold:**      → bold label followed by text
//                    - List item    → bullet list
//                    [youtube:ID]   → embedded YouTube player (full width)
//                    Any other text → paragraph
//   videos       — optional array of highlighted videos (shown in a "Watch" section)
//   playlist     — optional named playlist shown as a grid (title + array of videos)
// ─────────────────────────────────────────────────────────────────────────────

export interface BlogVideo {
  youtubeId: string;
  title: string;
  description?: string;
}

export interface BlogPlaylist {
  title: string;
  description?: string;
  videos: BlogVideo[];
}

export interface BlogPost {
  slug: string;
  title: string;
  excerpt: string;
  date: string;
  readMin: number;
  category: string;
  image: string;
  body: string;
  videos?: BlogVideo[];
  playlist?: BlogPlaylist;
}

export const posts: BlogPost[] = [
  // ── POST 1 ────────────────────────────────────────────────────────────────
  {
    slug: "texas-state-park-camping-guide",
    title: "The Ultimate Texas State Park Camping Guide",
    excerpt:
      "From the Piney Woods of East Texas to the Chihuahuan Desert of Big Bend, Texas has 95 state parks worth exploring. Here's how to make the most of each region.",
    date: "2025-04-12",
    readMin: 8,
    category: "Destinations",
    image:
      "https://images.unsplash.com/photo-1537905569824-f89f14cceb68?w=800&q=80",
    body: `Texas is home to some of the most dramatic and varied landscapes in North America — and 95 state parks that put it all within reach. Whether you're chasing wildflowers in the Hill Country, canyon walls in Palo Duro, or starlit desert skies in Big Bend, this guide covers the best regions, best times to visit, and what to expect when you arrive.

## Hill Country: Wildflowers & Spring Creeks

The Texas Hill Country — roughly the area between Austin, San Antonio, and Fredericksburg — is at its best from March through May when bluebonnets blanket the roadsides and creek-fed swimming holes are crystal clear.

**Top parks:** Garner State Park (iconic Frio River camping), Enchanted Rock State Natural Area (dramatic pink granite dome), Lost Maples State Natural Area (best fall color in Texas).

**Best time to visit:** March–May for wildflowers; October–November for fall foliage.

## Big Bend Country: Remote and Magnificent

West Texas is unlike anywhere else on earth. The Chihuahuan Desert, the Rio Grande, and the Chisos Mountains converge in a landscape that rewards the adventurous traveler.

**Top parks:** Big Bend National Park (vast and remote — plan ahead), Big Bend Ranch State Park (lesser-visited but equally stunning), Balmorhea State Park (world's largest spring-fed swimming pool).

**Best time to visit:** October through March. Summer temperatures can exceed 110°F.

## Gulf Coast: Barrier Islands and Sea Breezes

The Texas coast stretches 367 miles and includes some of the most unspoiled barrier islands in the country.

**Top parks:** Padre Island National Seashore (the longest undeveloped barrier island in the world), Goose Island State Park (famous "Big Tree" and winter birding), Sea Rim State Park (marshes and Gulf beaches).

**Best time to visit:** April–June and September–October, avoiding hurricane season peaks.

## Pro Tips for Texas State Park Camping

- **Book early.** Popular parks like Enchanted Rock and Garner sell out months in advance for spring weekends.
- **Bring water.** Many West Texas parks have limited or no water. A teardrop with a fresh water tank changes everything.
- **Watch the weather.** Texas weather can shift dramatically — cold fronts can arrive any month.
- **Texas State Parks Pass.** At $70/year, it pays for itself in 4–5 visits.

Traveling with a Texas Teardrops camper means you arrive with a real bed, a full kitchen, and everything you need for comfort — regardless of which park you choose.`,
    playlist: {
      title: "Texas State Parks: Video Tour",
      description: "Get a feel for each region before you go.",
      videos: [
        {
          youtubeId: "3JZ_D3ELwOQ",
          title: "Enchanted Rock State Natural Area",
          description: "A complete guide to hiking and camping at this iconic Hill Country landmark.",
        },
        {
          youtubeId: "hHW1oY26kxQ",
          title: "Big Bend National Park",
          description: "What to expect on your first trip to West Texas's crown jewel.",
        },
        {
          youtubeId: "ScMzIvxBSi4",
          title: "Garner State Park: Frio River",
          description: "Everything you need to know about the most popular campground in Texas.",
        },
      ],
    },
  },

  // ── POST 2 ────────────────────────────────────────────────────────────────
  {
    slug: "teardrop-vs-tent-vs-hotel",
    title: "5 Reasons Teardrop Camping Beats a Tent (and a Hotel)",
    excerpt:
      "You don't have to choose between roughing it and selling out to a hotel. The teardrop camper is the best of both worlds — and here's why.",
    date: "2025-03-28",
    readMin: 5,
    category: "Tips & Advice",
    image:
      "https://images.unsplash.com/photo-1523987355523-c7b5b0dd90a7?w=800&q=80",
    body: `For years, the camping world offered two options: haul a tent and sleep on the ground, or give up and book a hotel. The teardrop camper changes that entirely. Here's why more and more Texans are choosing to rent one instead.

## 1. A Real Bed, Every Night

A full-size or queen memory foam mattress, elevated off the ground, with real pillows and bedding. No air mattresses deflating at 2am, no sleeping bag sweat, no aching back. After a day of hiking or paddling, this matters more than you'd expect.

## 2. A Kitchen That Actually Works

The galley kitchen built into a teardrop's rear hatch is one of its best features. A two- or three-burner propane stove, prep surface, storage for your cookware, and in many models, a built-in cooler or 12V fridge. You can cook real meals at a real campsite — which is both cheaper and more memorable than driving to a restaurant.

## 3. No Setup, No Breakdown

Tent camping involves 30–45 minutes of setup and the same of breakdown. A teardrop? Open the hatch, prop it up, and you're ready to cook. Fold it down to leave. It's the same simplicity that makes a hotel room easy — minus the stale air and parking garage.

## 4. Towable by Almost Any Vehicle

A mid-size SUV or even a large car can tow most teardrop campers. You don't need a truck. You don't need a special license. If you can drive on the highway, you can tow a teardrop.

## 5. You're Still Outside

A hotel puts you inside a building. A teardrop puts you at a campsite, under the stars, next to a fire, in the middle of wherever you drove. The sounds, the smells, the air — you get all of that plus a comfortable night's sleep.

The teardrop is the right call for anyone who loves the idea of camping but has been put off by the discomfort. It's also the right call for experienced campers who want to travel lighter and sleep better.`,
    videos: [
      {
        youtubeId: "tbNlMtqrYS0",
        title: "Inside a Luxury Teardrop Camper",
        description: "A full walkthrough of a fully outfitted teardrop — kitchen, bed, power systems and all.",
      },
    ],
  },

  // ── POST 3 ────────────────────────────────────────────────────────────────
  {
    slug: "big-bend-long-weekend",
    title: "Big Bend on a Long Weekend: What to Know Before You Go",
    excerpt:
      "A three-day trip to West Texas is absolutely doable — if you plan right. Here's a first-timer's guide to making the most of a long weekend at Big Bend.",
    date: "2025-02-14",
    readMin: 7,
    category: "Trip Reports",
    image:
      "https://images.unsplash.com/photo-1566438480900-0609be27a4be?w=800&q=80",
    body: `Big Bend National Park sits in the farthest corner of West Texas, separated from the rest of the world by several hundred miles of high desert and one of the most dramatic river canyons in North America. It is remote, it is stunning, and yes — a long weekend is enough to fall completely in love with it.

Here's how to do it right.

## Getting There

From Dallas/Fort Worth, Big Bend is about a 7–8 hour drive. From San Antonio or Austin, expect 6–7 hours. The drive itself through the Trans-Pecos is part of the experience — the landscape opens up dramatically after Alpine, and by the time you're dropping into the park, you already feel far from everything.

**Tip:** Break the drive in Marfa. It's worth stopping for coffee and at least a quick walk around.

## Where to Camp

Big Bend has several campgrounds within the national park:

- **Chisos Basin Campground** — highest elevation, cooler temperatures, best hiking access. Books out far in advance.
- **Rio Grande Village** — lower, hotter, but beautiful if you love the river and want to spot wildlife.
- **Cottonwood** — primitive, quiet, stunning desert views.

If you can't get a park campsite, **Big Bend Ranch State Park** just to the west is spectacular and often has more availability.

## What to Do With Three Days

**Day 1:** Drive down, settle in, watch the sunset from the Basin or a pullout on Ross Maxwell Scenic Drive.

**Day 2:** Full day of hiking. The South Rim Trail is the classic — 12 miles round trip with views into Mexico. For something shorter, the Window Trail (5.6 miles) at sunset is extraordinary.

**Day 3:** Explore the Rio Grande. Boquillas Canyon is an easy walk with big canyon walls. If you have time, the drive to Santa Elena Canyon is worth every minute.

## What to Pack

- **Water, water, water.** A teardrop's fresh water tank is invaluable here.
- Layers — desert temperatures swing dramatically from day to night.
- Good trail shoes, sunscreen, a wide-brim hat.
- A paper map or downloaded offline maps — cell service is minimal.
- Snacks and supplies. The nearest grocery store is in Alpine (100 miles from the Basin).

## The One Thing You Can't Plan

The night sky. Big Bend is one of the darkest places in the lower 48. On a clear night with no moon, the Milky Way is bright enough to cast a shadow. Give yourself at least one night sitting outside with nothing to do but look up. It changes things.`,
    videos: [
      {
        youtubeId: "hHW1oY26kxQ",
        title: "Big Bend: A Cinematic Guide",
        description: "Stunning aerial footage and practical tips from a solo week in the park.",
      },
    ],
  },

  // ── ADD NEW POSTS BELOW THIS LINE ─────────────────────────────────────────
];

export function getPost(slug: string): BlogPost | undefined {
  return posts.find((p) => p.slug === slug);
}

export function formatDate(dateStr: string): string {
  return new Date(dateStr).toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });
}
