import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";
import { BOOKING_URL } from "@/lib/config";

export function Hero() {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background image */}
      <div
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{
          backgroundImage:
            "url('https://images.unsplash.com/photo-1504280390367-361c6d9f38f4?w=1800&q=85')",
        }}
      />
      {/* Gradient overlay */}
      <div className="absolute inset-0 bg-gradient-to-b from-black/55 via-black/35 to-black/65" />

      {/* Content */}
      <div className="relative z-10 max-w-4xl mx-auto px-5 sm:px-8 text-center text-white">
        <p className="text-sm font-medium tracking-[0.2em] uppercase text-white/60 mb-8">
          Luxury Teardrop Camper Rentals · DFW, Texas
        </p>

        <h1 className="font-serif text-5xl sm:text-6xl lg:text-[5.5rem] font-bold leading-[1.05] tracking-tight mb-7">
          Effortless luxury,
          <br />
          <em className="not-italic" style={{ color: "#c8904e" }}>
            under Texas skies.
          </em>
        </h1>

        <p className="text-lg sm:text-xl text-white/70 max-w-xl mx-auto mb-12 leading-relaxed font-light">
          Handcrafted teardrop campers delivered to your door. No towing,
          no setup — just arrive and enjoy the outdoors in comfort.
        </p>

        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Button
            size="lg"
            className="rounded-full text-[15px] px-9 py-6 font-medium tracking-wide shadow-none"
            style={{ backgroundColor: "#c8904e", color: "#fff" }}
            onMouseEnter={(e) => ((e.currentTarget as HTMLButtonElement).style.backgroundColor = "#b87d3e")}
            onMouseLeave={(e) => ((e.currentTarget as HTMLButtonElement).style.backgroundColor = "#c8904e")}
            onClick={() => window.open(BOOKING_URL, "_blank")}
          >
            Check Availability <ArrowRight size={17} className="ml-2" />
          </Button>
          <Button
            asChild
            size="lg"
            variant="outline"
            className="rounded-full text-[15px] px-9 py-6 border-white/30 text-white bg-white/8 hover:bg-white/15 font-medium tracking-wide backdrop-blur-sm shadow-none"
          >
            <Link href="/fleet">View Our Fleet</Link>
          </Button>
        </div>
      </div>

      {/* Fade into page */}
      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-background to-transparent" />
    </section>
  );
}
