// Single source of truth for business details used across the site and SEO.
export const SITE = {
  name: "Rehoboth Academic Services",
  tagline: "Thoughtful thesis guidance and academic support for Master's and PhD scholars.",
  phoneDisplay: "+91 97319 88227",
  phoneE164: "+919731988227",
  whatsappNumber: "919731988227",
  mapsUrl: "https://maps.app.goo.gl/h6BxfbuZKr3Fztsn6",
  address: {
    street: "124, 4th Cross Rd, Maple Meadows Phase 2, Chikkagubbi Village",
    locality: "J.I. Nadagowda Gollahalli",
    region: "Karnataka",
    postalCode: "560077",
    country: "IN",
  },
  disclaimer:
    "We provide academic guidance, editing and support. Students remain responsible for the originality of their submitted work.",
} as const;

export const FULL_ADDRESS =
  "124, 4th Cross Rd, Maple Meadows Phase 2, Chikkagubbi Village, J.I. Nadagowda Gollahalli, Karnataka 560077";

export const TEL_HREF = `tel:${SITE.phoneE164}`;
export const WHATSAPP_HREF = `https://wa.me/${SITE.whatsappNumber}`;
export const MAP_EMBED_SRC = `https://www.google.com/maps?q=${encodeURIComponent(FULL_ADDRESS)}&output=embed`;

export function whatsappLink(message?: string): string {
  return message ? `${WHATSAPP_HREF}?text=${encodeURIComponent(message)}` : WHATSAPP_HREF;
}

export const DEFAULT_WA_MESSAGE =
  "Hello Rehoboth Academic Services, I'd like to know more about your thesis guidance.";

export type EnquiryInput = {
  name: string;
  phone: string;
  email: string;
  course: string;
  message: string;
};

export function buildEnquiryMessage(input: EnquiryInput): string {
  return [
    "Hello Rehoboth Academic Services, I'd like to enquire about academic support.",
    "",
    `Name: ${input.name.trim()}`,
    `Phone: ${input.phone.trim()}`,
    `Email: ${input.email.trim()}`,
    `Course / Subject: ${input.course.trim()}`,
    "",
    `Message: ${input.message.trim()}`,
  ].join("\n");
}

// Accepts Indian mobile numbers with optional +91 / 0 prefix and spaces or dashes.
export function isValidIndianPhone(value: string): boolean {
  const digits = value.replace(/[\s-]/g, "");
  return /^(?:\+91|91|0)?[6-9]\d{9}$/.test(digits);
}

export const NAV_LINKS = [
  { id: "home", label: "Home" },
  { id: "services", label: "Services" },
  { id: "process", label: "Process" },
  { id: "why-us", label: "Why Us" },
  { id: "faq", label: "FAQ" },
  { id: "contact", label: "Contact" },
] as const;

export const localBusinessJsonLd = {
  "@context": "https://schema.org",
  "@type": "LocalBusiness",
  name: SITE.name,
  description:
    "Thesis and dissertation guidance, research proposal support, editing, proofreading, formatting and viva preparation for Master's and PhD scholars in Bengaluru.",
  telephone: SITE.phoneE164,
  address: {
    "@type": "PostalAddress",
    streetAddress: SITE.address.street,
    addressLocality: SITE.address.locality,
    addressRegion: SITE.address.region,
    postalCode: SITE.address.postalCode,
    addressCountry: SITE.address.country,
  },
  areaServed: "Bengaluru",
  hasMap: SITE.mapsUrl,
  sameAs: [SITE.mapsUrl],
};

export const unsplash = (id: string, w: number, h?: number) =>
  `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=${w}${h ? `&h=${h}` : ""}&q=75`;

export const IMAGES = {
  hero: "1481627834876-b7833e8f5570",
  desk: "1434030216411-0b793f4b4173",
  books: "1456513080510-7bf3a84b82f8",
  students: "1522202176988-66273c2fd55f",
} as const;
