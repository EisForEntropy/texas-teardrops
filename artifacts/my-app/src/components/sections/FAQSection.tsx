import { Link } from "wouter";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

export const faqItems = [
  {
    q: "What's included with every rental?",
    a: "Every Texas Teardrops rental comes fully outfitted: a made-up bed with linens and pillows, a fully equipped galley kitchen (cookware, utensils, propane), LED lighting, USB and AC power, a roof vent fan, and a welcome kit with Texas essentials. You just show up — we handle the rest.",
  },
  {
    q: "Do I need experience towing a trailer?",
    a: "No prior towing experience is required. Our campers are lightweight (850–1,800 lbs) and easy to tow with most mid-size SUVs and many cars. We provide a complete towing tutorial and a checklist before your trip, and our team is available by phone throughout your rental.",
  },
  {
    q: "Do you deliver the camper to my campsite?",
    a: "Yes — delivery is one of our most popular options. We deliver to campgrounds, state parks, private land, and backyards across the DFW area and beyond. Delivery fees are based on distance. Contact us for a quote specific to your destination.",
  },
  {
    q: "Where can I take the camper?",
    a: "Anywhere in Texas that allows trailer camping — state parks, national parks, private campgrounds, friends' land, or your own driveway. We just ask that you keep the camper within Texas borders and let us know your general destination.",
  },
  {
    q: "What's your cancellation policy?",
    a: "Cancellations made 14+ days before your trip receive a full refund. Cancellations 7–13 days out receive a 50% refund. Within 7 days, rentals are non-refundable, but we'll work with you to reschedule if possible.",
  },
  {
    q: "Are the campers pet-friendly?",
    a: "Yes — we love dogs (and cats) too. A small pet fee applies per rental. Please let us know your pet's size when booking so we can confirm the right camper for your crew.",
  },
  {
    q: "How far in advance should I book?",
    a: "For spring weekends (March–May) and holiday weekends, we recommend booking 4–8 weeks in advance. Weekday and off-season rentals are often available with shorter notice. Booking early also guarantees your choice of camper.",
  },
  {
    q: "What power options do the campers have?",
    a: "All campers include 12V USB charging and standard AC outlets when connected to a campground hookup. Several models include solar panels (100–300W) and lithium battery banks for off-grid use. Our off-grid models can run for 2–3 days without shore power.",
  },
];

export function FAQSection() {
  return (
    <section className="py-24 bg-secondary/30">
      <div className="max-w-3xl mx-auto px-5 sm:px-8">
        <div className="text-center mb-14">
          <p className="text-accent text-[11px] font-semibold tracking-[0.2em] uppercase mb-3">
            FAQ
          </p>
          <h2 className="font-serif text-4xl sm:text-5xl font-bold text-foreground">
            Common questions
          </h2>
        </div>

        <Accordion type="single" collapsible className="space-y-2">
          {faqItems.map((item, i) => (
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

        <p className="text-center text-sm text-muted-foreground mt-10">
          Still have questions?{" "}
          <Link href="/contact" className="text-primary font-medium hover:underline">
            Reach out to us
          </Link>{" "}
          — we're happy to help.
        </p>
      </div>
    </section>
  );
}
