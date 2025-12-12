import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { Accordion, AccordionItem, AccordionTrigger, AccordionContent } from "@/components/ui/accordion";

const FAQ = () => {
  return (
    <div className="min-h-screen">
      <Header />
      <main className="section-padding">
        <div className="container-content max-w-3xl mx-auto">
          <div className="text-center mb-8">
            <h1 className="text-3xl md:text-4xl lg:text-5xl mb-4">Frequently Asked Questions</h1>
            <p className="text-muted-foreground text-lg">
              Placeholder copy for FAQs. This content will be updated later.
            </p>
          </div>
          <Accordion type="single" collapsible className="w-full bg-card rounded-3xl shadow-card p-4 md:p-6">
            <AccordionItem value="item-1">
              <AccordionTrigger>Frequently Asked Question 1</AccordionTrigger>
              <AccordionContent>
                Frequently Asked Question 1 — Answer to question one.
              </AccordionContent>
            </AccordionItem>
            <AccordionItem value="item-2">
              <AccordionTrigger>Frequently Asked Question 2</AccordionTrigger>
              <AccordionContent>
                Frequently Asked Question 2 — Answer to question two.
              </AccordionContent>
            </AccordionItem>
            <AccordionItem value="item-3">
              <AccordionTrigger>Frequently Asked Question 3</AccordionTrigger>
              <AccordionContent>
                Frequently Asked Question 3 — Answer to question three.
              </AccordionContent>
            </AccordionItem>
          </Accordion>
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default FAQ;
