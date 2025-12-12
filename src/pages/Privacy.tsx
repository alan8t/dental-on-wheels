import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";

const Privacy = () => {
  return (
    <div className="min-h-screen">
      <Header />
      <main className="section-padding">
        <div className="container-content max-w-3xl mx-auto">
          <h1 className="text-3xl md:text-4xl lg:text-5xl mb-4">Privacy Policy</h1>
          <p className="text-lg text-muted-foreground">
            Placeholder privacy policy content. This page will be updated with full legal copy later.
          </p>
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default Privacy;
