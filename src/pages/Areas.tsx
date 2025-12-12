import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { ServiceAreaSection } from "@/components/ServiceAreaSection";

const Areas = () => {
  return (
    <div className="min-h-screen">
      <Header />
      <main>
        <ServiceAreaSection />
      </main>
      <Footer />
    </div>
  );
};

export default Areas;
