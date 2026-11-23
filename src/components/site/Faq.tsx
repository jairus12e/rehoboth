import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { SectionHeading } from "./SectionHeading";

const FAQS = [
  {
    q: "What subjects do you support?",
    a: "We support Master's and PhD scholars across engineering, management, the sciences, and the arts and humanities. Share your topic with us and we'll tell you honestly whether we're the right fit.",
  },
  {
    q: "Is my information confidential?",
    a: "Yes. Your drafts, data and personal details are kept strictly private and are never shared or reused. We only discuss your work with you.",
  },
  {
    q: "How do I get started?",
    a: "Simply call us or send a WhatsApp message with a short note about your course, topic and where you are in your research. We'll set up a free consultation to understand your needs.",
  },
  {
    q: "How are deadlines handled?",
    a: "We agree on a realistic timeline at the start, based on your university milestones and submission date, and keep you updated at every stage so there are no last-minute surprises.",
  },
  {
    q: "Do you check for plagiarism?",
    a: "Yes. We can run similarity checks and guide you on proper paraphrasing, quotation and citation so your submission reflects your own original thinking.",
  },
  {
    q: "Which citation styles do you support?",
    a: "APA, MLA, Harvard, IEEE, Chicago and Vancouver, as well as specific university formatting guidelines you share with us.",
  },
  {
    q: "Will you write my thesis for me?",
    a: "No. Our role is guidance, review, editing and support. You remain the author of your work — we help you develop, refine and present it to the best of your ability, in line with academic integrity.",
  },
  {
    q: "Can you help me prepare for my viva?",
    a: "Absolutely. We offer mock viva sessions, help you anticipate likely questions, and review your presentation slides so you feel confident on the day.",
  },
];

export function Faq() {
  return (
    <section id="faq" aria-labelledby="faq-title" className="py-20 sm:py-28">
      <div className="container-page max-w-3xl">
        <SectionHeading
          id="faq-title"
          eyebrow="FAQ"
          title="Questions students often ask"
          intro="Can't find what you're looking for? Reach out — we're happy to help."
        />
        <Accordion type="single" collapsible className="reveal mt-12 space-y-3">
          {FAQS.map((f, i) => (
            <AccordionItem
              key={f.q}
              value={`item-${i}`}
              className="rounded-2xl border border-border bg-card px-5 shadow-soft data-[state=open]:border-primary/50 data-[state=open]:bg-accent/50 sm:px-6"
            >
              <AccordionTrigger className="py-5 font-serif text-base font-semibold text-heading hover:text-magenta hover:no-underline sm:text-lg">
                {f.q}
              </AccordionTrigger>
              <AccordionContent className="pb-5 text-sm leading-relaxed text-muted-foreground sm:text-base">
                {f.a}
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </div>
    </section>
  );
}
