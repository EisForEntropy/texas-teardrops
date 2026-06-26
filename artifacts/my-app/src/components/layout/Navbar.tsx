import { useState, useEffect } from "react";
import { Link, useLocation } from "wouter";
import { Moon, Sun, Menu, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useDarkMode } from "@/hooks/use-dark-mode";
import { cn } from "@/lib/utils";
import { BOOKING_URL } from "@/lib/config";

const navLinks = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/teardrops", label: "Teardrops" },
  { href: "/blog", label: "Blog" },
  { href: "/reviews", label: "Reviews" },
  { href: "/faq", label: "FAQ" },
  { href: "/contact", label: "Contact" },
];

export function Navbar() {
  const { isDark, toggle } = useDarkMode();
  const [location] = useLocation();
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  const isHero = !isScrolled && location === "/";

  useEffect(() => {
    const handler = () => setIsScrolled(window.scrollY > 40);
    window.addEventListener("scroll", handler, { passive: true });
    return () => window.removeEventListener("scroll", handler);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
  }, [location]);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [mobileOpen]);

  return (
    <header
      className={cn(
        "fixed top-0 left-0 right-0 z-50 transition-all duration-500",
        isScrolled
          ? "bg-background/97 backdrop-blur-md border-b border-border/60 shadow-sm"
          : "bg-transparent"
      )}
    >
      <nav className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-10">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link href="/" className="flex items-center shrink-0">
            <img
              src="/logo.png"
              alt="Texas Teardrops"
              className={cn(
                "h-8 w-auto transition-all duration-300",
                isHero ? "brightness-0 invert" : "brightness-0 dark:invert"
              )}
            />
          </Link>

          {/* Desktop nav */}
          <div className="hidden lg:flex items-center gap-6">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className={cn(
                  "text-[13px] font-medium tracking-wide transition-colors duration-200 relative group",
                  location === link.href
                    ? isHero ? "text-white" : "text-foreground"
                    : isHero
                    ? "text-white/75 hover:text-white"
                    : "text-foreground/55 hover:text-foreground"
                )}
              >
                {link.label}
                <span
                  className={cn(
                    "absolute -bottom-0.5 left-0 h-px bg-accent transition-all duration-300",
                    location === link.href ? "w-full" : "w-0 group-hover:w-full"
                  )}
                />
              </Link>
            ))}
          </div>

          {/* Right actions */}
          <div className="flex items-center gap-2">
            <button
              onClick={toggle}
              aria-label="Toggle dark mode"
              className={cn(
                "p-2 rounded-full transition-colors",
                isHero
                  ? "text-white/70 hover:text-white hover:bg-white/10"
                  : "text-muted-foreground hover:text-foreground hover:bg-muted"
              )}
            >
              {isDark ? <Sun size={16} /> : <Moon size={16} />}
            </button>

            <Button
              size="sm"
              className={cn(
                "hidden lg:inline-flex text-[13px] px-5 h-9 rounded-full font-medium tracking-wide",
                isHero
                  ? "bg-white text-stone-900 hover:bg-white/90 shadow-none"
                  : "shadow-none"
              )}
              onClick={() => window.open(BOOKING_URL, "_blank")}
            >
              Book Now
            </Button>

            <button
              className={cn(
                "lg:hidden p-2 rounded-md transition-colors",
                isHero ? "text-white" : "text-foreground"
              )}
              onClick={() => setMobileOpen((v) => !v)}
              aria-label="Toggle menu"
            >
              {mobileOpen ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>
        </div>
      </nav>

      {/* Mobile drawer */}
      {mobileOpen && (
        <div className="lg:hidden bg-background border-t border-border/60 min-h-[100dvh]">
          <div className="px-5 py-6 flex flex-col gap-1">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className={cn(
                  "py-3 px-4 rounded-xl text-sm font-medium transition-colors",
                  location === link.href
                    ? "bg-primary/8 text-primary font-semibold"
                    : "text-foreground/70 hover:text-foreground hover:bg-muted"
                )}
              >
                {link.label}
              </Link>
            ))}
            <div className="pt-4 border-t border-border mt-2">
              <Button
                className="w-full rounded-full"
                onClick={() => window.open(BOOKING_URL, "_blank")}
              >
                Book Now
              </Button>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
