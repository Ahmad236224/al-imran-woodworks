import snapshot from "@/data/cms-business.json";

/**
 * Business details edited in WordPress (Settings → Business details), written by scripts/cms-pull.mjs.
 * Kept apart from the catalogue snapshot so client components that read business facts
 * do not bundle the whole catalogue. `{}` when WordPress is not configured.
 */
export interface CmsBusiness {
  email: string | null;
  phone: string | null;
  address: string | null;
  openingHours: string | null;
  whatsappNumber: string | null;
  instagramUrl: string | null;
  instagramHandle: string | null;
  facebookUrl: string | null;
  facebookHandle: string | null;
}

export const cmsBusiness = snapshot as Partial<CmsBusiness>;
