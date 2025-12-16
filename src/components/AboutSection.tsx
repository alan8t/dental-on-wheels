import { siteConfig } from "@/config/site";
import aboutImage from "@/assets/about-dentist.jpg";

export function AboutSection() {
  return (
    <section id="about" className="section-padding relative overflow-hidden text-secondary-foreground">
      <div className="absolute inset-0 bg-secondary z-0" />
      <div className="container-content relative z-20">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Image */}
          <div className="relative order-2 lg:order-1">
            <div className="relative">
              {/* Decorative elements */}
              <div className="absolute -top-4 -left-4 w-24 h-24 bg-primary-light rounded-full blur-xl opacity-60" />
              <div className="absolute -bottom-4 -right-4 w-32 h-32 bg-secondary-light rounded-full blur-xl opacity-60" />
              <div className="absolute top-1/2 -left-6 w-20 h-20 bg-brand-green-light rounded-full blur-xl opacity-50" />
              
              {/* Main image */}
              <img
                src={aboutImage}
                alt="Friendly dentist providing care"
                className="relative rounded-3xl shadow-card w-full h-auto object-cover"
              />

              {/* Experience badge */}
              <div className="absolute -right-4 top-1/2 -translate-y-1/2 bg-primary text-primary-foreground rounded-2xl p-4 shadow-soft hidden md:block">
                <p className="text-3xl font-bold font-display">15+</p>
                <p className="text-sm opacity-90">Years Experience</p>
              </div>
            </div>
          </div>

          {/* Content */}
          <div className="space-y-6 order-1 lg:order-2">
            <div className="inline-flex items-center gap-2 bg-white/20 px-4 py-2 rounded-full">
              <span className="text-sm font-semibold text-secondary-foreground">About Us</span>
            </div>

            <h2 className="text-3xl md:text-4xl lg:text-5xl font-display font-bold text-secondary-foreground leading-tight">
              Quality Dental Care,
              <span className="text-secondary-foreground"> Wherever You Are</span>
            </h2>

            <p className="text-lg text-secondary-foreground/90">
              At {siteConfig.name}, we believe everyone deserves access to quality dental care. 
              That's why we bring the dentist to you – whether you're at home, in your office, 
              or in a care facility.
            </p>

            <p className="text-lg text-secondary-foreground/90">
              Our fully-equipped mobile dental clinic provides the same high-quality care you'd 
              expect from a traditional dental office, in a setting that's comfortable and 
              convenient for you.
            </p>

            <div className="grid grid-cols-2 gap-6 pt-4">
              <div className="space-y-2">
                <p className="text-3xl font-bold font-display text-primary">500+</p>
                <p className="text-secondary-foreground/90">Happy Patients</p>
              </div>
              <div className="space-y-2">
                <p className="text-3xl font-bold font-display text-secondary">100%</p>
                <p className="text-secondary-foreground/90">Satisfaction Rate</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
