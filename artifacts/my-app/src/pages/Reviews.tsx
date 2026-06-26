import { useEffect } from "react";
import { Star, Quote } from "lucide-react";
import { BOOKING_URL } from "@/lib/config";

const reviews = [
  {
    name: "Sarah & Jake M.",
    location: "Houston, TX",
    camper: "The Hill Country",
    rating: 5,
    date: "March 2025",
    text: "We've camped all over Texas and this was hands-down our best experience. The camper was immaculate, the delivery was seamless, and waking up to that stargazing roof was pure magic. Already booked our second trip.",
    avatar: "SJ",
  },
  {
    name: "Marcus T.",
    location: "Dallas, TX",
    camper: "The Big Bend",
    rating: 5,
    date: "February 2025",
    text: "Took the Big Bend out to West Texas for a solo trip and it completely changed how I camp. Incredibly well-equipped — the solar setup meant I never worried about power. Texas Teardrops clearly put thought into every detail.",
    avatar: "MT",
  },
  {
    name: "The Rodriguez Family",
    location: "San Antonio, TX",
    camper: "The Pecos",
    rating: 5,
    date: "April 2025",
    text: "Three kids, two adults, and we all fit comfortably! The Pecos is a game-changer for family camping. The camp kitchen made cooking meals feel like a fun event, not a chore. We'll be back every summer.",
    avatar: "RF",
  },
  {
    name: "Lauren K.",
    location: "Austin, TX",
    camper: "The Lone Star",
    rating: 5,
    date: "January 2025",
    text: "I was nervous about my first solo camping trip, but Texas Teardrops made it so easy. They walked me through everything, the setup was effortless, and I felt completely safe the whole trip. 10/10 would recommend.",
    avatar: "LK",
  },
  {
    name: "David & Amy C.",
    location: "Fredericksburg, TX",
    camper: "The Guadalupe",
    rating: 5,
    date: "May 2025",
    text: "The kayak rack was the tipping point — we spent three days on the river with everything we needed right there. The hot outdoor shower after a day of paddling felt absolutely luxurious. Incredible value.",
    avatar: "DA",
  },
  {
    name: "Tom W.",
    location: "Fort Worth, TX",
    camper: "The Bluebonnet",
    rating: 5,
    date: "March 2025",
    text: "Lightweight enough that my car could tow it — I was skeptical, but it worked perfectly. Compact but surprisingly comfortable. Perfect quick weekend escape. Already recommended it to four friends.",
    avatar: "TW",
  },
  {
    name: "Priya & Rohan S.",
    location: "Plano, TX",
    camper: "The Lone Star",
    rating: 5,
    date: "April 2025",
    text: "We'd never camped before and were honestly intimidated. Texas Teardrops answered every question, delivered the camper fully set up, and were available the whole weekend. Perfect introduction to the outdoors.",
    avatar: "PR",
  },
  {
    name: "Mike D.",
    location: "Lubbock, TX",
    camper: "The Big Bend",
    rating: 5,
    date: "February 2025",
    text: "As someone who camps 20+ nights a year, I was skeptical of renting. But the Big Bend is genuinely exceptional — better built than many rigs I've owned. The off-road capability surprised me. Outstanding.",
    avatar: "MD",
  },
  {
    name: "Caroline & James T.",
    location: "Southlake, TX",
    camper: "The Hill Country",
    rating: 5,
    date: "May 2025",
    text: "We rented for our anniversary trip to Palo Duro Canyon. The stargazing roof lived up to every bit of the description. Genuinely romantic, genuinely comfortable. Worth every penny.",
    avatar: "CJ",
  },
];

function StarRow({ count }: { count: number }) {
  return (
    <div className="flex gap-1">
      {[...Array(count)].map((_, i) => (
        <Star key={i} size={14} className="fill-accent text-accent" />
      ))}
    </div>
  );
}

export default function Reviews() {
  useEffect(() => { window.scrollTo({ top: 0 }); }, []);

  return (
    <main className="pt-16 bg-background">
      {/* Header */}
      <section className="py-20 bg-secondary/30">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-10">
          <p className="text-[11px] font-semibold tracking-[0.2em] uppercase text-accent mb-3">
            Guest Reviews
          </p>
          <h1 className="font-serif text-5xl sm:text-6xl font-bold text-foreground mb-5">
            What our guests say
          </h1>
          <div className="flex items-center gap-4 mt-6">
            <StarRow count={5} />
            <span className="text-muted-foreground text-sm">
              5.0 average across all rentals
            </span>
          </div>
        </div>
      </section>

      {/* Pull quote */}
      <section className="py-16 bg-primary text-primary-foreground">
        <div className="max-w-3xl mx-auto px-5 sm:px-8 text-center">
          <Quote size={36} className="mx-auto mb-6 text-primary-foreground/30" />
          <blockquote className="font-serif text-2xl sm:text-3xl font-semibold italic leading-relaxed mb-6">
            "Genuinely romantic, genuinely comfortable. Worth every penny."
          </blockquote>
          <p className="text-primary-foreground/60 text-sm">
            — Caroline & James T., Southlake, TX
          </p>
        </div>
      </section>

      {/* Review grid */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-10">
          <div className="columns-1 md:columns-2 lg:columns-3 gap-6 space-y-6">
            {reviews.map((r) => (
              <div
                key={r.name}
                className="break-inside-avoid rounded-2xl border border-border bg-card p-7 flex flex-col gap-4"
              >
                <StarRow count={r.rating} />
                <p className="text-foreground/80 text-sm leading-relaxed italic flex-1">
                  "{r.text}"
                </p>
                <div className="flex items-center gap-3 pt-3 border-t border-border">
                  <div className="w-9 h-9 rounded-full bg-primary flex items-center justify-center text-primary-foreground text-xs font-bold shrink-0">
                    {r.avatar}
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-foreground">{r.name}</p>
                    <p className="text-xs text-muted-foreground">
                      {r.location} · {r.camper} · {r.date}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 bg-secondary/30 text-center">
        <div className="max-w-xl mx-auto px-5">
          <h2 className="font-serif text-3xl font-bold text-foreground mb-4">
            Ready to write your own story?
          </h2>
          <p className="text-muted-foreground text-sm mb-8">
            Join hundreds of Texas adventurers who've discovered the joy of
            luxury camping.
          </p>
          <button
            onClick={() => window.open(BOOKING_URL, "_blank")}
            className="inline-flex items-center gap-2 bg-primary text-primary-foreground font-medium text-sm px-8 py-3 rounded-full hover:bg-primary/90 transition-colors"
          >
            Check Availability
          </button>
        </div>
      </section>
    </main>
  );
}
