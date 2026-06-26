import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { Heart, TreePine, Award } from "lucide-react";
import { BOOKING_URL } from "@/lib/config";

const values = [
  {
    icon: Heart,
    title: "Built with love",
    description:
      "Every rivet, every cabinet hinge, every light fitting is chosen with care. We don't cut corners because your adventure matters.",
  },
  {
    icon: TreePine,
    title: "Texas proud",
    description:
      "We're Texans, through and through. We know these roads, these parks, and these rivers. We built Texas Teardrops to share what we love.",
  },
  {
    icon: Award,
    title: "Quality first",
    description:
      "Before any camper goes out on a trip, it passes a 50-point inspection. Spotless, stocked, and ready — every single time.",
  },
];

export default function About() {
  return (
    <main className="pt-24">
      <section className="relative py-20 overflow-hidden bg-secondary/40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <p className="text-accent text-sm font-semibold tracking-widest uppercase mb-4">
              Our Story
            </p>
            <h1 className="font-serif text-5xl sm:text-6xl font-bold text-foreground mb-6 leading-tight">
              Born on a back road in the Hill Country
            </h1>
            <p className="text-muted-foreground text-lg leading-relaxed">
              Texas Teardrops started the way most good things do — with a
              problem and a passion. Our founder, raised in Central Texas, spent
              years wanting to camp further, stay longer, and live more
              comfortably in the outdoors. After building his first teardrop in
              a garage in South Austin, the response from friends and strangers
              was immediate: <em>"Can I rent that?"</em>
            </p>
          </div>
        </div>
      </section>

      <section className="py-20 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div>
              <img
                src="https://images.unsplash.com/photo-1523987355523-c7b5b0dd90a7?w=800&q=80"
                alt="Texas Teardrops workshop"
                className="rounded-2xl w-full object-cover aspect-[4/3]"
              />
            </div>
            <div>
              <h2 className="font-serif text-3xl sm:text-4xl font-bold text-foreground mb-6">
                From one camper to a full fleet
              </h2>
              <div className="space-y-5 text-muted-foreground leading-relaxed">
                <p>
                  What began as a weekend project turned into a full-time
                  obsession. We studied what made teardrop campers great —
                  their simplicity, their towability, their intimacy with the
                  outdoors — and then we asked: what if we made them
                  exceptional?
                </p>
                <p>
                  Today, our small team builds each camper by hand in our
                  Austin workshop. We source reclaimed wood from Texas salvage
                  yards, spec premium hardware that lasts, and outfit every
                  camper with the kind of amenities that make the difference
                  between a good trip and an unforgettable one.
                </p>
                <p>
                  We've helped over 500 Texans reconnect with the outdoors —
                  solo adventurers, couples celebrating anniversaries, families
                  making summer memories. Every trip reminds us why we started.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-20 bg-secondary/40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-14">
            <h2 className="font-serif text-4xl font-bold text-foreground mb-4">
              What we stand for
            </h2>
            <p className="text-muted-foreground text-lg max-w-xl mx-auto">
              Three principles guide everything we build and every trip we send
              out into the wild.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {values.map((v) => (
              <div
                key={v.title}
                className="p-8 rounded-2xl border border-border bg-card text-center"
              >
                <div className="w-14 h-14 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-5">
                  <v.icon size={24} className="text-primary" />
                </div>
                <h3 className="font-serif text-xl font-semibold text-foreground mb-3">
                  {v.title}
                </h3>
                <p className="text-muted-foreground text-sm leading-relaxed">
                  {v.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-8 text-center">
            {[
              { value: "2019", label: "Founded in Austin" },
              { value: "6", label: "Campers in fleet" },
              { value: "500+", label: "Trips completed" },
              { value: "5.0★", label: "Average rating" },
            ].map((stat) => (
              <div key={stat.label}>
                <div className="font-serif text-4xl font-bold text-primary mb-2">
                  {stat.value}
                </div>
                <div className="text-sm text-muted-foreground">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 bg-primary text-primary-foreground text-center">
        <div className="max-w-2xl mx-auto px-4">
          <h2 className="font-serif text-4xl font-bold mb-5">
            Come camp with us
          </h2>
          <p className="text-primary-foreground/75 mb-8 text-lg">
            Whether it's your first time or your fiftieth, we'd love to be part
            of your next Texas adventure.
          </p>
          <Button asChild size="lg" className="bg-accent hover:bg-accent/90 text-accent-foreground px-10">
            <Link href="/fleet">Browse Our Fleet</Link>
          </Button>
        </div>
      </section>
    </main>
  );
}
