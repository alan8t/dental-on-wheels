import { siteConfig } from "@/config/site";
import { Button } from "@/components/ui/button";
import { Phone, Mail, ArrowRight } from "lucide-react";

export function ContactSection() {
  return (
    <section id="contact" className="section-padding text-primary-foreground relative overflow-hidden">
      <div className="absolute inset-0 bg-primary z-0" />
      {/* Background decoration */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-white/10 rounded-full blur-3xl z-0" />
      <div className="absolute bottom-0 left-0 w-80 h-80 bg-white/10 rounded-full blur-3xl z-0" />
      
      <div className="container-content relative z-20">
        <div className="text-center max-w-3xl mx-auto">
          <div className="inline-flex items-center gap-2 bg-white/20 backdrop-blur-sm px-4 py-2 rounded-full mb-6">
            <span className="text-sm font-semibold text-primary-foreground">Get In Touch</span>
          </div>

          <h2 className="text-3xl md:text-4xl lg:text-5xl font-display font-bold text-primary-foreground mb-6">
            Ready to Book Your
            <span className="block">Mobile Dental Visit?</span>
          </h2>

          <p className="text-lg text-primary-foreground/90 mb-8 max-w-2xl mx-auto">
            Whether you need a routine check-up or have questions about our services, 
            we're here to help. Get in touch today and discover the convenience of 
            dental care that comes to you.
          </p>

          {/* Contact options */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center mb-12">
            <Button 
              variant="secondary" 
              size="lg"
              className="bg-white text-primary hover:bg-white/90"
              asChild
            >
              <a href={`tel:${siteConfig.phone}`}>
                <Phone className="w-5 h-5" />
                Call {siteConfig.phone}
              </a>
            </Button>
            <Button 
              variant="outline" 
              size="lg"
              className="border-white/30 text-primary-foreground hover:bg-white/20 hover:text-primary-foreground"
              asChild
            >
              <a href={`mailto:${siteConfig.email}`}>
                <Mail className="w-5 h-5" />
                Email Us
              </a>
            </Button>
          </div>

          {/* Book appointment CTA */}
          <div className="bg-white/20 backdrop-blur-sm rounded-3xl p-8 lg:p-12">
            <h3 className="text-2xl font-display font-bold text-primary-foreground mb-4">
              Request an Appointment
            </h3>
            <p className="text-primary-foreground/90 mb-6">
              Fill out our online form and we'll get back to you within 24 hours.
            </p>
            <Button 
              size="lg"
              className="bg-white text-primary hover:bg-white/90 hover:-translate-y-1 transition-all duration-300"
              asChild
            >
              <a href="/work-in-progress">
                Book Online
                <ArrowRight className="w-5 h-5" />
              </a>
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
