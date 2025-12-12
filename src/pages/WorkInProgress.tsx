import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";

const WorkInProgress = () => {
  return (
    <div className="min-h-screen">
      <Header />
      <main className="section-padding">
        <div className="container-content flex items-center justify-center">
          <div className="bg-card rounded-3xl shadow-card px-8 py-12 text-center max-w-xl w-full">
            <h1 className="text-3xl md:text-4xl mb-4">Work in progress</h1>
            <p className="text-lg text-muted-foreground mb-2">
              This feature will be implemented soon.
            </p>
            <p className="text-sm text-muted-foreground">
              All functionality here is placeholder only. The final experience will be added in a future update.
            </p>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default WorkInProgress;
