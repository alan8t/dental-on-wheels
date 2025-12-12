import { siteConfig } from "@/config/site";
import { Button } from "@/components/ui/button";
import { Phone, Menu, X } from "lucide-react";
import { useEffect, useState } from "react";
import logo from "../assets/logo.png";

const navLinks = [
  { label: "Home", href: "/" },
  { label: "Services", href: "/services" },
  { label: "Areas", href: "/areas" },
  { label: "Resources", href: "/resources" },
  { label: "FAQs", href: "/faq" },
  { label: "About", href: "/about" },
];

export function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  // Header background opacity values (top vs scrolled). Tweak these to adjust subtlety.
  const headerBgTop = "bg-card/55";
  const headerBgScrolled = "bg-card/75";

  useEffect(() => {
    const onScroll = () => setIsScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    /* Header uses a semi-transparent background for a lighter, less intrusive feel.
       Opacity is slightly higher after scrolling (see values above). */
    <header
      className={
        "fixed top-0 left-0 right-0 z-50 backdrop-blur-md border-b border-border/30 " +
        (isScrolled ? headerBgScrolled : headerBgTop)
      }
    >
      <div className="container-content flex items-center justify-between h-32 md:h-40 px-4 md:px-8">
        {/* Logo */}
        <a href="/" className="flex items-center gap-2">
          {/* Logo-safe wrapper: always transparent (no border/shadow) to prevent background bleed in header refinements */}
          <span className="inline-flex bg-transparent border-0 shadow-none rounded-full overflow-hidden h-28 md:h-36 [&>img]:h-full [&>img]:w-auto">
            <img src={logo} alt="Dental on Wheels Logo" />
          </span>
          <span className="font-display font-bold text-lg md:text-xl text-foreground">
            {siteConfig.name}
          </span>
        </a>

        {/* Desktop Navigation */}
        <nav className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <a
              key={link.label}
              href={link.href}
              className="text-muted-foreground hover:text-primary transition-colors font-medium"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* CTA Button */}
        <div className="hidden md:flex items-center gap-4">
          <a href={`tel:${siteConfig.phone}`} className="flex items-center gap-2 text-muted-foreground hover:text-primary transition-colors">
            <Phone className="w-4 h-4" />
            <span className="font-medium">{siteConfig.phone}</span>
          </a>
          <Button variant="hero" size="default" asChild>
            <a href="/work-in-progress">
              Book Now
            </a>
          </Button>
        </div>

        {/* Mobile Menu Button */}
        <button
          className="md:hidden p-2 text-foreground"
          onClick={() => setIsMenuOpen(!isMenuOpen)}
          aria-label="Toggle menu"
        >
          {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {/* Mobile Menu */}
      {isMenuOpen && (
        <div className="md:hidden bg-card border-t border-border animate-fade-in">
          <nav className="flex flex-col p-4 gap-4">
            {navLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                className="text-foreground hover:text-primary transition-colors font-medium py-2"
                onClick={() => setIsMenuOpen(false)}
              >
                {link.label}
              </a>
            ))}
            <Button variant="hero" size="lg" className="mt-2" asChild>
              <a href="/work-in-progress">
                Book Now
              </a>
            </Button>
          </nav>
        </div>
      )}
    </header>
  );
}
