import { Clock, Lock, Phone, UserCheck } from "lucide-react";
import { Button } from "@/components/ui/button";
import { DEFAULT_WA_MESSAGE, IMAGES, TEL_HREF, unsplash, whatsappLink } from "@/lib/site";
import { WhatsAppIcon } from "./WhatsAppIcon";

const TRUST = [
  { icon: Lock, label: "Confidential" },
  { icon: UserCheck, label: "Personalised Guidance" },
  { icon: Clock, label: "On-Time Support" },
];

export function Hero() {
  return (
    <section id="home" aria-labelledby="hero-title" className="bg-hero relative overflow-hidden">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-32 -right-32 size-[28rem] rounded-full bg-primary/10 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-40 -left-40 size-[24rem] rounded-full bg-magenta/5 blur-3xl"
      />
      <div className="container-page relative grid items-center gap-12 pt-28 pb-16 sm:pt-36 sm:pb-24 lg:grid-cols-[1.1fr_0.9fr] lg:gap-16">
        <div>
          <p className="reveal eyebrow">Thesis & academic support · Bengaluru</p>
          <h1
            id="hero-title"
            className="reveal mt-5 text-4xl leading-[1.1] font-semibold text-heading sm:text-5xl lg:text-6xl"
            style={{ ["--reveal-delay" as string]: "80ms" }}
          >
            Turn Your Research Into a Thesis You're{" "}
            <em className="font-serif text-magenta not-italic">Proud&nbsp;Of</em>
          </h1>
          <p
            className="reveal mt-6 max-w-xl text-lg leading-relaxed text-muted-foreground"
            style={{ ["--reveal-delay" as string]: "160ms" }}
          >
            Patient, expert guidance for Master's and PhD scholars — from shaping your proposal to
            refining your final chapter, so your own work reads clearly and confidently.
          </p>
          <div
            className="reveal mt-9 flex flex-col gap-3 sm:flex-row"
            style={{ ["--reveal-delay" as string]: "240ms" }}
          >
            <Button asChild variant="brand" size="xl">
              <a href={whatsappLink(DEFAULT_WA_MESSAGE)} target="_blank" rel="noopener noreferrer">
                <WhatsAppIcon className="size-5" /> Chat on WhatsApp
              </a>
            </Button>
            <Button asChild variant="brandOutline" size="xl">
              <a href={TEL_HREF}>
                <Phone aria-hidden="true" /> Call Us
              </a>
            </Button>
          </div>
          <ul
            className="reveal mt-10 flex flex-wrap gap-x-6 gap-y-3 border-t border-border pt-6"
            style={{ ["--reveal-delay" as string]: "320ms" }}
            aria-label="Our commitments"
          >
            {TRUST.map(({ icon: Icon, label }) => (
              <li key={label} className="flex items-center gap-2 text-sm font-medium text-foreground">
                <Icon className="size-4 text-magenta" aria-hidden="true" />
                {label}
              </li>
            ))}
          </ul>
        </div>

        <div className="reveal relative mx-auto w-full max-w-md lg:max-w-none" style={{ ["--reveal-delay" as string]: "200ms" }}>
          <div className="relative overflow-hidden rounded-3xl shadow-lift ring-1 ring-border">
            <img
              src={unsplash(IMAGES.hero, 900, 1100)}
              srcSet={`${unsplash(IMAGES.hero, 600, 733)} 600w, ${unsplash(IMAGES.hero, 900, 1100)} 900w`}
              sizes="(min-width: 1024px) 40vw, 90vw"
              alt="Warmly lit university library aisle lined with bookshelves"
              width={900}
              height={1100}
              fetchPriority="high"
              className="aspect-[4/5] w-full object-cover"
            />
            <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-primary-deep/40 via-transparent to-transparent" />
          </div>
          <div className="animate-float-slow absolute -bottom-6 -left-4 max-w-[15rem] rounded-2xl border border-border bg-card p-4 shadow-lift sm:-left-8">
            <p className="font-serif text-base font-semibold text-heading">Your research, your voice.</p>
            <p className="mt-1 text-sm text-muted-foreground">We guide, review and refine — you stay the author.</p>
          </div>
        </div>
      </div>
    </section>
  );
}
