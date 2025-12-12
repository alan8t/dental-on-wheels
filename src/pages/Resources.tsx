import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { Button } from "@/components/ui/button";

const placeholderResources = [
  {
    title: "Resource Title 1 — PDF Download (Coming Soon)",
    description: "A printable guide to help families understand the basics of children’s oral health.",
  },
  {
    title: "Resource Title 2 — Video (Coming Soon)",
    description: "A short, child-friendly video that explains brushing, flossing, and healthy habits.",
  },
  {
    title: "Resource Title 3 — Printable Guide (Coming Soon)",
    description: "Classroom-ready activities and worksheets for teachers and educators.",
  },
];

const Resources = () => {
  return (
    <div className="min-h-screen">
      <Header />
      <main>
        <section className="section-padding relative overflow-hidden">
          <div className="container-content relative">
            <div className="text-center max-w-2xl mx-auto mb-12">
              <div className="inline-flex items-center gap-2 bg-primary-light px-4 py-2 rounded-full mb-6">
                <span className="text-sm font-semibold text-primary">Free Resources</span>
              </div>
              <h1 className="text-3xl md:text-4xl lg:text-5xl font-display font-bold text-foreground mb-4">
                Free Resources
              </h1>
              <p className="text-lg text-muted-foreground">
                A growing collection of downloadable tools, guides, and videos to help families learn about oral health.
                All resources will be added here soon.
              </p>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
              {placeholderResources.map((resource) => (
                <div
                  key={resource.title}
                  className="bg-card rounded-2xl p-6 shadow-card border border-border/50 flex flex-col justify-between"
                >
                  <div className="space-y-3">
                    <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-primary-light to-secondary-light flex items-center justify-center">
                      <span className="text-primary text-xl">📄</span>
                    </div>
                    <h2 className="text-xl font-display font-bold text-foreground">
                      {resource.title}
                    </h2>
                    <p className="text-muted-foreground text-sm">
                      {resource.description}
                    </p>
                  </div>
                  <div className="mt-6">
                    <Button variant="outline" size="sm" disabled className="w-full cursor-not-allowed opacity-70">
                      Coming Soon
                    </Button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
};

export default Resources;
