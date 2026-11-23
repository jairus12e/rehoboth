import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { ExternalLink, MapPin, Phone, Send } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import {
  DEFAULT_WA_MESSAGE,
  FULL_ADDRESS,
  MAP_EMBED_SRC,
  SITE,
  TEL_HREF,
  buildEnquiryMessage,
  isValidIndianPhone,
  whatsappLink,
} from "@/lib/site";
import { cn } from "@/lib/utils";
import { SectionHeading } from "./SectionHeading";
import { WhatsAppIcon } from "./WhatsAppIcon";

const schema = z.object({
  name: z.string().trim().min(2, "Please enter your name").max(80, "Name is too long"),
  phone: z
    .string()
    .trim()
    .refine(isValidIndianPhone, "Please enter a valid 10-digit mobile number"),
  email: z.string().trim().email("Please enter a valid email address").max(120),
  course: z.string().trim().min(2, "Please tell us your course or subject").max(120),
  message: z
    .string()
    .trim()
    .min(10, "Please add a little more detail (at least 10 characters)")
    .max(1500, "Message is too long"),
});

type FormValues = z.infer<typeof schema>;

const FIELDS: { name: keyof FormValues; label: string; type?: string; autoComplete?: string; placeholder: string }[] = [
  { name: "name", label: "Full name", autoComplete: "name", placeholder: "Your name" },
  { name: "phone", label: "Phone", type: "tel", autoComplete: "tel", placeholder: "98765 43210" },
  { name: "email", label: "Email", type: "email", autoComplete: "email", placeholder: "you@example.com" },
  { name: "course", label: "Course / Subject", placeholder: "e.g. MBA – Marketing, PhD – Chemistry" },
];

export function Contact() {
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitSuccessful },
  } = useForm<FormValues>({ resolver: zodResolver(schema), mode: "onTouched" });

  const onSubmit = (values: FormValues) => {
    window.open(whatsappLink(buildEnquiryMessage(values)), "_blank", "noopener,noreferrer");
    reset();
  };

  const inputCls = (invalid: boolean) =>
    cn(
      "h-12 rounded-xl border-input bg-background text-base shadow-none focus-visible:ring-2 focus-visible:ring-primary",
      invalid && "border-destructive",
    );

  return (
    <section id="contact" aria-labelledby="contact-title" className="py-20 sm:py-28">
      <div className="container-page">
        <SectionHeading
          id="contact-title"
          eyebrow="Get in touch"
          title="Let's talk about your research"
          intro="Send us a few details and we'll reply on WhatsApp, or call us directly. The first consultation is free."
        />

        <div className="mt-14 grid gap-8 lg:grid-cols-[1.1fr_0.9fr]">
          <form
            onSubmit={handleSubmit(onSubmit)}
            noValidate
            className="reveal self-start rounded-3xl border border-border bg-card p-6 shadow-lift sm:p-9"
            aria-describedby="form-note"
          >
            <div className="grid gap-5 sm:grid-cols-2">
              {FIELDS.map((f) => {
                const err = errors[f.name];
                return (
                  <div key={f.name} className="space-y-2">
                    <Label htmlFor={f.name} className="text-sm font-semibold text-primary-deep">
                      {f.label}
                    </Label>
                    <Input
                      id={f.name}
                      type={f.type ?? "text"}
                      autoComplete={f.autoComplete}
                      placeholder={f.placeholder}
                      aria-invalid={!!err}
                      aria-describedby={err ? `${f.name}-error` : undefined}
                      className={inputCls(!!err)}
                      {...register(f.name)}
                    />
                    {err && (
                      <p id={`${f.name}-error`} role="alert" className="text-sm text-destructive">
                        {err.message}
                      </p>
                    )}
                  </div>
                );
              })}
              <div className="space-y-2 sm:col-span-2">
                <Label htmlFor="message" className="text-sm font-semibold text-primary-deep">
                  How can we help?
                </Label>
                <Textarea
                  id="message"
                  rows={5}
                  placeholder="Tell us about your topic, stage of research and deadline."
                  aria-invalid={!!errors.message}
                  aria-describedby={errors.message ? "message-error" : undefined}
                  className={cn(inputCls(!!errors.message), "h-auto min-h-32 py-3")}
                  {...register("message")}
                />
                {errors.message && (
                  <p id="message-error" role="alert" className="text-sm text-destructive">
                    {errors.message.message}
                  </p>
                )}
              </div>
            </div>
            <Button type="submit" variant="brand" size="xl" className="mt-7 w-full sm:w-auto">
              <Send aria-hidden="true" /> Send via WhatsApp
            </Button>
            <p id="form-note" className="mt-4 text-xs leading-relaxed text-muted-foreground">
              Submitting opens WhatsApp with your details filled in — just tap send. Your information is kept confidential.
            </p>
            {isSubmitSuccessful && (
              <p role="status" className="mt-3 text-sm font-medium text-whatsapp">
                Thank you! If WhatsApp didn't open, please message us at {SITE.phoneDisplay}.
              </p>
            )}
          </form>

          <div className="reveal flex flex-col gap-5" style={{ ["--reveal-delay" as string]: "120ms" }}>
            <div className="rounded-3xl bg-olive p-7 text-primary-foreground shadow-lift">
              <p className="eyebrow text-ink-muted">Call or message</p>
              <a
                href={TEL_HREF}
                className="mt-2 block font-serif text-3xl font-semibold text-primary-foreground transition-colors hover:text-ink-muted"
              >
                {SITE.phoneDisplay}
              </a>
              <div className="mt-6 grid gap-3 sm:grid-cols-2">
                <Button asChild variant="onDark" size="xl">
                  <a href={TEL_HREF}>
                    <Phone aria-hidden="true" /> Call Now
                  </a>
                </Button>
                <Button asChild variant="whatsapp" size="xl">
                  <a href={whatsappLink(DEFAULT_WA_MESSAGE)} target="_blank" rel="noopener noreferrer">
                    <WhatsAppIcon className="size-5" /> WhatsApp
                  </a>
                </Button>
              </div>
              <div className="mt-7 flex gap-3 border-t border-primary-foreground/15 pt-6">
                <MapPin className="mt-0.5 size-5 shrink-0 text-ink-muted" aria-hidden="true" />
                <address className="text-sm leading-relaxed text-ink-muted not-italic">{FULL_ADDRESS}</address>
              </div>
            </div>

            <div className="overflow-hidden rounded-3xl border border-border bg-card shadow-soft">
              <iframe
                title={`Map showing ${SITE.name}`}
                src={MAP_EMBED_SRC}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="block h-64 w-full border-0 sm:h-72"
              />
              <div className="p-4">
                <Button asChild variant="soft" size="pill" className="w-full">
                  <a href={SITE.mapsUrl} target="_blank" rel="noopener noreferrer">
                    <ExternalLink aria-hidden="true" /> View on Google Maps
                  </a>
                </Button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
