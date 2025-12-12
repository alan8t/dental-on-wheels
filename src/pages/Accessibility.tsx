import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";

const Accessibility = () => {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main className="section-padding">
        <div className="container-content max-w-3xl mx-auto">
          <h1 className="text-3xl md:text-4xl lg:text-5xl mb-4">Accessibility</h1>
          <p className="text-lg text-muted-foreground">
            Placeholder accessibility statement. This page will be updated later.
          </p>
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default Accessibility;
