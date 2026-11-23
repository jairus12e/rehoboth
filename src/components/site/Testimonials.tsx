import { Quote } from "lucide-react";
import { SectionHeading } from "./SectionHeading";

/**
 * PLACEHOLDER TESTIMONIALS — replace with genuine reviews (with the student's permission).
 * Set `isPlaceholder: false` once a real review has been added.
 */
const TESTIMONIALS = [
  { quote: "The two-day SEM workshop using AMOS was very insightful and well-structured. Dr. Ganasoundari Ma’am demonstrated deep expertise and explained the concepts clearly. We learned about CFA, model testing, model fitness, and path analysis, along with advanced topics like mediation and moderation. Overall, it was a valuable learning experience that laid a strong foundation for exploring AMOS further and applying it in future research..", name: "Padma Kiran", detail: "", isPlaceholder: true },
  { quote: "Found the workshop on meta-analysis extremely useful and informative. Thank you, Gana Ma'am, for such a lively and interactive class. The concepts were well explained and all our doubts were cleared. I would highly recommend this workshop for anyone who is interested in systematic analysis and meta-analysis.", name: "Sangeeta Sen", detail: "", isPlaceholder: true },
  { quote: "Ganasoundari madam delivered a crisp and clear lecture in just 3 hours for us to understand how to use mendeley in a very effective way. Wonderful lecture", name: "Kala Abraham", detail: "", isPlaceholder: true },
];

export function Testimonials() {
  return (
    <section aria-labelledby="testimonials-title" className="bg-secondary py-20 sm:py-28">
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
              className="reveal relative flex flex-col rounded-2xl border border-dashed border-primary/40 bg-card p-7 shadow-soft"
              style={{ ["--reveal-delay" as string]: `${i * 90}ms` }}
            >
              {t.isPlaceholder && (
                <span className="absolute top-4 right-4 rounded-full bg-magenta-soft px-2.5 py-1 text-[0.65rem] font-semibold tracking-wider text-magenta uppercase">
                  Placeholder
                </span>
              )}
              <Quote className="size-8 text-magenta/80" aria-hidden="true" />
              <blockquote className="mt-4 flex-1 font-serif text-lg leading-relaxed text-foreground italic">
                “{t.quote}”
              </blockquote>
              <div className="mt-6 border-t border-border pt-4">
                <p className="font-semibold text-heading">{t.name}</p>
                <p className="text-sm text-muted-foreground">{t.detail}</p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
