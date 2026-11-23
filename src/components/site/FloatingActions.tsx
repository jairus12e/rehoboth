import { Phone } from "lucide-react";
import { DEFAULT_WA_MESSAGE, SITE, TEL_HREF, whatsappLink } from "@/lib/site";
import { WhatsAppIcon } from "./WhatsAppIcon";

export function FloatingActions() {
  return (
    <>
      <a
        href={whatsappLink(DEFAULT_WA_MESSAGE)}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat with us on WhatsApp"
        className="animate-wa-pulse fixed right-4 bottom-20 z-40 grid size-14 place-items-center rounded-full bg-whatsapp text-whatsapp-foreground shadow-lift transition-transform hover:scale-105 md:right-6 md:bottom-6"
      >
        <WhatsAppIcon className="size-7" />
      </a>
      <div className="fixed inset-x-0 bottom-0 z-40 border-t border-border bg-background/95 p-3 backdrop-blur-md md:hidden">
        <a
          href={TEL_HREF}
          className="flex h-12 w-full items-center justify-center gap-2 rounded-full bg-magenta font-semibold text-magenta-foreground shadow-soft transition-colors hover:bg-magenta-deep"
        >
          <Phone className="size-4" aria-hidden="true" /> Call Now · {SITE.phoneDisplay}
        </a>
      </div>
    </>
  );
}
