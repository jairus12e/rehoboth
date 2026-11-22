import { describe, expect, it } from "vitest";
import { TEL_HREF, WHATSAPP_HREF, buildEnquiryMessage, isValidIndianPhone, whatsappLink } from "./site";

describe("contact links", () => {
  it("click-to-call uses +919731988227", () => {
    expect(TEL_HREF).toBe("tel:+919731988227");
  });
  it("WhatsApp links to wa.me/919731988227", () => {
    expect(WHATSAPP_HREF).toBe("https://wa.me/919731988227");
  });
  it("contact form message is prefilled into the WhatsApp link", () => {
    const msg = buildEnquiryMessage({
      name: "Asha",
      phone: "9876543210",
      email: "asha@example.com",
      course: "MBA",
      message: "Need help with my literature review",
    });
    const url = whatsappLink(msg);
    expect(url.startsWith("https://wa.me/919731988227?text=")).toBe(true);
    expect(decodeURIComponent(url.split("?text=")[1] ?? "")).toContain("Course / Subject: MBA");
  });
});

describe("phone validation", () => {
  it("accepts Indian mobile formats", () => {
    expect(isValidIndianPhone("+91 97319 88227")).toBe(true);
    expect(isValidIndianPhone("09731988227")).toBe(true);
  });
  it("rejects short or invalid numbers", () => {
    expect(isValidIndianPhone("12345")).toBe(false);
    expect(isValidIndianPhone("1234567890")).toBe(false);
  });
});
