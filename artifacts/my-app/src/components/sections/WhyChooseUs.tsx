import { Leaf, Wrench, MapPin, HeartHandshake, Shield, Zap } from "lucide-react";

const reasons = [
  {
    icon: Wrench,
    title: "Handcrafted Quality",
    description:
      "Every camper is built in Austin with premium materials — real wood accents, quality hardware, and craftsmanship that lasts.",
  },
  {
    icon: MapPin,
    title: "Texas-Wide Delivery",
    description:
      "We deliver to your campsite, trailhead, or driveway. No towing experience required — just show up and enjoy.",
  },
  {
    icon: Shield,
    title: "Fully Insured",
    description:
      "All rentals include comprehensive insurance coverage. Adventure confidently knowing you're fully protected.",
  },
  {
    icon: Zap,
    title: "Ready to Roll",
    description:
      "Arrive to a fully stocked camper. Bedding, kitchen essentials, and a welcome kit — everything you need to start your trip right.",
  },
  {
    icon: Leaf,
    title: "Sustainably Built",
    description:
      "Solar panels, reclaimed wood accents, and eco-conscious materials. We love Texas, and we want to keep it beautiful.",
  },
  {
    icon: HeartHandshake,
    title: "Concierge Support",
    description:
      "Our team is available 7 days a week. From trip planning to roadside questions, we've got you covered end to end.",
  },
];

export function WhyChooseUs() {
  return (
    <section className="py-24 bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <p className="text-accent text-sm font-semibold tracking-widest uppercase mb-3">
            Why Texas Teardrops
          </p>
          <h2 className="font-serif text-4xl sm:text-5xl font-bold text-foreground">
            Adventure without compromise
          </h2>
          <p className="mt-4 text-muted-foreground text-lg max-w-2xl mx-auto">
            We handle every detail so you can focus on what matters — making
            memories in the great Texas outdoors.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {reasons.map((reason) => (
            <div
              key={reason.title}
              className="group p-8 rounded-2xl border border-border bg-card hover:border-primary/30 hover:shadow-lg transition-all duration-300"
            >
              <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center mb-5 group-hover:bg-primary/20 transition-colors">
                <reason.icon size={22} className="text-primary" />
              </div>
              <h3 className="font-serif text-xl font-semibold text-foreground mb-3">
                {reason.title}
              </h3>
              <p className="text-muted-foreground text-sm leading-relaxed">
                {reason.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
