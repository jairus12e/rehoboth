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
    <section aria-labelledby="who-title" className="bg-hero relative overflow-hidden py-20 sm:py-28">
      <img
        src={unsplash(IMAGES.students, 1600, 900)}
        alt=""
        aria-hidden="true"
        loading="lazy"
        decoding="async"
        className="absolute inset-0 h-full w-full object-cover opacity-10"
      />
      <div className="container-page relative">
        <SectionHeading
          id="who-title"
          tone="dark"
          eyebrow="Who we help"
          title="Supporting scholars across disciplines"
          intro="Wherever you are in your academic journey, we meet you there with guidance suited to your level and field."
        />
        <ul className="mt-14 grid gap-5 md:grid-cols-3">
          {LEVELS.map(({ icon: Icon, title, text }, i) => (
            <li
              key={title}
              className="reveal rounded-2xl border border-primary-foreground/10 bg-primary-foreground/5 p-7 backdrop-blur-sm"
              style={{ ["--reveal-delay" as string]: `${i * 90}ms` }}
            >
              <Icon className="size-8 text-gold" aria-hidden="true" />
              <h3 className="mt-4 text-xl font-semibold text-primary-foreground">{title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-ink-muted">{text}</p>
            </li>
          ))}
        </ul>
        <ul className="reveal mt-10 flex flex-wrap justify-center gap-3" aria-label="Disciplines">
          {FIELDS.map(({ icon: Icon, label }) => (
            <li
              key={label}
              className="flex items-center gap-2 rounded-full border border-gold/40 px-4 py-2 text-sm font-medium text-primary-foreground"
            >
              <Icon className="size-4 text-gold" aria-hidden="true" />
              {label}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
