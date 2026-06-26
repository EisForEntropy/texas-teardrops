import { useEffect } from "react";
import { Link } from "wouter";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { faqItems } from "@/components/sections/FAQSection";
import { BOOKING_URL } from "@/lib/config";

const additionalFAQs = [
  {
    q: "What's the minimum rental period?",
    a: "Our minimum rental is 2 nights. Most guests book 3–5 nights for a full long-weekend experience. We also offer weekly rates that provide significant savings for trips of 7+ nights.",
  },
  {
    q: "Can I pick up the camper instead of getting it delivered?",
    a: "Yes — pickup is available from our DFW location. You'll need a suitable tow vehicle and a standard ball hitch (1 7/8\" or 2\"). We verify your setup before you leave and provide a full walkthrough.",
  },
  {
    q: "What happens if something breaks during my trip?",
    a: "Call us immediately. We have a 7-day support line and will troubleshoot with you by phone. For anything we can't resolve remotely, we'll arrange a swap or refund depending on the situation. You are never left stranded.",
  },
  {
    q: "Is there a security deposit?",
    a: "Yes — a refundable security deposit is required at booking. The deposit amount varies by camper model ($300–$500). It's refunded within 5 business days of your return, provided the camper is returned in the same condition.",
  },
  {
    q: "Do I need special insurance to rent?",
    a: "Your personal auto insurance typically extends to towed trailers — we recommend confirming with your insurer before your trip. We also include our own liability coverage on all rentals. Ask us for details.",
  },
  {
    q: "Can I book for multiple families or groups?",
    a: "Absolutely. We can accommodate groups by reserving multiple campers at the same campground. Contact us directly for group bookings — we offer group rates for 3+ campers rented simultaneously.",
  },
  {
    q: "Are the campers heated for cold-weather camping?",
    a: "Several of our campers are equipped with electric heating systems. Our Hill Country and Big Bend models are designed for four-season comfort. Be sure to mention if you're planning a winter trip when booking.",
  },
  {
    q: "What's the process when I return the camper?",
    a: "Return the camper clean (we provide a basic cleaning checklist), empty the gray water tank if applicable, and return all included equipment. We do a walkthrough together and release your deposit once everything checks out.",
  },
];

const allFAQs = [...faqItems, ...additionalFAQs];

const categories = [
  { label: "Booking & Pricing", range: [0, 2] },
  { label: "Towing & Logistics", range: [1, 3] },
  { label: "On the Road", range: [5, 7] },
  { label: "Policies", range: [4, 6] },
];

export default function FAQ() {
  useEffect(() => { window.scrollTo({ top: 0 }); }, []);

  return (
    <main className="pt-16 bg-background">
      {/* Header */}
      <section className="py-20 bg-secondary/30">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-10">
          <p className="text-[11px] font-semibold tracking-[0.2em] uppercase text-accent mb-3">
            FAQ
          </p>
          <h1 className="font-serif text-5xl sm:text-6xl font-bold text-foreground mb-5">
            Frequently asked questions
          </h1>
          <p className="text-muted-foreground text-lg max-w-xl">
            Everything you need to know before your first trip with us. If you
            don't find your answer here, we're always happy to chat.
          </p>
        </div>
      </section>

      {/* FAQ list */}
      <section className="py-16">
        <div className="max-w-3xl mx-auto px-5 sm:px-8">
          <Accordion type="single" collapsible className="space-y-2">
            {allFAQs.map((item, i) => (
              <AccordionItem
                key={i}
                value={`item-${i}`}
                className="border border-border rounded-xl px-6 bg-card"
              >
                <AccordionTrigger className="font-serif text-base font-semibold text-left py-5 hover:no-underline">
                  {item.q}
                </AccordionTrigger>
                <AccordionContent className="text-muted-foreground text-sm leading-relaxed pb-5">
                  {item.a}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </section>

      {/* Still have questions */}
      <section className="py-16 bg-secondary/30">
        <div className="max-w-2xl mx-auto px-5 text-center">
          <h2 className="font-serif text-3xl font-bold text-foreground mb-4">
            Still have a question?
          </h2>
          <p className="text-muted-foreground text-sm leading-relaxed mb-8">
            Our team is available 7 days a week, 8am–8pm CT. Reach out and
            we'll get back to you within a few hours.
          </p>
          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <Link
              href="/contact"
              className="inline-flex items-center justify-center gap-2 bg-primary text-primary-foreground font-medium text-sm px-8 py-3 rounded-full hover:bg-primary/90 transition-colors"
            >
              Send a Message
            </Link>
            <button
              onClick={() => window.open(BOOKING_URL, "_blank")}
              className="inline-flex items-center justify-center gap-2 border border-border text-foreground font-medium text-sm px-8 py-3 rounded-full hover:bg-muted transition-colors"
            >
              Check Availability
            </button>
          </div>
        </div>
      </section>
    </main>
  );
}
