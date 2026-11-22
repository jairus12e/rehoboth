import { useEffect, useState } from "react";
import { GraduationCap, Menu, Phone, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { NAV_LINKS, SITE, TEL_HREF } from "@/lib/site";
import { cn } from "@/lib/utils";

export function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const solid = scrolled || open;

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-50 transition-all duration-300",
        solid
          ? "border-b border-border/70 bg-background/90 shadow-soft backdrop-blur-md"
          : "bg-transparent",
      )}
    >
      <div className="container-page flex h-16 items-center justify-between gap-4 sm:h-20">
        <a
          href="#home"
          className="flex items-center gap-2.5 rounded-md"
          onClick={() => setOpen(false)}
          aria-label={`${SITE.name} — back to top`}
        >
          <span
            className={cn(
              "grid size-9 place-items-center rounded-full transition-colors",
              solid ? "bg-primary text-gold" : "bg-primary-foreground/10 text-gold",
            )}
          >
            <GraduationCap className="size-5" aria-hidden="true" />
          </span>
          <span className="leading-tight">
            <span
              className={cn(
                "block font-serif text-lg font-semibold transition-colors",
                solid ? "text-foreground" : "text-primary-foreground",
              )}
            >
              Rehoboth
            </span>
            <span
              className={cn(
                "block text-[0.65rem] font-medium tracking-[0.2em] uppercase transition-colors",
                solid ? "text-muted-foreground" : "text-ink-muted",
              )}
            >
              Academic Services
            </span>
          </span>
        </a>

        <nav aria-label="Main" className="hidden lg:block">
          <ul className="flex items-center gap-1">
            {NAV_LINKS.map((l) => (
              <li key={l.id}>
                <a
                  href={`#${l.id}`}
                  className={cn(
                    "rounded-full px-3.5 py-2 text-sm font-medium transition-colors",
                    solid
                      ? "text-foreground/80 hover:bg-secondary hover:text-foreground"
                      : "text-primary-foreground/85 hover:bg-primary-foreground/10 hover:text-primary-foreground",
                  )}
                >
                  {l.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex items-center gap-2">
          <Button asChild variant="gold" size="pill" className="hidden sm:inline-flex">
            <a href={TEL_HREF}>
              <Phone aria-hidden="true" /> Call Now
            </a>
          </Button>
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-expanded={open}
            aria-controls="mobile-nav"
            aria-label={open ? "Close menu" : "Open menu"}
            className={cn(
              "grid size-10 place-items-center rounded-full transition-colors lg:hidden",
              solid
                ? "text-foreground hover:bg-secondary"
                : "text-primary-foreground hover:bg-primary-foreground/10",
            )}
          >
            {open ? <X className="size-5" /> : <Menu className="size-5" />}
          </button>
        </div>
      </div>

      <nav
        id="mobile-nav"
        aria-label="Mobile"
        className={cn(
          "overflow-hidden border-t border-border/70 bg-background transition-[max-height] duration-300 lg:hidden",
          open ? "max-h-[28rem]" : "max-h-0 border-t-0",
        )}
      >
        <ul className="container-page flex flex-col py-3">
          {NAV_LINKS.map((l) => (
            <li key={l.id}>
              <a
                href={`#${l.id}`}
                onClick={() => setOpen(false)}
                className="block rounded-lg px-3 py-3 text-base font-medium text-foreground hover:bg-secondary"
              >
                {l.label}
              </a>
            </li>
          ))}
          <li className="px-3 pt-2 pb-2">
            <Button asChild variant="gold" size="xl" className="w-full">
              <a href={TEL_HREF}>
                <Phone aria-hidden="true" /> Call {SITE.phoneDisplay}
              </a>
            </Button>
          </li>
        </ul>
      </nav>
    </header>
  );
}
