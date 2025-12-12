import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { AboutSection } from "@/components/AboutSection";
import { ContactSection } from "@/components/ContactSection";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";

const placeholderTeam = [
  {
    name: "Team Member Name",
    role: "Placeholder role",
    description: "Team Member Name — Placeholder description to be updated later.",
  },
  {
    name: "Team Member Name",
    role: "Placeholder role",
    description: "Team Member Name — Placeholder description to be updated later.",
  },
  {
    name: "Team Member Name",
    role: "Placeholder role",
    description: "Team Member Name — Placeholder description to be updated later.",
  },
];

const About = () => {
  return (
    <div className="min-h-screen">
      <Header />
      <main>
        {/* About Section */}
        <AboutSection />
        
        {/* Our Team Section */}
        <section className="section-padding">
          <div className="container-content">
            <div className="text-center mb-10">
              <div className="inline-flex items-center gap-2 bg-primary-light px-4 py-2 rounded-full mb-6">
                <span className="text-sm font-semibold text-primary">Our Team</span>
              </div>
              <h2 className="text-3xl md:text-4xl lg:text-5xl font-display font-bold text-foreground mb-4">Meet Our Team</h2>
              <p className="text-lg text-muted-foreground">
                Placeholder content for the Dental on Wheels team page. This content will be updated later.
              </p>
            </div>
            <div className="grid gap-6 md:grid-cols-3">
              {placeholderTeam.map((member, index) => (
                <Card key={index} className="rounded-3xl shadow-card">
                  <CardHeader>
                    <div className="w-16 h-16 rounded-full bg-muted mb-4 mx-auto" />
                    <CardTitle className="text-center text-xl">{member.name}</CardTitle>
                    <CardDescription className="text-center">{member.role}</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <p className="text-sm text-muted-foreground text-center">{member.description}</p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>
        
        {/* Contact Section */}
        <ContactSection />
      </main>
      <Footer />
    </div>
  );
};

export default About;
