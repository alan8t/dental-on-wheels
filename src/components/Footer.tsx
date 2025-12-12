import { siteConfig } from "@/config/site";
import { Phone, Mail, MapPin, Facebook, Instagram, Linkedin } from "lucide-react";

const footerLinks = {
  services: [
    { label: "Check-ups & Cleans", href: "/services" },
    { label: "Preventive Care", href: "/services" },
    { label: "Restorative Dentistry", href: "/services" },
    { label: "Children's Dentistry", href: "/services" },
    { label: "Aged Care Services", href: "/services" },
  ],
  company: [
    { label: "Services", href: "/services" },
    { label: "Areas", href: "/areas" },
    { label: "Resources", href: "/resources" },
    { label: "FAQs", href: "/faq" },
    { label: "About", href: "/about" },
  ],
  legal: [
    { label: "Privacy Policy", href: "/privacy" },
    { label: "Terms of Service", href: "/terms" },
    { label: "Accessibility", href: "/accessibility" },
  ],
};

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-foreground text-background/80">
      <div className="container-content section-padding pb-8">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-12 lg:gap-8 mb-12">
          {/* Brand */}
          <div className="lg:col-span-1">
            <a href="/" className="flex items-center gap-2 mb-6">
              <div className="w-10 h-10 rounded-full bg-primary flex items-center justify-center">
                <span className="text-primary-foreground text-xl">🦷</span>
              </div>
              <span className="font-display font-bold text-xl text-background">
                {siteConfig.name}
              </span>
            </a>
            <p className="text-background/70 mb-6">
              Professional mobile dental care that comes to you. Quality dentistry in the 
              comfort of your home.
            </p>
            <div className="flex gap-4">
              <a href="/work-in-progress" className="w-10 h-10 rounded-full bg-background/10 flex items-center justify-center hover:bg-primary hover:scale-110 transition-all">
                <Facebook className="w-5 h-5" />
              </a>
              <a href="/work-in-progress" className="w-10 h-10 rounded-full bg-background/10 flex items-center justify-center hover:bg-secondary hover:scale-110 transition-all">
                <Instagram className="w-5 h-5" />
              </a>
              <a href="/work-in-progress" className="w-10 h-10 rounded-full bg-background/10 flex items-center justify-center hover:bg-brand-yellow hover:scale-110 transition-all">
                <Linkedin className="w-5 h-5" />
              </a>
            </div>
          </div>

          {/* Services */}
          <div>
            <h4 className="font-display font-bold text-background mb-4">Services</h4>
            <ul className="space-y-3">
              {footerLinks.services.map((link) => (
                <li key={link.label}>
                  <a href={link.href} className="hover:text-primary transition-colors">
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Company */}
          <div>
            <h4 className="font-display font-bold text-background mb-4">Company</h4>
            <ul className="space-y-3">
              {footerLinks.company.map((link) => (
                <li key={link.label}>
                  <a href={link.href} className="hover:text-primary transition-colors">
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-display font-bold text-background mb-4">Contact Us</h4>
            <ul className="space-y-4">
              <li>
                <a href={`tel:${siteConfig.phone}`} className="flex items-center gap-3 hover:text-primary transition-colors">
                  <Phone className="w-5 h-5 text-primary" />
                  {siteConfig.phone}
                </a>
              </li>
              <li>
                <a href={`mailto:${siteConfig.email}`} className="flex items-center gap-3 hover:text-primary transition-colors">
                  <Mail className="w-5 h-5 text-primary" />
                  {siteConfig.email}
                </a>
              </li>
              <li className="flex items-start gap-3">
                <MapPin className="w-5 h-5 text-primary shrink-0 mt-0.5" />
                <span>Servicing Greater Perth<br />Western Australia</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="border-t border-background/10 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-sm text-background/60">
            © {currentYear} {siteConfig.name}. All rights reserved.
          </p>
          <div className="flex gap-6">
            {footerLinks.legal.map((link) => (
              <a key={link.label} href={link.href} className="text-sm text-background/60 hover:text-primary transition-colors">
                {link.label}
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
