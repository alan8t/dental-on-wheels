// UI-only Services page for Dental on Wheels
// Reuses existing Header, Footer, and section styles from the landing page.
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { ServicesSection } from "@/components/ServicesSection";

const Services = () => {
  return (
    <div className="min-h-screen">
      <Header />
      <main>
        {/* Primary services overview, reusing existing home-page section */}
        <ServicesSection />
      </main>
      <Footer />
    </div>
  );
};

export default Services;
