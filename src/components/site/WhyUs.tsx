import { CalendarClock, Fingerprint, GraduationCap, MessageSquareText, ShieldCheck, Wallet } from "lucide-react";
import { IMAGES, unsplash } from "@/lib/site";
import { SectionHeading } from "./SectionHeading";
import { StatsPlaceholder } from "./StatsPlaceholder";

const BENEFITS = [
  {
    icon: ShieldCheck,
    title: "Strict confidentiality",
    text: "Your drafts, data and personal details are never shared. Your work stays yours.",
  },
  {
    icon: GraduationCap,
    title: "Subject-matter guidance",
    text: "Support from people familiar with your discipline's conventions, methods and expectations.",
  },
  {
    icon: Fingerprint,
    title: "Focus on originality",
    text: "We help you express your own ideas clearly and cite sources properly — never shortcuts.",
  },
  {
    icon: MessageSquareText,
    title: "Clear communication",
    text: "Straightforward explanations and regular updates by phone or WhatsApp, in plain language.",
  },
  {
    icon: CalendarClock,
    title: "Deadline awareness",
    text: "We plan around your submission dates and university milestones from the very first conversation.",
  },
  {
    icon: Wallet,
    title: "Affordable support",
    text: "Fair, transparent pricing discussed upfront, with support scaled to what you actually need.",
  },
];

export function WhyUs() {
  return (
    <section id="why-us" aria-labelledby="why-title" className="py-20 sm:py-28">
      <div className="container-page">
        <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
          <div className="reveal relative order-last lg:order-first">
            <img
              src={unsplash(IMAGES.books, 900, 700)}
              alt="Open books and a notebook with a pen resting on a desk"
              loading="lazy"
              decoding="async"
              width={900}
              height={700}
              className="aspect-[9/7] w-full rounded-3xl object-cover shadow-lift"
            />
            <div className="absolute -right-3 -bottom-5 rounded-2xl bg-primary-deep px-5 py-4 text-primary-foreground shadow-lift sm:-right-6">
              <p className="font-serif text-lg font-semibold text-primary-foreground">Guidance, not shortcuts.</p>
              <p className="text-sm text-ink-muted">Academic integrity comes first.</p>
            </div>
          </div>
          <div>
            <SectionHeading
              id="why-title"
              align="left"
              eyebrow="Why choose us"
              title="Support you can trust with your most important work"
              intro="We believe good academic support should build your confidence and skills, not replace them."
            />
          </div>
        </div>

        <ul className="mt-16 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {BENEFITS.map(({ icon: Icon, title, text }, i) => (
            <li
              key={title}
              className="reveal flex gap-4 rounded-2xl border border-border bg-card p-6 shadow-soft"
              style={{ ["--reveal-delay" as string]: `${(i % 3) * 80}ms` }}
            >
              <span className="grid size-11 shrink-0 place-items-center rounded-full bg-accent text-magenta">
                <Icon className="size-5" aria-hidden="true" />
              </span>
              <div>
                <h3 className="text-lg font-semibold text-heading">{title}</h3>
                <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">{text}</p>
              </div>
            </li>
          ))}
        </ul>

        <StatsPlaceholder />
      </div>
    </section>
  );
}
