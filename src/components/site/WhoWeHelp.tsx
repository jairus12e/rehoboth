import { Atom, Briefcase, Cpu, Feather, FlaskConical, GraduationCap, Microscope } from "lucide-react";
import { IMAGES, unsplash } from "@/lib/site";
import { SectionHeading } from "./SectionHeading";

const LEVELS = [
  { icon: GraduationCap, title: "Master's students", text: "MBA, M.Tech, M.Sc, MA, M.Com and other postgraduate programmes." },
  { icon: Microscope, title: "PhD scholars", text: "From coursework and synopsis through to thesis submission and viva." },
  { icon: FlaskConical, title: "Research scholars", text: "Journal articles, conference papers and independent research projects." },
];

const FIELDS = [
  { icon: Cpu, label: "Engineering" },
  { icon: Briefcase, label: "Management" },
  { icon: Atom, label: "Science" },
  { icon: Feather, label: "Arts & Humanities" },
];

export function WhoWeHelp() {
  return (
    <section aria-labelledby="who-title" className="relative overflow-hidden bg-accent py-20 sm:py-28">
      <img
        src={unsplash(IMAGES.students, 1600, 900)}
        alt=""
        aria-hidden="true"
        loading="lazy"
        decoding="async"
        className="absolute inset-0 h-full w-full object-cover opacity-[0.06] mix-blend-multiply"
      />
      <div className="container-page relative">
        <SectionHeading
          id="who-title"
          eyebrow="Who we help"
          title="Supporting scholars across disciplines"
          intro="Wherever you are in your academic journey, we meet you there with guidance suited to your level and field."
        />
        <ul className="mt-14 grid gap-5 md:grid-cols-3">
          {LEVELS.map(({ icon: Icon, title, text }, i) => (
            <li
              key={title}
              className="reveal rounded-2xl border border-border bg-card p-7 shadow-soft transition-all duration-300 hover:-translate-y-1 hover:shadow-lift"
              style={{ ["--reveal-delay" as string]: `${i * 90}ms` }}
            >
              <Icon className="size-8 text-magenta" aria-hidden="true" />
              <h3 className="mt-4 text-xl font-semibold text-heading">{title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{text}</p>
            </li>
          ))}
        </ul>
        <ul className="reveal mt-10 flex flex-wrap justify-center gap-3" aria-label="Disciplines">
          {FIELDS.map(({ icon: Icon, label }) => (
            <li
              key={label}
              className="flex items-center gap-2 rounded-full border border-primary/30 bg-card px-4 py-2 text-sm font-medium text-primary-deep"
            >
              <Icon className="size-4 text-primary" aria-hidden="true" />
              {label}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
