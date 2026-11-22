import { Quote } from "lucide-react";
import { SectionHeading } from "./SectionHeading";

/**
 * PLACEHOLDER TESTIMONIALS — replace with genuine reviews (with the student's permission).
 * Set `isPlaceholder: false` once a real review has been added.
 */
const TESTIMONIALS = [
  { quote: "Replace this text with a real review from a student you have supported.", name: "Student name", detail: "Programme · University", isPlaceholder: true },
  { quote: "Replace this text with a real review from a student you have supported.", name: "Student name", detail: "Programme · University", isPlaceholder: true },
  { quote: "Replace this text with a real review from a student you have supported.", name: "Student name", detail: "Programme · University", isPlaceholder: true },
];

export function Testimonials() {
  return (
    <section aria-labelledby="testimonials-title" className="bg-secondary/60 py-20 sm:py-28">
      <div className="container-page">
        <SectionHeading
          id="testimonials-title"
          eyebrow="Student experiences"
          title="What scholars say about working with us"
        />
        <ul className="mt-14 grid gap-5 md:grid-cols-3">
          {TESTIMONIALS.map((t, i) => (
            <li
              key={i}
              className="reveal relative flex flex-col rounded-2xl border border-dashed border-gold/60 bg-card p-7 shadow-soft"
              style={{ ["--reveal-delay" as string]: `${i * 90}ms` }}
            >
              {t.isPlaceholder && (
                <span className="absolute top-4 right-4 rounded-full bg-gold-soft px-2.5 py-1 text-[0.65rem] font-semibold tracking-wider text-gold-deep uppercase">
                  Placeholder
                </span>
              )}
              <Quote className="size-8 text-gold" aria-hidden="true" />
              <blockquote className="mt-4 flex-1 font-serif text-lg leading-relaxed text-foreground italic">
                “{t.quote}”
              </blockquote>
              <div className="mt-6 border-t border-border pt-4">
                <p className="font-semibold text-foreground">{t.name}</p>
                <p className="text-sm text-muted-foreground">{t.detail}</p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
