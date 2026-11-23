import {
  BookOpenText,
  ClipboardList,
  FileCheck2,
  FileSearch,
  Library,
  PenLine,
  Presentation,
  Sigma,
} from "lucide-react";
import { SectionHeading } from "./SectionHeading";

const SERVICES = [
  {
    icon: BookOpenText,
    title: "Thesis & Dissertation Guidance",
    text: "Chapter-by-chapter mentoring on structure, argument and flow, so your thesis holds together from introduction to conclusion.",
  },
  {
    icon: ClipboardList,
    title: "Research Proposal & Synopsis Support",
    text: "Help framing clear research questions, objectives and scope for a proposal your committee can confidently approve.",
  },
  {
    icon: Library,
    title: "Literature Review Support",
    text: "Guidance on finding, organising and critically synthesising sources to position your work within the field.",
  },
  {
    icon: Sigma,
    title: "Methodology & Data Analysis Help",
    text: "Support choosing appropriate methods and understanding your analysis in SPSS, R, Excel or qualitative approaches.",
  },
  {
    icon: PenLine,
    title: "Editing & Proofreading",
    text: "Careful language editing for clarity, grammar and academic tone — while keeping your ideas and voice intact.",
  },
  {
    icon: FileCheck2,
    title: "Formatting & Referencing",
    text: "University-ready formatting and consistent citations in APA, MLA, Harvard, IEEE and other required styles.",
  },
  {
    icon: FileSearch,
    title: "Plagiarism Check & Similarity Support",
    text: "Similarity reports with guidance on proper paraphrasing, quoting and citation to strengthen originality.",
  },
  {
    icon: Presentation,
    title: "Viva & Presentation Preparation",
    text: "Practice sessions, likely questions and slide reviews so you walk into your viva calm and well-prepared.",
  },
];

export function Services() {
  return (
    <section id="services" aria-labelledby="services-title" className="py-20 sm:py-28">
      <div className="container-page">
        <SectionHeading
          id="services-title"
          eyebrow="What we offer"
          title="Academic support at every stage of your research"
          intro="Whether you're shaping a first proposal or preparing for your viva, we work alongside you to strengthen your own work."
        />
        <ul className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {SERVICES.map(({ icon: Icon, title, text }, i) => (
            <li
              key={title}
              className="reveal group relative flex flex-col rounded-2xl border border-border bg-card p-6 shadow-soft transition-all duration-300 hover:-translate-y-1 hover:border-primary/50 hover:shadow-lift"
              style={{ ["--reveal-delay" as string]: `${(i % 4) * 70}ms` }}
            >
              <span className="grid size-12 place-items-center rounded-xl bg-accent text-primary-deep transition-colors duration-300 group-hover:bg-primary group-hover:text-primary-foreground">
                <Icon className="size-6" aria-hidden="true" />
              </span>
              <h3 className="mt-5 text-lg leading-snug font-semibold text-heading">{title}</h3>
              <p className="mt-2.5 text-sm leading-relaxed text-muted-foreground">{text}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
