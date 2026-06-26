import { useState, useEffect } from "react";
import { Link, useLocation } from "wouter";
import { Moon, Sun, Menu, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useDarkMode } from "@/hooks/use-dark-mode";
import { cn } from "@/lib/utils";
import { BOOKING_URL } from "@/lib/config";

const navLinks = [
  { href: "/", label: "Home" },
  { href: "/fleet", label: "Our Fleet" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
];

export function Navbar() {
  const { isDark, toggle } = useDarkMode();
  const [location] = useLocation();
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const handler = () => setIsScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handler);
    return () => window.removeEventListener("scroll", handler);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
  }, [location]);

  return (
    <header
      className={cn(
        "fixed top-0 left-0 right-0 z-50 transition-all duration-300",
        isScrolled
          ? "bg-background/95 backdrop-blur-md border-b border-border shadow-sm"
          : "bg-transparent"
      )}
    >
      <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-18 py-3">
          <Link href="/" className="flex items-center gap-3 group">
            <img
              src="/logo.png"
              alt="Texas Teardrops"
              className={cn(
                "h-10 w-auto transition-all duration-300",
                !isScrolled && location === "/" ? "brightness-0 invert" : "brightness-0 dark:invert"
              )}
            />
          </Link>

          <div className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className={cn(
                  "text-sm font-medium tracking-wide transition-colors duration-200 relative group",
                  location === link.href
                    ? "text-primary"
                    : !isScrolled && location === "/"
                    ? "text-white/90 hover:text-white"
                    : "text-foreground/70 hover:text-foreground"
                )}
              >
                {link.label}
                <span
                  className={cn(
                    "absolute -bottom-1 left-0 h-0.5 bg-accent transition-all duration-300",
                    location === link.href ? "w-full" : "w-0 group-hover:w-full"
                  )}
                />
              </Link>
            ))}
          </div>

          <div className="flex items-center gap-3">
            <button
              onClick={toggle}
              aria-label="Toggle dark mode"
              className={cn(
                "p-2 rounded-full transition-colors",
                !isScrolled && location === "/"
                  ? "text-white/80 hover:text-white hover:bg-white/10"
                  : "text-muted-foreground hover:text-foreground hover:bg-muted"
              )}
            >
              {isDark ? <Sun size={18} /> : <Moon size={18} />}
            </button>

            <Button
              size="sm"
              className={cn(
                "hidden md:inline-flex",
                !isScrolled && location === "/"
                  ? "bg-white text-primary hover:bg-white/90"
                  : ""
              )}
              onClick={() => window.open(BOOKING_URL, "_blank")}
            >
              Book Now
            </Button>

            <button
              className={cn(
                "md:hidden p-2 rounded-md",
                !isScrolled && location === "/"
                  ? "text-white"
                  : "text-foreground"
              )}
              onClick={() => setMobileOpen((v) => !v)}
              aria-label="Toggle menu"
            >
              {mobileOpen ? <X size={22} /> : <Menu size={22} />}
            </button>
          </div>
        </div>
      </nav>

      {mobileOpen && (
        <div className="md:hidden bg-background/98 backdrop-blur-md border-t border-border">
          <div className="px-4 py-4 flex flex-col gap-1">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className={cn(
                  "py-3 px-4 rounded-lg text-sm font-medium transition-colors",
                  location === link.href
                    ? "bg-primary text-primary-foreground"
                    : "text-foreground/80 hover:bg-muted"
                )}
              >
                {link.label}
              </Link>
            ))}
            <Button className="mt-3" onClick={() => window.open(BOOKING_URL, "_blank")}>
              Book Now
            </Button>
          </div>
        </div>
      )}
    </header>
  );
}
