import { Hero } from "@/components/sections/Hero";
import { WhyChooseUs } from "@/components/sections/WhyChooseUs";
import { FleetPreview } from "@/components/sections/FleetPreview";
import { Testimonials } from "@/components/sections/Testimonials";
import { FAQSection } from "@/components/sections/FAQSection";
import { BookingCTA } from "@/components/sections/BookingCTA";

export default function Home() {
  return (
    <main>
      <Hero />
      <WhyChooseUs />
      <FleetPreview />
      <Testimonials />
      <FAQSection />
      <BookingCTA />
    </main>
  );
}
