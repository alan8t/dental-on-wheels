import { Clock, MapPin, Heart, Shield, Star, Truck } from "lucide-react";

const reasons = [
  {
    icon: Truck,
    title: "We Come to You",
    description: "No more travelling to appointments. We bring the dental clinic right to your door.",
    color: "primary" as const,
  },
  {
    icon: Clock,
    title: "Flexible Scheduling",
    description: "Appointments that work around your schedule, including evenings and weekends.",
    color: "secondary" as const,
  },
  {
    icon: Heart,
    title: "Comfortable Care",
    description: "Receive treatment in the comfort and familiarity of your own environment.",
    color: "accent" as const,
  },
  {
    icon: Shield,
    title: "Fully Qualified",
    description: "All our dentists are fully registered with AHPRA and maintain the highest standards.",
    color: "primary" as const,
  },
  {
    icon: Star,
    title: "Quality Equipment",
    description: "Modern, portable dental equipment that delivers the same quality as clinic-based care.",
    color: "secondary" as const,
  },
  {
    icon: MapPin,
    title: "Wide Coverage",
    description: "Serving homes, offices, aged care facilities, and schools across Perth.",
    color: "accent" as const,
  },
];

const colorClasses = {
  primary: "from-primary-light to-primary/20 text-primary",
  secondary: "from-secondary-light to-secondary/20 text-secondary",
  accent: "from-accent/20 to-accent/10 text-accent",
};

export function WhyChooseUsSection() {
  return (
    <section className="section-padding text-primary-foreground relative overflow-hidden">
      <div className="absolute inset-0 bg-primary z-0" />
      {/* Background decoration */}
      <div className="absolute bottom-0 left-0 w-80 h-80 bg-secondary-light rounded-full blur-3xl opacity-30 translate-y-1/2 -translate-x-1/2 z-0" />
      <div className="absolute top-1/3 right-0 w-64 h-64 bg-brand-yellow-light rounded-full blur-3xl opacity-25 translate-x-1/2 z-0" />
      
      <div className="container-content relative z-20">
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 bg-white/20 px-4 py-2 rounded-full mb-6">
            <span className="text-sm font-semibold text-primary-foreground">Why Choose Us</span>
          </div>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-display font-bold text-primary-foreground mb-6">
            The Smarter Way to
            <span className="text-primary-foreground"> Visit the Dentist</span>
          </h2>
          <p className="text-lg text-primary-foreground/90">
            We're changing the way people think about dental care – making it accessible, 
            convenient, and stress-free.
          </p>
        </div>

        {/* Reasons Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {reasons.map((reason, index) => (
            <div
              key={reason.title}
              className="flex gap-4"
            >
              <div className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${colorClasses[reason.color]} flex items-center justify-center shrink-0`}>
                <reason.icon className="w-7 h-7" />
              </div>
              <div>
                <h3 className="text-xl font-display font-bold text-primary-foreground mb-2">
                  {reason.title}
                </h3>
                <p className="text-primary-foreground/90">
                  {reason.description}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* Testimonial */}
        <div className="mt-16 bg-gradient-to-br from-primary-light to-secondary-light rounded-3xl p-8 lg:p-12 text-center">
          <div className="max-w-3xl mx-auto">
            <div className="flex justify-center gap-1 mb-4">
              {[1, 2, 3, 4, 5].map((star) => (
                <Star key={star} className="w-6 h-6 fill-primary text-primary" />
              ))}
            </div>
            <blockquote className="text-xl md:text-2xl font-display text-foreground mb-6">
              "Having the dentist come to our aged care facility has been a game-changer. 
              Our residents receive excellent care without the stress of travel."
            </blockquote>
            <div>
              <p className="font-bold text-foreground">Sarah M.</p>
              <p className="text-muted-foreground">Facility Manager, Perth</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
