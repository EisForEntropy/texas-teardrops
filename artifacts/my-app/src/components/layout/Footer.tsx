import { Link } from "wouter";
import { MapPin, Phone, Mail, Instagram, Facebook } from "lucide-react";
import {
  CONTACT_EMAIL,
  CONTACT_PHONE,
  CONTACT_LOCATION,
  SOCIAL_INSTAGRAM,
  SOCIAL_FACEBOOK,
  SOCIAL_TIKTOK,
} from "@/lib/config";

function TikTokIcon({ size = 15 }: { size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
    >
      <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-2.88 2.5 2.89 2.89 0 0 1-2.89-2.89 2.89 2.89 0 0 1 2.89-2.89c.28 0 .54.04.79.1V9.01a6.33 6.33 0 0 0-.79-.05 6.34 6.34 0 0 0-6.34 6.34 6.34 6.34 0 0 0 6.34 6.34 6.34 6.34 0 0 0 6.33-6.34V8.75a8.27 8.27 0 0 0 4.84 1.54V6.84a4.85 4.85 0 0 1-1.07-.15z" />
    </svg>
  );
}

const footerNav = [
  {
    heading: "Explore",
    links: [
      { href: "/", label: "Home" },
      { href: "/teardrops", label: "Our Teardrops" },
      { href: "/about", label: "About" },
      { href: "/blog", label: "Blog" },
    ],
  },
  {
    heading: "Help",
    links: [
      { href: "/reviews", label: "Reviews" },
      { href: "/faq", label: "FAQ" },
      { href: "/contact", label: "Contact" },
    ],
  },
];

const socials = [
  { href: SOCIAL_INSTAGRAM, label: "Instagram", icon: <Instagram size={15} style={{ color: "#9a9590" }} /> },
  { href: SOCIAL_FACEBOOK, label: "Facebook", icon: <Facebook size={15} style={{ color: "#9a9590" }} /> },
  { href: SOCIAL_TIKTOK, label: "TikTok", icon: <TikTokIcon size={15} /> },
];

export function Footer() {
  return (
    <footer style={{ backgroundColor: "#100f0d", color: "#e8e4de" }}>
      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-10 pt-16 pb-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-12 mb-14">
          {/* Brand */}
          <div className="lg:col-span-2">
            <img
              src="/logo.png"
              alt="Texas Teardrops"
              className="h-9 w-auto mb-6 brightness-0 invert opacity-90"
            />
            <p className="text-sm leading-relaxed max-w-xs" style={{ color: "#9a9590" }}>
              Luxury teardrop camper rentals for the DFW area and beyond.
              We handle every detail so you can focus on the adventure.
            </p>
            <div className="flex gap-3 mt-7">
              {socials.map((s) => (
                <a
                  key={s.label}
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={s.label}
                  className="w-9 h-9 rounded-full flex items-center justify-center transition-colors"
                  style={{ backgroundColor: "#1e1c1a", color: "#9a9590" }}
                  onMouseEnter={(e) => ((e.currentTarget as HTMLAnchorElement).style.backgroundColor = "#2c2926")}
                  onMouseLeave={(e) => ((e.currentTarget as HTMLAnchorElement).style.backgroundColor = "#1e1c1a")}
                >
                  {s.icon}
                </a>
              ))}
            </div>
          </div>

          {/* Nav columns */}
          {footerNav.map((col) => (
            <div key={col.heading}>
              <p className="text-[11px] font-semibold tracking-[0.18em] uppercase mb-5" style={{ color: "#5c5952" }}>
                {col.heading}
              </p>
              <ul className="space-y-3">
                {col.links.map((link) => (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      className="text-sm transition-colors"
                      style={{ color: "#9a9590" }}
                      onMouseEnter={(e) => ((e.currentTarget as HTMLAnchorElement).style.color = "#e8e4de")}
                      onMouseLeave={(e) => ((e.currentTarget as HTMLAnchorElement).style.color = "#9a9590")}
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}

          {/* Contact */}
          <div>
            <p className="text-[11px] font-semibold tracking-[0.18em] uppercase mb-5" style={{ color: "#5c5952" }}>
              Contact
            </p>
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <MapPin size={14} className="mt-0.5 shrink-0" style={{ color: "#5c5952" }} />
                <span className="text-sm" style={{ color: "#9a9590" }}>{CONTACT_LOCATION}</span>
              </li>
              <li className="flex items-center gap-3">
                <Phone size={14} className="shrink-0" style={{ color: "#5c5952" }} />
                <a
                  href={`tel:${CONTACT_PHONE.replace(/\D/g, "")}`}
                  className="text-sm transition-colors"
                  style={{ color: "#9a9590" }}
                  onMouseEnter={(e) => ((e.currentTarget as HTMLAnchorElement).style.color = "#e8e4de")}
                  onMouseLeave={(e) => ((e.currentTarget as HTMLAnchorElement).style.color = "#9a9590")}
                >
                  {CONTACT_PHONE}
                </a>
              </li>
              <li className="flex items-center gap-3">
                <Mail size={14} className="shrink-0" style={{ color: "#5c5952" }} />
                <a
                  href={`mailto:${CONTACT_EMAIL}`}
                  className="text-sm transition-colors"
                  style={{ color: "#9a9590" }}
                  onMouseEnter={(e) => ((e.currentTarget as HTMLAnchorElement).style.color = "#e8e4de")}
                  onMouseLeave={(e) => ((e.currentTarget as HTMLAnchorElement).style.color = "#9a9590")}
                >
                  {CONTACT_EMAIL}
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom bar */}
        <div
          className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4"
          style={{ borderTop: "1px solid #1e1c1a" }}
        >
          <p className="text-xs" style={{ color: "#4a4742" }}>
            © {new Date().getFullYear()} Texas Teardrops. All rights reserved.
          </p>
          <div className="flex gap-6">
            {["Privacy Policy", "Terms of Service"].map((label) => (
              <a
                key={label}
                href="#"
                className="text-xs transition-colors"
                style={{ color: "#4a4742" }}
                onMouseEnter={(e) => ((e.currentTarget as HTMLAnchorElement).style.color = "#9a9590")}
                onMouseLeave={(e) => ((e.currentTarget as HTMLAnchorElement).style.color = "#4a4742")}
              >
                {label}
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
