import { GraduationCap, MapPin, Phone } from "lucide-react";
import { FULL_ADDRESS, NAV_LINKS, SITE, TEL_HREF } from "@/lib/site";

export function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="bg-olive pt-16 pb-28 text-primary-foreground md:pb-10">
      <div className="container-page">
        <div className="grid gap-10 md:grid-cols-[1.3fr_0.8fr_1fr]">
          <div>
            <div className="flex items-center gap-2.5">
              <span className="grid size-10 place-items-center rounded-full bg-primary-foreground/10 text-primary-foreground">
                <GraduationCap className="size-5" aria-hidden="true" />
              </span>
              <p className="font-serif text-xl font-semibold text-primary-foreground">{SITE.name}</p>
            </div>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-ink-muted">{SITE.tagline}</p>
          </div>
          <nav aria-label="Footer">
            <p className="eyebrow text-ink-muted">Quick links</p>
            <ul className="mt-4 grid grid-cols-2 gap-2 md:grid-cols-1">
              {NAV_LINKS.map((l) => (
                <li key={l.id}>
                  <a href={`#${l.id}`} className="text-sm text-ink-muted transition-colors hover:text-primary-foreground">
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
          <div>
            <p className="eyebrow text-ink-muted">Visit or call</p>
            <div className="mt-4 flex gap-3">
              <MapPin className="mt-0.5 size-4 shrink-0 text-ink-muted" aria-hidden="true" />
              <address className="text-sm leading-relaxed text-ink-muted not-italic">{FULL_ADDRESS}</address>
            </div>
            <a href={TEL_HREF} className="mt-3 flex items-center gap-3 text-sm text-ink-muted transition-colors hover:text-primary-foreground">
              <Phone className="size-4 text-ink-muted" aria-hidden="true" />
              {SITE.phoneDisplay}
            </a>
          </div>
        </div>
        <div className="mt-12 border-t border-primary-foreground/15 pt-6 text-xs leading-relaxed text-ink-muted">
          <p className="italic">{SITE.disclaimer}</p>
          <p className="mt-2">© {year} {SITE.name}. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
