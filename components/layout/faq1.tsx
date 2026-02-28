import { cn } from "@/lib/utils";

import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

interface FaqItem {
  id: string;
  question: string;
  answer: string;
  className?: string;
}

interface Faq1Props {
  heading?: string;
  items?: FaqItem[];
  className?: string;
}

const Faq1 = ({
  heading = "Frequently asked questions",
  items = [
    {
      id: "faq-1",
      question: "Do you have all types of medicines?",
      answer:
        "We try to keep a large list of collections with us, please search the medicine you are looking for.",
    },
    {
      id: "faq-2",
      question: "What is the name of this store",
      answer:
        "Medi-Store, brought to u by Alpha-Medical centre.",
    },
    {
      id: "faq-3",
      question: "How do I track my order",
      answer:
        "Please visit our website's cart menu and contact our customer support to check your order progress.",
    },
    {
      id: "faq-4",
      question: "Is this store reliable",
      answer:
        "Yes, We have been in business for many years now and we can provide u with better deal than any other stores.",
    },
    {
      id: "faq-5",
      question: "How should I make an order",
      answer:
        "Please visit our website's cart menu and contact our customer support to check your order progress.",
    },
    {
      id: "faq-6",
      question: "How long should I wait for shipping?",
      answer:
        "We delivery within 24 hours.",
    },
    {
      id: "faq-7",
      question: "Should I include credit card",
      answer:
        "No, it is secured platform.",
    },
  ],
  className,
}: Faq1Props) => {
  return (
    <section className={cn("py-32", className)}>
      <div className="container max-w-3xl">
        <h1 className="mb-4 text-3xl font-semibold md:mb-11 md:text-4xl">
          {heading}
        </h1>
        <Accordion type="single" collapsible>
          {items.map((item, index) => (
            <AccordionItem key={index} value={`item-${index}`}>
              <AccordionTrigger className="font-semibold hover:no-underline">
                {item.question}
              </AccordionTrigger>
              <AccordionContent className="text-muted-foreground">
                {item.answer}
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </div>
    </section>
  );
};

export { Faq1 };
