import { useEffect } from "react";
import { useLocation } from "wouter";
import { Users, Maximize2, Weight, Check } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { campers } from "@/lib/campers";
import { BOOKING_URL } from "@/lib/config";

export default function Fleet() {
  const [location] = useLocation();

  useEffect(() => {
    const hash = window.location.hash.replace("#", "");
    if (hash) {
      setTimeout(() => {
        const el = document.getElementById(hash);
        if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
      }, 100);
    } else {
      window.scrollTo({ top: 0 });
    }
  }, [location]);

  return (
    <main className="pt-16 bg-background">
      {/* Page header */}
      <section className="py-20 bg-secondary/30">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-10">
          <p className="text-[11px] font-semibold tracking-[0.2em] uppercase text-accent mb-3">
            Our Teardrops
          </p>
          <h1 className="font-serif text-5xl sm:text-6xl font-bold text-foreground mb-5">
            Find your perfect camper
          </h1>
          <p className="text-muted-foreground text-lg max-w-xl leading-relaxed">
            Every teardrop in our fleet is handcrafted and fully outfitted.
            Choose by size, style, or adventure — they're all ready when you are.
          </p>
          {/* Jump links */}
          <div className="flex flex-wrap gap-2 mt-8">
            {campers.map((c) => (
              <a
                key={c.id}
                href={`#${c.id}`}
                className="text-xs font-medium px-3 py-1.5 rounded-full border border-border bg-card text-muted-foreground hover:text-foreground hover:bg-muted transition-colors"
              >
                {c.name}
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* Camper listings */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-10">
          <div className="flex flex-col gap-24">
            {campers.map((camper, i) => (
              <div
                id={camper.id}
                key={camper.id}
                className={`grid grid-cols-1 lg:grid-cols-2 gap-12 items-center scroll-mt-24 ${
                  i % 2 === 1 ? "lg:grid-flow-col-dense" : ""
                }`}
              >
                {/* Image */}
                <div
                  className={`relative rounded-2xl overflow-hidden aspect-[4/3] ${
                    i % 2 === 1 ? "lg:col-start-2" : ""
                  }`}
                >
                  <img
                    src={camper.image}
                    alt={camper.name}
                    className="w-full h-full object-cover"
                  />
                  {camper.badge && (
                    <div className="absolute top-4 left-4">
                      <Badge className="bg-accent text-accent-foreground border-0 text-sm px-3 py-1">
                        {camper.badge}
                      </Badge>
                    </div>
                  )}
                </div>

                {/* Info */}
                <div className={i % 2 === 1 ? "lg:col-start-1" : ""}>
                  <h2 className="font-serif text-3xl sm:text-4xl font-bold text-foreground mb-2">
                    {camper.name}
                  </h2>
                  <p className="text-accent font-medium mb-5">{camper.tagline}</p>
                  <p className="text-muted-foreground leading-relaxed mb-7">
                    {camper.description}
                  </p>

                  {/* Specs */}
                  <div className="flex flex-wrap gap-6 mb-8 p-4 rounded-xl bg-muted/50 border border-border">
                    <div className="flex items-center gap-2 text-sm">
                      <Users size={16} className="text-primary" />
                      <span className="text-muted-foreground">Sleeps</span>
                      <span className="font-semibold text-foreground">{camper.sleeps}</span>
                    </div>
                    <div className="flex items-center gap-2 text-sm">
                      <Maximize2 size={16} className="text-primary" />
                      <span className="text-muted-foreground">Length</span>
                      <span className="font-semibold text-foreground">{camper.lengthFt} ft</span>
                    </div>
                    <div className="flex items-center gap-2 text-sm">
                      <Weight size={16} className="text-primary" />
                      <span className="text-muted-foreground">Weight</span>
                      <span className="font-semibold text-foreground">
                        {camper.weightLbs.toLocaleString()} lbs
                      </span>
                    </div>
                  </div>

                  {/* Features */}
                  <div className="mb-8">
                    <h4 className="text-[11px] font-semibold text-muted-foreground uppercase tracking-[0.18em] mb-4">
                      Features
                    </h4>
                    <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                      {camper.features.map((f) => (
                        <li key={f} className="flex items-start gap-2 text-sm text-muted-foreground">
                          <Check size={14} className="text-primary mt-0.5 shrink-0" />
                          {f}
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Price + CTA */}
                  <div className="flex items-center justify-between gap-4 flex-wrap">
                    <div>
                      <span className="text-3xl font-bold font-serif text-foreground">
                        ${camper.pricePerNight}
                      </span>
                      <span className="text-muted-foreground text-sm ml-1.5">/ night</span>
                    </div>
                    <Button
                      size="lg"
                      className="rounded-full px-8"
                      onClick={() => window.open(BOOKING_URL, "_blank")}
                    >
                      Reserve This Teardrop
                    </Button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
