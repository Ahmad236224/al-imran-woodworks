/**
 * Central business configuration.
 *
 * RULE: every value here is either verified (with its source noted) or `null`.
 * Components must handle `null` gracefully; never replace a null with an invented value.
 * Outstanding items are tracked in docs/BUSINESS-DETAILS.md.
 */

function normaliseOrigin(raw: string | undefined): string | null {
  if (!raw) return null;
  const trimmed = raw.trim().replace(/\/+$/, "");
  return /^https?:\/\/[^\s/]+/.test(trimmed) ? trimmed : null;
}

const vercelOrigin = process.env.VERCEL_PROJECT_PRODUCTION_URL
  ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
  : undefined;

/** Public origin. Falls back to localhost so development works; set NEXT_PUBLIC_SITE_URL before launch. */
export const siteUrl = normaliseOrigin(process.env.NEXT_PUBLIC_SITE_URL) ?? normaliseOrigin(vercelOrigin) ?? "http://localhost:3000";
export const siteUrlConfigured = Boolean(normaliseOrigin(process.env.NEXT_PUBLIC_SITE_URL) ?? normaliseOrigin(vercelOrigin));

export const business = {
  name: "Al-Imran Wood Works",
  wordmark: { primary: "Al-Imran", secondary: "Wood Works" },

  location: {
    /** Source: the business's own Facebook page title, "Al-Imran wood works | Lahore". */
    city: "Lahore" as string | null,
    country: "Pakistan" as string | null,
    /** Street address: not provided. Do not invent. */
    address: null as string | null,
    verifiedBy: "Facebook page title (public profile)",
  },

  /** Source: client brief. */
  ceo: "M. Imran Chughtai" as string | null,

  /** Not provided. */
  foundingYear: null as number | null,
  email: null as string | null,
  phone: null as string | null,
  openingHours: null as string | null,
  /** Service coverage is unconfirmed, so no geographic targeting is used in copy or schema. */
  serviceArea: null as string | null,
  /** Whether delivery/installation is offered is unconfirmed. */
  installationOffered: null as boolean | null,

  social: {
    instagram: {
      label: "Instagram",
      handle: "@al_imranwoodworks123",
      url: "https://www.instagram.com/al_imranwoodworks123/",
    },
    facebook: {
      label: "Facebook",
      handle: "Al-Imran Wood Works",
      url: "https://www.facebook.com/profile.php?id=100054534036053",
    },
  },

  /**
   * Product families named in the business's public Instagram bio:
   * "doors (MDF, CNC, fiber, solid and semi-solid, PVC), furniture, tables, kitchen work".
   */
  /** The nine service categories, per the client brief. */
  serviceCategories: ["Doors", "Kitchen Cabinets", "Wardrobes", "Beds", "Sofas", "Dewan", "Study Tables", "Tables", "LCD Cabinets"],

  publicProfileOfferings: ["MDF doors", "CNC doors", "Fiber doors", "Solid wood doors", "Semi-solid doors", "PVC doors", "Furniture", "Tables", "Kitchen work"],
} as const;

export const seoDefaults = {
  titleTemplate: "%s — Al-Imran Wood Works",
  defaultTitle: "Al-Imran Wood Works — The Art of Wood",
  description:
    "Al-Imran Wood Works, Lahore: wooden doors, kitchen cabinets, wardrobes, beds, sofas, dewan, study tables, tables and LCD cabinets. Enquire on WhatsApp.",
};

/** Placeholders are labelled publicly unless explicitly switched off. */
export const labelPlaceholders = process.env.NEXT_PUBLIC_LABEL_PLACEHOLDERS !== "false";
