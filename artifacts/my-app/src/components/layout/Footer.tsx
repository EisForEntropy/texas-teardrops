import { Link } from "wouter";
import { MapPin, Phone, Mail, Instagram, Facebook } from "lucide-react";
import {
  CONTACT_EMAIL,
  CONTACT_PHONE,
  CONTACT_LOCATION,
  SOCIAL_INSTAGRAM,
  SOCIAL_FACEBOOK,
  BOOKING_URL,
} from "@/lib/config";

export function Footer() {
  return (
    <footer className="bg-primary text-primary-foreground">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          <div className="lg:col-span-2">
            <img
              src="/logo.png"
              alt="Texas Teardrops"
              className="h-12 w-auto mb-6 brightness-0 invert"
            />
            <p className="text-primary-foreground/75 text-sm leading-relaxed max-w-sm">
              Handcrafted teardrop campers for the modern Texas adventurer. We
              believe the best memories are made outdoors — we just make sure
              you're comfortable while you make them.
            </p>
            <div className="flex gap-4 mt-6">
              <a
                href={SOCIAL_INSTAGRAM}
                target="_blank"
                rel="noopener noreferrer"
                className="p-2 rounded-full bg-primary-foreground/10 hover:bg-primary-foreground/20 transition-colors"
                aria-label="Instagram"
              >
                <Instagram size={18} />
              </a>
              <a
                href={SOCIAL_FACEBOOK}
                target="_blank"
                rel="noopener noreferrer"
                className="p-2 rounded-full bg-primary-foreground/10 hover:bg-primary-foreground/20 transition-colors"
                aria-label="Facebook"
              >
                <Facebook size={18} />
              </a>
            </div>
          </div>

          <div>
            <h4 className="font-semibold text-sm tracking-widest uppercase mb-6 text-primary-foreground/60">
              Explore
            </h4>
            <ul className="space-y-3">
              {[
                { href: "/", label: "Home" },
                { href: "/fleet", label: "Our Fleet" },
                { href: "/about", label: "About Us" },
                { href: "/contact", label: "Contact" },
              ].map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-primary-foreground/75 hover:text-primary-foreground transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-semibold text-sm tracking-widest uppercase mb-6 text-primary-foreground/60">
              Contact
            </h4>
            <ul className="space-y-4">
              <li className="flex items-start gap-3 text-sm text-primary-foreground/75">
                <MapPin size={16} className="mt-0.5 shrink-0" />
                <span>{CONTACT_LOCATION}</span>
              </li>
              <li className="flex items-center gap-3 text-sm text-primary-foreground/75">
                <Phone size={16} className="shrink-0" />
                <a
                  href={`tel:${CONTACT_PHONE.replace(/\D/g, "")}`}
                  className="hover:text-primary-foreground transition-colors"
                >
                  {CONTACT_PHONE}
                </a>
              </li>
              <li className="flex items-center gap-3 text-sm text-primary-foreground/75">
                <Mail size={16} className="shrink-0" />
                <a
                  href={`mailto:${CONTACT_EMAIL}`}
                  className="hover:text-primary-foreground transition-colors"
                >
                  {CONTACT_EMAIL}
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-16 pt-8 border-t border-primary-foreground/20 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-primary-foreground/50">
          <p>© {new Date().getFullYear()} Texas Teardrops. All rights reserved.</p>
          <div className="flex gap-6">
            <a href="#" className="hover:text-primary-foreground/80 transition-colors">
              Privacy Policy
            </a>
            <a href="#" className="hover:text-primary-foreground/80 transition-colors">
              Terms of Service
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
