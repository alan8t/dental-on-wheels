import { siteConfig } from "@/config/site";
import { MapPin, CheckCircle } from "lucide-react";

export function ServiceAreaSection() {
  return (
    <section id="areas" className="section-padding relative overflow-hidden text-secondary-foreground">
      <div className="absolute inset-0 bg-secondary z-0" />
      {/* Background decoration */}
      <div className="absolute top-1/2 left-1/2 w-[600px] h-[600px] bg-gradient-to-br from-primary-light to-secondary-light rounded-full blur-3xl opacity-20 -translate-x-1/2 -translate-y-1/2 z-0" />
      
      <div className="container-content relative z-20">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Content */}
          <div className="space-y-6">
            <div className="inline-flex items-center gap-2 bg-white/20 px-4 py-2 rounded-full">
              <MapPin className="w-4 h-4 text-primary" />
              <span className="text-sm font-semibold text-secondary-foreground">Service Areas</span>
            </div>

            <h2 className="text-3xl md:text-4xl lg:text-5xl font-display font-bold text-secondary-foreground leading-tight">
              Bringing Smiles Across
              <span className="text-primary"> Greater Perth</span>
            </h2>

            <p className="text-lg text-secondary-foreground/90">
              We currently service a wide area throughout the Perth metropolitan region and 
              surrounding suburbs. If your area isn't listed, get in touch – we may still be 
              able to help!
            </p>

            {/* Service areas list */}
            <div className="grid grid-cols-2 gap-4 pt-4">
              {siteConfig.serviceAreas.map((area) => (
                <div key={area} className="flex items-center gap-2">
                  <CheckCircle className="w-5 h-5 text-primary shrink-0" />
                  <span className="font-medium text-secondary-foreground">{area}</span>
                </div>
              ))}
            </div>

            <p className="text-secondary-foreground/90 pt-4">
              <strong className="text-secondary-foreground">Don't see your area?</strong> Contact us to 
              check if we can service your location.
            </p>
          </div>

          {/* Map placeholder */}
          <div className="relative">
            <div className="aspect-square bg-card rounded-3xl flex items-center justify-center overflow-hidden border-2 border-brand-green/30">
              {/* Decorative map-like background */}
              <div className="absolute inset-0 opacity-20">
                <div className="absolute top-1/4 left-1/4 w-4 h-4 rounded-full bg-primary animate-pulse" />
                <div className="absolute top-1/3 right-1/3 w-3 h-3 rounded-full bg-secondary animate-pulse" style={{ animationDelay: '0.5s' }} />
                <div className="absolute bottom-1/3 left-1/3 w-5 h-5 rounded-full bg-primary animate-pulse" style={{ animationDelay: '1s' }} />
                <div className="absolute top-1/2 right-1/4 w-4 h-4 rounded-full bg-secondary animate-pulse" style={{ animationDelay: '1.5s' }} />
                <div className="absolute bottom-1/4 right-1/3 w-3 h-3 rounded-full bg-primary animate-pulse" style={{ animationDelay: '2s' }} />
              </div>
              
              <div className="relative text-center p-8">
                <div className="w-20 h-20 rounded-full bg-primary mx-auto mb-4 flex items-center justify-center">
                  <MapPin className="w-10 h-10 text-primary-foreground" />
                </div>
                <h3 className="text-xl font-display font-bold text-foreground mb-2">
                  Perth Metro Area
                </h3>
                <p className="text-muted-foreground">
                  Servicing homes, offices, aged care facilities, and schools
                </p>
              </div>
            </div>

            {/* Floating badge */}
            <div className="absolute -bottom-4 -right-4 bg-secondary text-secondary-foreground rounded-2xl p-4 shadow-soft hidden md:block">
              <p className="text-2xl font-bold font-display">50km</p>
              <p className="text-sm opacity-90">Service Radius</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
