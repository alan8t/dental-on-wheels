import { siteConfig } from "@/config/site";
import { Button } from "@/components/ui/button";
import { ArrowRight, Sparkles } from "lucide-react";
import heroImage from "@/assets/hero-dental-van.jpg";

export function HeroSection() {
  return (
    <section className="relative min-h-screen flex items-center pt-20 overflow-hidden text-secondary-foreground">
      <div className="absolute inset-0 bg-secondary z-0" />
      {/* Background decorative elements */}
      <div className="absolute inset-0 z-0">
        <div className="absolute top-20 right-0 w-[600px] h-[600px] bg-primary-light rounded-full blur-3xl opacity-40 animate-blob" />
        <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-secondary-light rounded-full blur-3xl opacity-40 animate-blob" style={{ animationDelay: '2s' }} />
        <div className="absolute top-1/2 left-1/4 w-[300px] h-[300px] bg-brand-yellow-light rounded-full blur-3xl opacity-30 animate-blob" style={{ animationDelay: '4s' }} />
      </div>

      <div className="container-content section-padding relative z-20">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Content */}
          <div className="space-y-8 text-center lg:text-left">
            {/* Badge */}
            <div className="inline-flex items-center gap-2 bg-primary-light px-4 py-2 rounded-full animate-fade-in">
              <Sparkles className="w-4 h-4 text-brand-green" />
              <span className="text-sm font-semibold text-secondary-foreground">Mobile Dental Care</span>
            </div>

            {/* Headline */}
            <h1 
              className="text-4xl md:text-5xl lg:text-6xl font-display font-bold text-secondary-foreground leading-tight opacity-0 animate-fade-in-up"
              style={{ animationDelay: '0.1s' }}
            >
              {siteConfig.tagline.split(',')[0]},
              <span className="text-brand-green block">{siteConfig.tagline.split(',')[1] || "delivered to your door"}</span>
            </h1>

            {/* Sub-headline */}
            <p 
              className="text-lg md:text-xl text-secondary-foreground/90 max-w-xl mx-auto lg:mx-0 opacity-0 animate-fade-in-up"
              style={{ animationDelay: '0.2s' }}
            >
              {siteConfig.description}
            </p>

            {/* CTA Buttons */}
            <div 
              className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start opacity-0 animate-fade-in-up"
              style={{ animationDelay: '0.3s' }}
            >
              <Button variant="hero" size="lg" asChild>
                <a href="/work-in-progress">
                  Book Your Visit
                  <ArrowRight className="w-5 h-5" />
                </a>
              </Button>
              <Button variant="hero-outline" size="lg" asChild>
                <a href="/#about">
                  Learn More
                </a>
              </Button>
            </div>

            {/* Trust indicators */}
            <div 
              className="flex items-center gap-6 justify-center lg:justify-start pt-4 opacity-0 animate-fade-in-up"
              style={{ animationDelay: '0.4s' }}
            >
              <div className="flex items-center gap-2">
                <div className="flex -space-x-2">
                  {[1, 2, 3, 4].map((i) => (
                    <div key={i} className="w-8 h-8 rounded-full bg-muted border-2 border-card flex items-center justify-center text-xs">
                      😊
                    </div>
                  ))}
                </div>
                <span className="text-sm text-secondary-foreground/90">
                  <strong className="text-secondary-foreground">500+</strong> Happy Patients
                </span>
              </div>
            </div>
          </div>

          {/* Hero Image */}
          <div 
            className="relative opacity-0 animate-fade-in-up"
            style={{ animationDelay: '0.2s' }}
          >
            <div className="relative">
              {/* Decorative blob behind image */}
              <div className="absolute inset-0 bg-gradient-to-br from-primary-light to-secondary-light rounded-3xl transform rotate-3 scale-105" />
              
              {/* Main image */}
              <img
                src={heroImage}
                alt={`${siteConfig.name} mobile dental van`}
                className="relative rounded-3xl shadow-card w-full h-auto object-cover"
              />

              {/* Floating card */}
              <div className="absolute -bottom-6 -left-6 bg-card rounded-2xl p-4 shadow-card animate-float hidden md:block">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 rounded-full bg-secondary flex items-center justify-center">
                    <span className="text-2xl">🏠</span>
                  </div>
                  <div>
                    <p className="font-bold text-foreground">We Come to You</p>
                    <p className="text-sm text-muted-foreground">Home, office, or facility</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
