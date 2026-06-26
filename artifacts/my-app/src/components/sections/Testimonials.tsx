import { Star } from "lucide-react";

const testimonials = [
  {
    name: "Sarah & Jake M.",
    location: "Houston, TX",
    camper: "The Hill Country",
    rating: 5,
    text: "We've camped all over Texas and this was hands-down our best experience. The camper was immaculate, the delivery driver was so helpful, and waking up to that stargazing roof was pure magic. Already booked our second trip.",
    avatar: "SJ",
  },
  {
    name: "Marcus T.",
    location: "Dallas, TX",
    camper: "The Big Bend",
    rating: 5,
    text: "Took the Big Bend out to West Texas for a solo trip and it completely changed how I camp. Incredibly well-equipped — the solar setup meant I never worried about power. Texas Teardrops clearly put thought into every detail.",
    avatar: "MT",
  },
  {
    name: "The Rodriguez Family",
    location: "San Antonio, TX",
    camper: "The Pecos",
    rating: 5,
    text: "Three kids, two adults, and we all fit comfortably! The Pecos is a game-changer for family camping. The camp kitchen made cooking meals feel like a fun event, not a chore. We'll be back every summer.",
    avatar: "RF",
  },
  {
    name: "Lauren K.",
    location: "Austin, TX",
    camper: "The Lone Star",
    rating: 5,
    text: "I was nervous about my first solo camping trip, but Texas Teardrops made it so easy. They walked me through everything, the setup was effortless, and I felt completely safe the whole trip. 10/10 would recommend to anyone.",
    avatar: "LK",
  },
  {
    name: "David & Amy C.",
    location: "Fredericksburg, TX",
    camper: "The Guadalupe",
    rating: 5,
    text: "The kayak rack was the tipping point — we spent three days on the river with everything we needed right there. The hot outdoor shower after a day of paddling felt absolutely luxurious. Incredible value.",
    avatar: "DA",
  },
  {
    name: "Tom W.",
    location: "Fort Worth, TX",
    camper: "The Bluebonnet",
    rating: 5,
    text: "Lightweight enough that my Prius could tow it — I was skeptical, but it worked perfectly. Compact but surprisingly comfortable. Perfect quick weekend escape. Already recommended it to four friends.",
    avatar: "TW",
  },
];

export function Testimonials() {
  return (
    <section className="py-24 bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <p className="text-accent text-sm font-semibold tracking-widest uppercase mb-3">
            Guest Stories
          </p>
          <h2 className="font-serif text-4xl sm:text-5xl font-bold text-foreground">
            What our guests say
          </h2>
          <p className="mt-4 text-muted-foreground text-lg max-w-xl mx-auto">
            Over 500 happy campers and counting. Here's what a few of them had
            to share.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {testimonials.map((t) => (
            <div
              key={t.name}
              className="p-7 rounded-2xl border border-border bg-card flex flex-col gap-4"
            >
              <div className="flex gap-1">
                {[...Array(t.rating)].map((_, i) => (
                  <Star key={i} size={14} className="fill-accent text-accent" />
                ))}
              </div>

              <p className="text-foreground/80 text-sm leading-relaxed flex-1 italic">
                "{t.text}"
              </p>

              <div className="flex items-center gap-3 pt-2 border-t border-border">
                <div className="w-9 h-9 rounded-full bg-primary flex items-center justify-center text-primary-foreground text-xs font-bold shrink-0">
                  {t.avatar}
                </div>
                <div>
                  <p className="text-sm font-semibold text-foreground">{t.name}</p>
                  <p className="text-xs text-muted-foreground">
                    {t.location} · {t.camper}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
