import { useEffect, useState } from "react";
import { Menu, Phone, X } from "lucide-react";
import logoAsset from "@/assets/rehoboth-logo.webp.asset.json";
import { Button } from "@/components/ui/button";
import { NAV_LINKS, SITE, TEL_HREF } from "@/lib/site";
import { cn } from "@/lib/utils";

export function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState<string>("home");

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 24);
      // Highlight the last nav section whose top has passed under the header.
      let current: string = NAV_LINKS[0].id;
      for (const l of NAV_LINKS) {
        const el = document.getElementById(l.id);
        if (el && el.getBoundingClientRect().top <= 120) current = l.id;
      }
      setActive(current);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-50 border-b bg-background transition-shadow duration-300",
        scrolled || open ? "border-border shadow-soft" : "border-border/60",
      )}
    >
      <div className="container-page flex h-16 items-center justify-between gap-4 sm:h-20 lg:h-[5.5rem]">
        <a
          href="#home"
          className="shrink-0 rounded-md"
          onClick={() => setOpen(false)}
          aria-label={`${SITE.name} — back to top`}
        >
          <img
            src={logoAsset.url}
            alt="Rehoboth Academic Services"
            width={572}
            height={266}
            className="h-11 w-auto sm:h-14 lg:h-16"
          />
        </a>

        <nav aria-label="Main" className="hidden lg:block">
          <ul className="flex items-center gap-1">
            {NAV_LINKS.map((l) => {
              const isActive = active === l.id;
              return (
                <li key={l.id}>
                  <a
                    href={`#${l.id}`}
                    aria-current={isActive ? "true" : undefined}
                    className={cn(
                      "relative rounded-full px-3.5 py-2 text-sm font-medium transition-colors duration-200",
                      "after:absolute after:inset-x-3.5 after:-bottom-0.5 after:h-0.5 after:rounded-full after:bg-magenta after:transition-transform after:duration-300",
                      isActive
                        ? "text-magenta after:scale-x-100"
                        : "text-primary-deep after:scale-x-0 hover:text-magenta",
                    )}
                  >
                    {l.label}
                  </a>
                </li>
              );
            })}
          </ul>
        </nav>

        <div className="flex items-center gap-2">
          <Button asChild variant="magenta" size="pill" className="hidden sm:inline-flex">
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
            className="grid size-10 place-items-center rounded-full text-primary-deep transition-colors hover:bg-accent lg:hidden"
          >
            {open ? <X className="size-5" /> : <Menu className="size-5" />}
          </button>
        </div>
      </div>

      <nav
        id="mobile-nav"
        aria-label="Mobile"
        className={cn(
          "overflow-hidden border-t border-border bg-background transition-[max-height] duration-300 lg:hidden",
          open ? "max-h-[28rem]" : "max-h-0 border-t-0",
        )}
      >
        <ul className="container-page flex flex-col py-3">
          {NAV_LINKS.map((l) => {
            const isActive = active === l.id;
            return (
              <li key={l.id}>
                <a
                  href={`#${l.id}`}
                  onClick={() => setOpen(false)}
                  aria-current={isActive ? "true" : undefined}
                  className={cn(
                    "block rounded-lg px-3 py-3 text-base font-medium transition-colors",
                    isActive ? "bg-accent text-magenta" : "text-primary-deep hover:bg-accent",
                  )}
                >
                  {l.label}
                </a>
              </li>
            );
          })}
          <li className="px-3 pt-2 pb-2">
            <Button asChild variant="magenta" size="xl" className="w-full">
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
