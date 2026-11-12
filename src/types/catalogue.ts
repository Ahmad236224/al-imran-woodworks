import type { Asset, MediaRef } from "@/data/assets";
import type { DrawingKind } from "@/components/art/drawing-kinds";

/**
 * Where a piece of catalogue information comes from.
 * - client-material: shown in the photographs/screenshots the client supplied (per the project brief).
 * - public-profile:  stated by the business on its own public Instagram/Facebook profile.
 * - business-confirmed: confirmed directly by the business in writing.
 * - unverified: a catalogue candidate only. Never rendered publicly.
 */
export type Verification = "client-material" | "public-profile" | "business-confirmed" | "unverified";

/** Only "published" records are rendered, linked, or listed in the sitemap. */
export type Publication = "published" | "draft";

export type CategorySlug =
  | "doors"
  | "kitchen-cabinets"
  | "wardrobes"
  | "beds"
  | "sofas"
  | "dewan"
  | "study-tables"
  | "tables"
  | "lcd-cabinets";

export interface Subcategory {
  slug: string;
  name: string;
  summary: string;
  verification: Verification;
  publication: Publication;
  drawing: DrawingKind;
}

export interface Category {
  slug: CategorySlug;
  /** Two-digit catalogue number used in editorial numbering ("01"–"09"). */
  index: string;
  name: string;
  /** Short label for navigation. */
  navLabel: string;
  /** One short line. The photography carries the story. */
  intro: string;
  hero: MediaRef;
  /** Portrait crop for small screens; falls back to `hero`. */
  heroPortrait?: MediaRef;
  /** Second hero photograph for split heroes (sofas: traditional beside modern). */
  heroSecond?: MediaRef;
  /** Row of product photographs shown side by side in the banner instead of a single hero photo (doors). */
  heroLineup?: MediaRef[];
  /** Category gallery shown below the introduction. */
  gallery: MediaRef[];
  drawing: DrawingKind;
  verification: Verification;
  publication: Publication;
  /** Primary facet, e.g. door type (MDF, CNC…) or sofa style. */
  rangeLabel: string;
  subcategories: Subcategory[];
  /** Optional second, independent facet (doors: style). */
  stylesLabel?: string;
  styles?: Subcategory[];
  seo: { title: string; description: string };
}

export type DimensionStatus = "made-to-measure" | "standard-sizes" | "to-be-confirmed";

export interface Product {
  id: string;
  slug: string;
  name: string;
  /** Manufacturer model identifier, exactly as it appears in client material. Never invent one. */
  modelNumber: string | null;
  /** "model" = a specific catalogued design; "commission" = a made-to-order product line. */
  kind: "model" | "commission";
  category: CategorySlug;
  /** Primary facet (door type, sofa style…). null when the business has not confirmed it. */
  subcategory: string | null;
  /** Secondary facet slugs (door styles). */
  styles: string[];
  shortDescription: string;
  description: string[];
  /** Resolved assets (client components render these without the media registry). */
  gallery: Asset[];
  /** null = not yet confirmed by the business. Rendered as "Confirmed at consultation". */
  material: string | null;
  finish: string | null;
  dimensions: { status: DimensionStatus; note?: string };
  features: string[];
  variations: string[];
  customisation: string[];
  leadTime: string | null;
  warranty: string | null;
  featured: boolean;
  publication: Publication;
  verification: Verification;
  related: string[];
  seo: { title: string; description: string };
  enquiry: {
    /** Suggested options in the enquiry sheet; the customer may always type their own. */
    finishes: string[];
    sizes: string[];
    askQuantity: boolean;
  };
  /**
   * Marketing claims seen in client promotional material that are NOT yet approved for publication
   * (e.g. waterproof, anti-termite, lifetime guarantee). Internal only — never rendered.
   */
  claimsPendingApproval?: string[];
  drawing: DrawingKind;
}

export interface Project {
  slug: string;
  title: string;
  type: string;
  city: string | null;
  materials: string[];
  summary: string;
  body: string[];
  cover: MediaRef;
  gallery: MediaRef[];
  categories: CategorySlug[];
  related: string[];
  /**
   * "documented" = a verified, client-approved Al-Imran project.
   * "sample" = layout demonstration with placeholder data, clearly labelled and noindexed.
   */
  status: "documented" | "sample";
  publication: Publication;
}

export interface JournalArticle {
  slug: string;
  title: string;
  dek: string;
  category: string;
  readingMinutes: number;
  cover: MediaRef;
  /** ISO date. Editorial drafts carry the date they were written for client review. */
  date: string;
  sections: { heading?: string; paragraphs: string[]; list?: string[] }[];
  related: string[];
  publication: Publication;
}
