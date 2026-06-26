import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { ArrowRight, Star } from "lucide-react";
import { BOOKING_URL } from "@/lib/config";

export function Hero() {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      <div
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{
          backgroundImage:
            "url('https://images.unsplash.com/photo-1504280390367-361c6d9f38f4?w=1600&q=85')",
        }}
      />
      <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/40 to-black/70" />

      <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center text-white">
        <div className="flex items-center justify-center gap-1.5 mb-6">
          {[...Array(5)].map((_, i) => (
            <Star key={i} size={16} className="fill-accent text-accent" />
          ))}
          <span className="ml-2 text-sm text-white/80 font-medium">
            5.0 · Trusted by 500+ Texas adventurers
          </span>
        </div>

        <h1 className="font-serif text-5xl sm:text-6xl lg:text-7xl font-bold leading-tight mb-6">
          Adventure Awaits.
          <br />
          <span className="italic text-accent" style={{ color: "#c8834a" }}>
            Comfort Guaranteed.
          </span>
        </h1>

        <p className="text-lg sm:text-xl text-white/80 max-w-2xl mx-auto mb-10 leading-relaxed">
          Handcrafted teardrop campers delivered across Texas. Sleep under the
          stars without sacrificing a single comfort.
        </p>

        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Button
            asChild
            size="lg"
            className="bg-accent hover:bg-accent/90 text-accent-foreground text-base px-8 py-6"
          >
            <Link href="/fleet">
              Browse Our Fleet <ArrowRight size={18} className="ml-2" />
            </Link>
          </Button>
          <Button
            size="lg"
            variant="outline"
            className="border-white/40 text-white bg-white/10 hover:bg-white/20 text-base px-8 py-6"
            onClick={() => window.open(BOOKING_URL, "_blank")}
          >
            Reserve a Camper
          </Button>
        </div>
      </div>

      <div className="absolute bottom-10 left-0 right-0 z-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-3 gap-4 max-w-lg mx-auto">
            {[
              { value: "6", label: "Campers" },
              { value: "500+", label: "Trips" },
              { value: "5★", label: "Rating" },
            ].map((stat) => (
              <div key={stat.label} className="text-center text-white">
                <div className="text-2xl font-bold font-serif">{stat.value}</div>
                <div className="text-xs text-white/60 mt-0.5">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="absolute bottom-0 left-0 right-0 h-24 bg-gradient-to-t from-background to-transparent" />
    </section>
  );
}
