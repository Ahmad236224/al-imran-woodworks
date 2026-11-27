import { cmsBusiness } from "@/data/cms-business";

/**
 * WhatsApp enquiry helpers. Pure functions — unit tested in tests/unit/whatsapp.test.ts.
 *
 * Uses the official click-to-chat convention: https://wa.me/<number>?text=<url-encoded message>
 * wa.me opens the WhatsApp app on mobile and offers WhatsApp Web / Desktop on desktop.
 */

/**
 * Accepts "+92 300 1234567", "0092-300-...", "923001234567" and returns digits only
 * in international format, or null when the value is missing or not a plausible E.164 number.
 * A local trunk-prefixed number (leading single 0) is rejected: the country code is required.
 */
export function normaliseWhatsAppNumber(raw: string | null | undefined): string | null {
  if (!raw) return null;
  let digits = raw.trim().replace(/[\s().-]/g, "");
  if (digits.startsWith("+")) digits = digits.slice(1);
  else if (digits.startsWith("00")) digits = digits.slice(2);
  if (!/^[1-9]\d{7,14}$/.test(digits)) return null;
  return digits;
}

/** Al-Imran Wood Works business WhatsApp line (confirmed by the client). */
export const BUSINESS_WHATSAPP_NUMBER = "+923014207829";

/**
 * The business number every enquiry goes to. NEXT_PUBLIC_WHATSAPP_NUMBER overrides it
 * (set it to an empty string to show the "line being configured" state); otherwise the number
 * set in WordPress (Settings → Business details), then the built-in number.
 */
export function configuredWhatsAppNumber(): string | null {
  return normaliseWhatsAppNumber(process.env.NEXT_PUBLIC_WHATSAPP_NUMBER ?? (cmsBusiness.whatsappNumber || BUSINESS_WHATSAPP_NUMBER));
}

export type EnquiryContext = "product" | "category" | "project" | "bespoke" | "general";

export interface EnquiryDetails {
  context: EnquiryContext;
  /** e.g. "Fiber Door" */
  productName?: string;
  /** e.g. "DM-721" — preserved exactly. */
  modelNumber?: string | null;
  /** e.g. "Doors" */
  categoryName?: string;
  /** Catalogue facets of the product, e.g. [{ label: "Type", value: "MDF" }]. */
  attributes?: { label: string; value: string }[];
  /** e.g. "Sample project — Entrance hall" */
  projectTitle?: string;
  finish?: string;
  dimensions?: string;
  quantity?: string | number;
  city?: string;
  notes?: string;
  /** Absolute URL of the page the visitor enquired from. */
  url?: string;
}

const BRAND = "Al-Imran Wood Works";

function clean(value: string | number | undefined | null): string {
  if (value === undefined || value === null) return "";
  return String(value).replace(/\s+/g, " ").trim();
}

/** "Fiber Door" + "DM-721" → "Fiber Door DM-721"; avoids duplicating a model already in the name. */
export function productLabel(name?: string, model?: string | null): string {
  const n = clean(name);
  const m = clean(model);
  if (!m) return n;
  if (!n) return m;
  return n.toUpperCase().includes(m.toUpperCase()) ? n : `${n} ${m}`;
}

export function buildEnquiryMessage(d: EnquiryDetails): string {
  const lines: string[] = [];
  const label = productLabel(d.productName, d.modelNumber);

  switch (d.context) {
    case "product":
      lines.push(`Assalamualaikum, I'm interested in ${BRAND} ${label || "products"}.`);
      break;
    case "category":
      lines.push(`Assalamualaikum, I'm interested in ${BRAND} ${clean(d.categoryName) || "woodwork"}.`);
      break;
    case "project":
      lines.push(
        `Assalamualaikum, I saw ${clean(d.projectTitle) ? `the project "${clean(d.projectTitle)}"` : "your project work"} on the ${BRAND} website and would like to discuss something similar.`,
      );
      break;
    case "bespoke":
      lines.push(`Assalamualaikum, I'd like to discuss a bespoke woodwork commission with ${BRAND}.`);
      break;
    default:
      lines.push(`Assalamualaikum, I'd like to discuss a woodwork project with ${BRAND}.`);
  }

  const details: string[] = [];
  if (d.context === "product" && clean(d.categoryName)) details.push(`Category: ${clean(d.categoryName)}`);
  for (const a of d.attributes ?? []) if (clean(a.label) && clean(a.value)) details.push(`${clean(a.label)}: ${clean(a.value)}`);
  if (d.context !== "product" && label) details.push(`Design of interest: ${label}`);
  if (clean(d.finish)) details.push(`Preferred finish: ${clean(d.finish)}`);
  if (clean(d.dimensions)) details.push(`Dimensions: ${clean(d.dimensions)}`);
  if (clean(d.quantity)) details.push(`Quantity: ${clean(d.quantity)}`);
  if (clean(d.city)) details.push(`Project city: ${clean(d.city)}`);
  if (clean(d.notes)) details.push(`Additional requirements: ${clean(d.notes)}`);
  if (details.length) {
    lines.push("");
    lines.push(...details);
  }

  lines.push("");
  lines.push(
    d.context === "product"
      ? "Could you please share availability, customisation options, estimated price, and delivery details?"
      : "Could you please let me know how to arrange a consultation, and what information you need from me?",
  );

  if (clean(d.url)) {
    lines.push("");
    lines.push(clean(d.url));
  }

  return lines.join("\n");
}

export function buildWhatsAppUrl(number: string, message: string): string {
  const n = normaliseWhatsAppNumber(number);
  if (!n) throw new Error("A valid international WhatsApp number is required");
  return `https://wa.me/${n}?text=${encodeURIComponent(message)}`;
}
