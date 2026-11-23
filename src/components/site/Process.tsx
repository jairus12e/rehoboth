import { FileCheck, MessagesSquare, NotebookPen, SearchCheck } from "lucide-react";
import { IMAGES, unsplash } from "@/lib/site";
import { SectionHeading } from "./SectionHeading";

const STEPS = [
  {
    icon: MessagesSquare,
    title: "Free Consultation",
    text: "Tell us where you are in your research and what you need. A short call or WhatsApp chat is all it takes.",
  },
  {
    icon: SearchCheck,
    title: "Understand Your Requirements",
    text: "We review your university guidelines, topic, timeline and drafts to agree on a clear plan of support.",
  },
  {
    icon: NotebookPen,
    title: "Guided Support & Review",
    text: "Regular feedback, explanations and revisions — you stay in control of your work while we help you strengthen it.",
  },
  {
    icon: FileCheck,
    title: "Final Polish & Submission-Ready",
    text: "Editing, formatting, referencing and similarity checks so your document meets your university's standards.",
  },
];

export function Process() {
  return (
    <section id="process" aria-labelledby="process-title" className="bg-secondary py-20 sm:py-28">
      <div className="container-page grid gap-14 lg:grid-cols-[0.85fr_1.15fr] lg:gap-20">
        <div>
          <SectionHeading
            id="process-title"
            align="left"
            eyebrow="How it works"
            title="A calm, clear path from first draft to submission"
            intro="No confusion, no pressure. Just a simple, transparent process built around your schedule."
          />
          <div className="reveal mt-10 hidden overflow-hidden rounded-3xl shadow-lift lg:block">
            <img
              src={unsplash(IMAGES.desk, 800, 600)}
              alt="Student writing notes at a wooden desk beside a cup of coffee"
              loading="lazy"
              decoding="async"
              width={800}
              height={600}
              className="aspect-[4/3] w-full object-cover"
            />
          </div>
        </div>

        <ol className="relative">
          <span
            aria-hidden="true"
            className="absolute top-6 bottom-6 left-6 w-px bg-gradient-to-b from-primary via-primary/40 to-transparent"
          />
          {STEPS.map(({ icon: Icon, title, text }, i) => (
            <li
              key={title}
              className="reveal relative flex gap-6 pb-10 last:pb-0"
              style={{ ["--reveal-delay" as string]: `${i * 90}ms` }}
            >
              <span className="relative z-10 grid size-12 shrink-0 place-items-center rounded-full border-4 border-accent bg-primary text-primary-foreground shadow-soft">
                <Icon className="size-5" aria-hidden="true" />
              </span>
              <div className="rounded-2xl border border-border bg-card p-6 shadow-soft">
                <p className="text-xs font-semibold tracking-[0.18em] text-magenta uppercase">
                  Step {i + 1}
                </p>
                <h3 className="mt-1.5 text-xl font-semibold text-heading">{title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground sm:text-base">{text}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
