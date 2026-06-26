import { Button } from "@/components/ui/button";
import { ArrowRight, CalendarDays } from "lucide-react";
import { BOOKING_URL } from "@/lib/config";
import { Link } from "wouter";

export function BookingCTA() {
  return (
    <section className="relative py-28 overflow-hidden">
      <div
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{
          backgroundImage:
            "url('https://images.unsplash.com/photo-1537905569824-f89f14cceb68?w=1600&q=80')",
        }}
      />
      <div className="absolute inset-0 bg-primary/85" />

      <div className="relative z-10 max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center text-primary-foreground">
        <CalendarDays size={40} className="mx-auto mb-6 text-primary-foreground/60" />
        <h2 className="font-serif text-4xl sm:text-5xl font-bold mb-6 leading-tight">
          Ready to escape the ordinary?
        </h2>
        <p className="text-primary-foreground/75 text-lg mb-10 leading-relaxed">
          Texas has millions of acres of public land, hundreds of state parks,
          and some of the most spectacular scenery in the country. Let's get
          you out there.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Button
            size="lg"
            className="bg-accent hover:bg-accent/90 text-accent-foreground text-base px-8 py-6"
            onClick={() => window.open(BOOKING_URL, "_blank")}
          >
            Reserve Your Camper <ArrowRight size={18} className="ml-2" />
          </Button>
          <Button
            asChild
            size="lg"
            variant="outline"
            className="border-primary-foreground/30 text-primary-foreground bg-primary-foreground/10 hover:bg-primary-foreground/20 text-base px-8 py-6"
          >
            <Link href="/teardrops">View Our Teardrops</Link>
          </Button>
        </div>
      </div>
    </section>
  );
}
