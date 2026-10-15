import type { DrawingKind } from "@/components/art/drawing-kinds";
import { STOCK_PHOTOS, type StockPhotoId } from "@/data/stock-photos";

/**
 * MEDIA REGISTRY — the single source of truth for every image slot on the site.
 *
 * status:
 *  - original:    approved Al-Imran photograph (set `src`, `width`, `height`).
 *  - stock:       licensed stock image, approved for use, never presented as Al-Imran work.
 *  - generated:   procedural texture rendered by scripts/generate-textures.mjs (not a photograph).
 *  - placeholder: photograph pending. Rendered as a generated surface + illustrative drawing,
 *                 labelled "Photograph pending" while NEXT_PUBLIC_LABEL_PLACEHOLDERS is not "false".
 *
 * To add real photography: drop the file into public/images/..., set `src`, `width`, `height`,
 * change `status` to "original", and write accurate `alt` text. Nothing else needs to change.
 * The full list is mirrored in docs/ASSET-MANIFEST.md.
 */

export const TEXTURES = {
  "walnut-leaf": { src: "/textures/walnut-leaf.webp", width: 900, height: 1800 },
  "walnut-wide": { src: "/textures/walnut-wide.webp", width: 2000, height: 1200 },
  "ebony-wide": { src: "/textures/ebony-wide.webp", width: 2000, height: 1200 },
  "teak-panel": { src: "/textures/teak-panel.webp", width: 1200, height: 1500 },
  "oak-panel": { src: "/textures/oak-panel.webp", width: 1200, height: 1500 },
  "walnut-panel": { src: "/textures/walnut-panel.webp", width: 1200, height: 1500 },
  "ebony-panel": { src: "/textures/ebony-panel.webp", width: 1200, height: 1500 },
} as const;

export type TextureId = keyof typeof TEXTURES;

export type AssetStatus = "original" | "stock" | "generated" | "placeholder";

export interface Asset {
  status: AssetStatus;
  /** Real image path (public/...). Required when status is original or stock. */
  src?: string;
  width?: number;
  height?: number;
  alt: string;
  /** The photograph this slot needs. Shown to editors, and in the manifest. */
  brief: string;
  /** Generated surface used while the photograph is pending. */
  surface: TextureId;
  /** Illustrative drawing laid over the surface while pending. */
  drawing?: DrawingKind;
  /** Stock image shown in a product/project context: captioned "Representative image". */
  representative?: boolean;
  /** Licensing record for stock imagery (see docs/ASSET-MANIFEST.md). */
  credit?: { creator: string | null; sourceUrl: string; license: string };
}

const pending = (surface: TextureId, drawing: DrawingKind | undefined, alt: string, brief: string): Asset => ({
  status: "placeholder",
  surface,
  drawing,
  alt,
  brief,
});

/** Licensed stock photograph from src/data/stock-photos.ts (Unsplash License). Never presented as Al-Imran work. */
export function stock(id: StockPhotoId, opts: { representative?: boolean; surface?: TextureId } = {}): Asset {
  const p = STOCK_PHOTOS[id];
  return {
    status: "stock",
    src: p.src,
    width: p.width,
    height: p.height,
    alt: p.alt,
    brief: "Licensed stock photograph. Replace with approved Al-Imran photography when available.",
    surface: opts.surface ?? "walnut-panel",
    representative: opts.representative,
    credit: { creator: p.creator, sourceUrl: p.sourceUrl, license: p.license },
  };
}

const generated = (surface: TextureId, alt: string): Asset => ({
  status: "generated",
  surface,
  alt,
  brief: "Generated material study. May be replaced with a macro photograph of the real material.",
});

export const ASSETS = {
  // Home / hero ---------------------------------------------------------------
  "hero-entrance": pending(
    "walnut-leaf",
    "door-double-geometric",
    "A pair of tall wooden entrance doors",
    "Hero: an Al-Imran double entrance door, installed, shot straight-on at eye level at dusk with warm interior light. Landscape 3:2 or wider, min 2400px.",
  ),
  "philosophy-detail": stock("joinery-dovetail"),

  // Collections -----------------------------------------------------------------
  "collection-doors": stock("door-modern-double"),
  "collection-kitchens": stock("kitchen-wood-modern"),
  "collection-wardrobes": stock("wardrobe-built-in"),
  "collection-bedroom": stock("bedroom-wood-headboard"),
  "collection-living": stock("dining-table-wood"),
  "collection-interiors": stock("wall-panelling"),

  // Entrances storytelling --------------------------------------------------------
  "entrance-double": stock("hero-entrance-portrait"),
  "entrance-geometric": stock("door-geometric"),
  "entrance-carved": stock("door-carved-traditional"),
  "entrance-panel": stock("door-panel-interior"),
  "entrance-fiber": stock("door-minimal-shadow"),

  // Bespoke living -----------------------------------------------------------------
  "living-kitchen": stock("kitchen-island"),
  "living-wardrobe": stock("dressing-room"),
  "living-media": stock("media-wall"),

  // Materials -------------------------------------------------------------------------
  "material-walnut": generated("walnut-panel", "Generated study of a dark walnut-toned grain"),
  "material-teak": generated("teak-panel", "Generated study of a warm teak-toned grain"),
  "material-oak": generated("oak-panel", "Generated study of a pale oak-toned grain"),
  "material-ebony": generated("ebony-panel", "Generated study of a near-black lacquered grain"),
  "material-wide": generated("walnut-wide", "Generated study of wide-figured walnut-toned grain"),

  // Pages ------------------------------------------------------------------------------
  "bespoke-hero": stock("editorial-2"),
  "about-workshop": stock("workshop"),
  "about-hands": stock("craft-hands"),
  "materials-hero": stock("timber-stack"),
  "contact-door": stock("door-japanese-entrance"),
  "projects-hero": stock("interior-wood-ceiling-or-joinery"),
  "hero-door-photo": stock("hero-entrance"),
  "craft-tools": stock("tools-on-bench"),
  "craft-joinery": stock("joinery-detail"),
  "grain-macro": stock("wood-grain-macro"),
  "staircase": stock("staircase-wood"),
  "editorial-cabinet": stock("editorial-1"),
  "editorial-room": stock("editorial-3"),
  "editorial-desk": stock("editorial-4"),
  "door-handle": stock("door-detail-handle"),
  "door-hardware": stock("door-detail-hardware"),
  "door-arched": stock("door-carved-arched"),
  "door-corridor": stock("door-arched-corridor"),
  "bedroom-calm": stock("bedroom-calm"),
  "sideboard": stock("sideboard-furniture"),
  "kitchen-detail": stock("kitchen-cabinetry-detail"),
} satisfies Record<string, Asset>;

export type AssetId = keyof typeof ASSETS;

/** Anywhere an image is expected, a registered id or an inline slot may be used. */
export type MediaRef = AssetId | Asset;

export function resolveMedia(ref: MediaRef): Asset {
  return typeof ref === "string" ? ASSETS[ref] : ref;
}

/** Helper for inline slots in catalogue/project data. */
export function slot(surface: TextureId, drawing: DrawingKind, alt: string, brief: string): Asset {
  return pending(surface, drawing, alt, brief);
}
