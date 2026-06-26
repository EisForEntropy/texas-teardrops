import { Link } from "wouter";
import { ArrowRight, Users, Maximize2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { campers } from "@/lib/campers";

export function FleetPreview() {
  const featured = campers.slice(0, 3);

  return (
    <section className="py-24 bg-secondary/40">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 mb-14">
          <div>
            <p className="text-accent text-[11px] font-semibold tracking-[0.2em] uppercase mb-3">
              Our Teardrops
            </p>
            <h2 className="font-serif text-4xl sm:text-5xl font-bold text-foreground">
              Find your perfect teardrop
            </h2>
          </div>
          <Button asChild variant="outline" className="shrink-0 rounded-full">
            <Link href="/teardrops">
              View all {campers.length} teardrops <ArrowRight size={16} className="ml-2" />
            </Link>
          </Button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {featured.map((camper) => (
            <Link key={camper.id} href={`/teardrops#${camper.id}`}>
              <div className="group rounded-2xl overflow-hidden border border-border bg-card hover:shadow-xl transition-all duration-300 cursor-pointer">
                <div className="relative h-56 overflow-hidden">
                  <img
                    src={camper.image}
                    alt={camper.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  {camper.badge && (
                    <div className="absolute top-4 left-4">
                      <Badge className="bg-accent text-accent-foreground border-0">
                        {camper.badge}
                      </Badge>
                    </div>
                  )}
                </div>

                <div className="p-6">
                  <h3 className="font-serif text-xl font-semibold text-foreground mb-1">
                    {camper.name}
                  </h3>
                  <p className="text-muted-foreground text-sm mb-4">
                    {camper.tagline}
                  </p>

                  <div className="flex items-center gap-4 text-xs text-muted-foreground mb-5">
                    <span className="flex items-center gap-1.5">
                      <Users size={13} /> Sleeps {camper.sleeps}
                    </span>
                    <span className="flex items-center gap-1.5">
                      <Maximize2 size={13} /> {camper.lengthFt} ft
                    </span>
                  </div>

                  <div className="flex items-center justify-between">
                    <div>
                      <span className="text-2xl font-bold font-serif text-foreground">
                        ${camper.pricePerNight}
                      </span>
                      <span className="text-muted-foreground text-sm ml-1">
                        / night
                      </span>
                    </div>
                    <span className="text-primary text-sm font-medium group-hover:underline">
                      View details →
                    </span>
                  </div>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
