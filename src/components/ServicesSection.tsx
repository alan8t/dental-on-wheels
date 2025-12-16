import { Stethoscope, Smile, Shield, Baby, Users, Heart } from "lucide-react";
import equipmentImage from "@/assets/poster4.png";

const services = [
  {
    icon: Stethoscope,
    title: "Check-ups & Cleans",
    description: "Regular dental examinations and professional cleaning to maintain your oral health.",
  },
  {
    icon: Shield,
    title: "Preventive Care",
    description: "Fluoride treatments, sealants, and education to prevent dental issues before they start.",
  },
  {
    icon: Smile,
    title: "Restorative Dentistry",
    description: "Fillings, crowns, and repairs to restore your teeth to their natural function.",
  },
  {
    icon: Baby,
    title: "Children's Dentistry",
    description: "Gentle, friendly dental care designed specifically for our youngest patients.",
  },
  {
    icon: Users,
    title: "Aged Care Services",
    description: "Specialised dental care for residents in aged care facilities and nursing homes.",
  },
  {
    icon: Heart,
    title: "Special Needs Care",
    description: "Compassionate dental services for patients with disabilities or special requirements.",
  },
];

export function ServicesSection() {
  return (
    <section id="services" className="section-padding relative overflow-hidden text-primary-foreground">
      <div className="absolute inset-0 bg-primary z-0" />
      {/* Background decoration */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-primary-light rounded-full blur-3xl opacity-30 -translate-y-1/2 translate-x-1/2 z-0" />
      <div className="absolute bottom-1/4 left-0 w-72 h-72 bg-brand-green-light rounded-full blur-3xl opacity-25 -translate-x-1/2 z-0" />
      
      <div className="container-content relative z-20">
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 bg-white/20 px-4 py-2 rounded-full mb-6">
            <span className="text-sm font-semibold text-primary-foreground">Our Services</span>
          </div>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-display font-bold text-primary-foreground mb-6">
            Comprehensive Dental Care,
            <span className="text-primary-foreground"> Delivered to You</span>
          </h2>
          <p className="text-lg text-primary-foreground/90">
            From routine check-ups to specialised care, we bring a full range of dental services 
            right to your doorstep.
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {services.map((service, index) => (
            <div
              key={service.title}
              className="group bg-card rounded-2xl p-6 shadow-card hover:shadow-lg transition-all duration-300 hover:-translate-y-1 border border-border/50"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-primary-light to-secondary-light flex items-center justify-center mb-4 group-hover:scale-110 group-hover:rotate-3 transition-all duration-300">
                <service.icon className="w-7 h-7 text-primary" />
              </div>
              <h3 className="text-xl font-display font-bold text-foreground mb-2">
                {service.title}
              </h3>
              <p className="text-muted-foreground">
                {service.description}
              </p>
            </div>
          ))}
        </div>

        {/* Equipment showcase */}
        <div className="mt-16 grid lg:grid-cols-2 gap-8 items-center bg-card rounded-3xl p-8 lg:p-12 border-2 border-brand-yellow/30">
          <div className="space-y-4">
            <h3 className="text-2xl md:text-3xl font-display font-bold text-foreground">
              Fun, Free Oral Health Education for Children
            </h3>
            <p className="text-muted-foreground">
              We bring engaging, child-friendly dental education directly to your school, daycare, or community event —
              completely free. Our mobile setup makes learning about oral health fun, interactive, and accessible for every child.
            </p>
            <ul className="space-y-2">
              {[
                "Interactive toothbrushing demonstrations",
                "Fun games about healthy food and snacks",
                "Easy tips children can use every day",
                "Take-home resources for families",
              ].map((item) => (
                <li key={item} className="flex items-center gap-2 text-foreground">
                  <div className="w-2 h-2 rounded-full bg-primary" />
                  {item}
                </li>
              ))}
            </ul>
          </div>
          <div className="relative">
            <img
              src={equipmentImage}
              alt="Modern dental equipment"
              className="rounded-2xl shadow-card w-full h-auto object-cover"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
