import { useState, useEffect } from "react";
import { useSearch } from "wouter";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Mail, Phone, MapPin, CheckCircle2 } from "lucide-react";
import { campers } from "@/lib/campers";

export default function Contact() {
  const search = useSearch();
  const params = new URLSearchParams(search);
  const preselectedCamper = params.get("camper") ?? "";

  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    camper: preselectedCamper,
    startDate: "",
    endDate: "",
    message: "",
  });
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    window.scrollTo({ top: 0 });
  }, []);

  const handleChange = (field: string, value: string) => {
    setForm((prev) => ({ ...prev, [field]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  if (submitted) {
    return (
      <main className="pt-24 min-h-screen flex items-center justify-center bg-background px-4">
        <div className="text-center max-w-md">
          <CheckCircle2 size={56} className="text-primary mx-auto mb-6" />
          <h2 className="font-serif text-3xl font-bold text-foreground mb-4">
            We'll be in touch soon!
          </h2>
          <p className="text-muted-foreground leading-relaxed">
            Thanks for reaching out, {form.name.split(" ")[0]}. We typically
            respond within a few hours. Keep an eye on{" "}
            <span className="text-foreground font-medium">{form.email}</span>.
          </p>
        </div>
      </main>
    );
  }

  return (
    <main className="pt-24 bg-background">
      <section className="py-16 bg-secondary/40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <p className="text-accent text-sm font-semibold tracking-widest uppercase mb-3">
            Book a Camper
          </p>
          <h1 className="font-serif text-5xl sm:text-6xl font-bold text-foreground mb-5">
            Let's plan your trip
          </h1>
          <p className="text-muted-foreground text-lg max-w-xl mx-auto">
            Fill out the form below and we'll confirm availability and send you
            everything you need to know.
          </p>
        </div>
      </section>

      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
            <div className="lg:col-span-2">
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div className="space-y-2">
                    <Label htmlFor="name">Full Name *</Label>
                    <Input
                      id="name"
                      required
                      placeholder="Jane Smith"
                      value={form.name}
                      onChange={(e) => handleChange("name", e.target.value)}
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="email">Email Address *</Label>
                    <Input
                      id="email"
                      type="email"
                      required
                      placeholder="jane@example.com"
                      value={form.email}
                      onChange={(e) => handleChange("email", e.target.value)}
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div className="space-y-2">
                    <Label htmlFor="phone">Phone Number</Label>
                    <Input
                      id="phone"
                      type="tel"
                      placeholder="(512) 555-0100"
                      value={form.phone}
                      onChange={(e) => handleChange("phone", e.target.value)}
                    />
                  </div>
                  <div className="space-y-2">
                    <Label>Camper of Interest *</Label>
                    <Select
                      value={form.camper}
                      onValueChange={(v) => handleChange("camper", v)}
                      required
                    >
                      <SelectTrigger>
                        <SelectValue placeholder="Select a camper" />
                      </SelectTrigger>
                      <SelectContent>
                        {campers.map((c) => (
                          <SelectItem key={c.id} value={c.id}>
                            {c.name} — ${c.pricePerNight}/night
                          </SelectItem>
                        ))}
                        <SelectItem value="unsure">Not sure yet</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div className="space-y-2">
                    <Label htmlFor="startDate">Trip Start Date</Label>
                    <Input
                      id="startDate"
                      type="date"
                      value={form.startDate}
                      onChange={(e) => handleChange("startDate", e.target.value)}
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="endDate">Trip End Date</Label>
                    <Input
                      id="endDate"
                      type="date"
                      value={form.endDate}
                      onChange={(e) => handleChange("endDate", e.target.value)}
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="message">Tell us about your trip</Label>
                  <Textarea
                    id="message"
                    rows={5}
                    placeholder="Where are you headed? Any special requests or questions?"
                    value={form.message}
                    onChange={(e) => handleChange("message", e.target.value)}
                  />
                </div>

                <Button type="submit" size="lg" className="w-full sm:w-auto px-10">
                  Send My Request
                </Button>
              </form>
            </div>

            <div className="space-y-8">
              <div>
                <h3 className="font-serif text-xl font-semibold text-foreground mb-6">
                  Get in touch
                </h3>
                <ul className="space-y-5">
                  <li className="flex items-start gap-4">
                    <div className="w-9 h-9 rounded-lg bg-primary/10 flex items-center justify-center shrink-0 mt-0.5">
                      <MapPin size={16} className="text-primary" />
                    </div>
                    <div>
                      <p className="font-medium text-sm text-foreground">Based in</p>
                      <p className="text-muted-foreground text-sm">Austin, Texas</p>
                      <p className="text-muted-foreground text-sm">Delivery statewide</p>
                    </div>
                  </li>
                  <li className="flex items-start gap-4">
                    <div className="w-9 h-9 rounded-lg bg-primary/10 flex items-center justify-center shrink-0 mt-0.5">
                      <Phone size={16} className="text-primary" />
                    </div>
                    <div>
                      <p className="font-medium text-sm text-foreground">Phone</p>
                      <a
                        href="tel:+15125550100"
                        className="text-muted-foreground text-sm hover:text-foreground transition-colors"
                      >
                        (512) 555-0100
                      </a>
                    </div>
                  </li>
                  <li className="flex items-start gap-4">
                    <div className="w-9 h-9 rounded-lg bg-primary/10 flex items-center justify-center shrink-0 mt-0.5">
                      <Mail size={16} className="text-primary" />
                    </div>
                    <div>
                      <p className="font-medium text-sm text-foreground">Email</p>
                      <a
                        href="mailto:hello@texasteardrops.com"
                        className="text-muted-foreground text-sm hover:text-foreground transition-colors"
                      >
                        hello@texasteardrops.com
                      </a>
                    </div>
                  </li>
                </ul>
              </div>

              <div className="p-6 rounded-2xl bg-secondary/60 border border-border">
                <h4 className="font-serif font-semibold text-foreground mb-3">
                  Response time
                </h4>
                <p className="text-muted-foreground text-sm leading-relaxed">
                  We respond to all inquiries within a few hours during business
                  hours (Mon–Sun, 8am–8pm CT). For urgent questions, call us
                  directly.
                </p>
              </div>

              <div className="p-6 rounded-2xl bg-primary/5 border border-primary/20">
                <h4 className="font-serif font-semibold text-foreground mb-3">
                  Delivery included
                </h4>
                <p className="text-muted-foreground text-sm leading-relaxed">
                  We deliver to campgrounds, state parks, and private land
                  across Texas. Delivery fees vary by distance — ask us for a
                  quote.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
