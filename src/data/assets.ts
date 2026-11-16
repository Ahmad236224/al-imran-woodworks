import type { DrawingKind } from "@/components/art/drawing-kinds";
import { STOCK_PHOTOS, type StockPhotoId } from "@/data/stock-photos";
import { BRANDED_PHOTOS, BRANDED_DOOR_IDS, type BrandedPhotoId } from "@/data/branded-photos";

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

import { TEXTURES, type TextureId } from "@/data/textures";

export { TEXTURES, type TextureId };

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
  /** CSS object-position for art-directed crops, e.g. "50% 30%". */
  focus?: string;
  /** "contain" shows the whole photograph (over a blurred copy of itself) instead of cropping it to the frame. */
  fit?: "cover" | "contain";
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
export function stock(id: StockPhotoId, opts: { representative?: boolean; surface?: TextureId; focus?: string } = {}): Asset {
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
    focus: opts.focus,
    credit: { creator: p.creator, sourceUrl: p.sourceUrl, license: p.license },
  };
}

/** Approved Al-Imran catalogue photograph of a door, in public/images/doors/. */
const doorPhoto = (file: string, width: number, height: number, alt: string, focus?: string): Asset => ({
  status: "original",
  src: `/images/doors/${file}.jpg`,
  width,
  height,
  alt,
  brief: "Al-Imran catalogue photograph supplied by the business.",
  surface: "walnut-panel",
  focus,
});

/** Navy-backdrop fiber catalogue shots: the door sits right of centre. */
const fiber = (model: string, alt: string) => doorPhoto(`fiber-${model.toLowerCase()}`, 1371, 1148, `Fiber door ${model}: ${alt}`, "100% 50%");
const ply = (file: string, kind: string, alt: string) => doorPhoto(file, 1122, 1402, `${kind} door: ${alt}`);

/** Al-Imran branded photograph (public/images/branded/), shown as the business's own work. */
export function branded(id: BrandedPhotoId, focus?: string): Asset {
  const p = BRANDED_PHOTOS[id];
  return {
    status: "original",
    src: p.src,
    width: p.width,
    height: p.height,
    alt: p.alt,
    brief: "Al-Imran branded photograph supplied by the business.",
    surface: "walnut-panel",
    focus,
    fit: "contain",
  };
}

/** All branded door photographs, for the Doors gallery. */
export const brandedDoors = (): Asset[] => BRANDED_DOOR_IDS.map((id) => branded(id));

const generated = (surface: TextureId, alt: string): Asset => ({
  status: "generated",
  surface,
  alt,
  brief: "Generated material study. May be replaced with a macro photograph of the real material.",
});

export const ASSETS = {
  // Collections (nine categories) ------------------------------------------------
  "door-hero": stock("hero-entrance"),
  "door-hero-portrait": stock("hero-door-monumental-portrait"),
  "door-carved": stock("door-carved-southasian"),
  "door-geometric": stock("door-geometric-2"),
  "door-double": stock("door-modern-double"),
  "door-panel": stock("door-panel-interior"),
  "door-heritage": stock("door-decorative-3"),
  "door-minimal": stock("door-minimal-shadow"),
  "door-contemporary": stock("door-contemporary-single"),
  "door-japanese": stock("door-japanese-entrance"),
  "kitchen-hero": stock("kitchen-wood-modern"),
  "kitchen-island": stock("kitchen-island"),
  "kitchen-wide": stock("kitchen-architectural"),
  "wardrobe-hero": stock("wardrobe-built-in"),
  "wardrobe-dressing": stock("dressing-room"),
  "wardrobe-2": stock("wardrobe-3"),
  "wardrobe-3": stock("wardrobe-2"),
  "wardrobe-4": stock("wardrobe-4"),
  "bed-hero": stock("bedroom-wood-headboard"),
  "bed-2": stock("bed-1"),
  "bed-calm": stock("bedroom-calm"),
  "bed-3": stock("bed-2"),
  "sofa-modern": stock("sofa-modern-1"),
  "sofa-modern-2": stock("sofa-modern-2"),
  "sofa-traditional": stock("sofa-traditional-1", { focus: "18% 62%" }),
  "sofa-traditional-2": pending("walnut-panel", "sofa-carved", "Carving on a traditional wooden sofa", "Close detail of the carving on a traditional sofa back or arm. Portrait 4:5."),
  "dewan-hero": stock("dewan-1", { focus: "50% 45%" }),
  "dewan-2": stock("detail-carving-2"),
  "detail-carving": stock("detail-carving-1"),
  "study-hero": stock("study-table-2"),
  "study-2": stock("study-table-1"),
  "study-desk": stock("editorial-4"),
  "table-hero": stock("dining-table-wood"),
  "table-2": stock("table-1"),
  "table-3": stock("table-2"),
  "lcd-hero": stock("media-wall"),
  "lcd-2": stock("lcd-cabinet-1"),
  "lcd-sideboard": stock("lcd-cabinet-2"),
  "door-double-carved": stock("door-double-entrance-2"),
  "door-flush": stock("door-flush-modern"),
  "door-lotus": stock("door-decorative-2"),
  "door-studded": stock("door-panel-2"),
  "door-arched-gate": stock("hero-door-monumental"),
  // Al-Imran door catalogue photographs ---------------------------------------------
  "fiber-dm-700": fiber("DM-700", "pale grey leaf with a raised circle and curved panel lines"),
  "fiber-dm-703": fiber("DM-703", "warm wood-tone leaf with sweeping curved and diagonal grooves"),
  "fiber-dm-705": fiber("DM-705", "light golden leaf with two deep floral relief panels"),
  "fiber-dm-707": fiber("DM-707", "rich wood-tone leaf with curved panels around a central medallion"),
  "fiber-dm-710": fiber("DM-710", "honey-toned leaf of interlocking rectangular grain blocks"),
  "fiber-dm-714": fiber("DM-714", "arched raised panel over a grid of smaller panels"),
  "fiber-dm-715": fiber("DM-715", "horizontal grooves with a carved floral crescent down one side"),
  "fiber-dm-721": fiber("DM-721", "fine diagonal and vertical grooves with a brass lever"),
  "fiber-dm-726": fiber("DM-726", "horizontal plank grooves with a decorative inlay strip"),
  "fiber-dm-729": fiber("DM-729", "classic arched top panel over raised lower panels"),
  "fiber-dm-750": doorPhoto("fiber-dm-750", 577, 482, "Fiber door DM-750: carved arch panel with round glass inserts and ornamental grille", "52% 50%"),
  "fiber-dm-753": fiber("DM-753", "curved arch grooves meeting a vertical centre panel"),
  "fiber-dm-754": fiber("DM-754", "framed rectangular raised mouldings"),
  "fiber-dm-757": fiber("DM-757", "vertical panel grooves above a cross rail"),
  "fiber-dm-773": fiber("DM-773", "interlocking geometric raised panels"),
  "fiber-dm-773-b": doorPhoto("fiber-dm-773-b", 1086, 1448, "Fiber door DM-773 in a warm room setting, interlocking geometric raised panels"),
  "fiber-dm-777": doorPhoto("fiber-dm-777", 1370, 1148, "Fiber door DM-777: dark grooved leaf with a gold Greek-key border", "100% 50%"),
  "fiber-dm-799": doorPhoto("fiber-dm-799", 1371, 1148, "Fiber door DM-799: golden wood-tone leaf with a fluted centre panel", "100% 50%"),
  "ply-ash-1": ply("ash-ply-1", "Ash ply", "golden leaf with an oval centre panel framed by raised panels"),
  "ply-ash-2": ply("ash-ply-2", "Ash ply", "smooth golden leaf with a column of circle cut-outs"),
  "ply-malaysian-1": ply("malaysian-ply-1", "Malaysian ply", "orange wood-tone leaf with two arched raised panels"),
  "ply-malaysian-2": ply("malaysian-ply-2", "Malaysian ply", "golden six-panel leaf"),
  "ply-malaysian-3": ply("malaysian-ply-3", "Malaysian ply", "pale ash-grain leaf with arched raised panels"),
  "ply-malaysian-4": ply("malaysian-ply-4", "Malaysian ply", "light oak-tone leaf with four tall arched panels"),
  "ply-malaysian-pair": doorPhoto("malaysian-ply-pair", 1536, 1024, "Malaysian ply doors: a modern grooved leaf beside a light leaf with curved cut-out panels", "82% 50%"),
  "ply-melamine-1": ply("melamine-ply-1", "Melamine ply", "pale leaf with an arched top and vertical grooves"),
  "ply-melamine-2": ply("melamine-ply-2", "Melamine ply", "deep mahogany leaf with an arched top and vertical grooves"),
  "ply-melamine-3": ply("melamine-ply-3", "Melamine ply", "mahogany leaf with arched and oval raised panels"),
  "ply-melamine-4": ply("melamine-ply-4", "Melamine ply", "dark walnut leaf with a curved panel and stepped blocks"),
  "ply-melamine-5": ply("melamine-ply-5", "Melamine ply", "pale leaf with a curved panel and stepped blocks"),
  "ply-melamine-6": doorPhoto("melamine-ply-6", 1145, 1374, "Melamine ply door: black leaf with an arched top and vertical grooves"),

  // Doors banner lineup: door leaves cut from the catalogue photographs above (no banner text).
  "hero-door-1": doorPhoto("hero-melamine-ply-3", 561, 1149, "Melamine ply door in mahogany with arched and oval raised panels"),
  "hero-door-2": doorPhoto("hero-fiber-dm-773", 548, 1022, "Fiber door DM-773 with interlocking geometric raised panels"),
  "hero-door-3": doorPhoto("hero-malaysian-ply-2", 561, 1149, "Golden six-panel Malaysian ply door"),
  "hero-door-4": doorPhoto("hero-fiber-dm-777", 521, 964, "Fiber door DM-777, dark leaf with a gold Greek-key border"),
  "hero-door-5": doorPhoto("hero-fiber-dm-705", 548, 1022, "Fiber door DM-705 with deep floral relief panels"),
  "hero-door-6": doorPhoto("hero-melamine-ply-6", 573, 1127, "Black melamine ply door with an arched top and vertical grooves"),
  "hero-door-7": doorPhoto("hero-fiber-dm-714", 547, 1023, "Fiber door DM-714, arched raised panel over a grid of smaller panels"),
  "hero-door-8": doorPhoto("hero-fiber-dm-729", 548, 1022, "Fiber door DM-729, classic arched top panel over raised lower panels"),

  "detail-finishing": stock("detail-finishing-1"),
  "detail-chiniot": stock("detail-carving-2"),
  "workshop-bench": stock("workshop"),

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
  "about-workshop": stock("workshop-craftsman"),
  "about-hands": stock("craft-hands"),
  "materials-hero": stock("timber-stack"),
  "contact-door": stock("contact-closing"),
  "projects-hero": stock("interior-wood-ceiling-or-joinery"),
  "hero-door-photo": stock("hero-entrance"),
  "craft-tools": stock("tools-on-bench"),
  "craft-joinery": stock("joinery-detail"),
  "grain-macro": stock("detail-grain-1"),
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

/** Typed reference to a registered asset (a typo is a compile error). */
export const media = (id: AssetId): AssetId => id;

/** Anywhere an image is expected, a registered id or an inline slot may be used. */
export type MediaRef = AssetId | Asset;

export function resolveMedia(ref: MediaRef): Asset {
  return typeof ref === "string" ? ASSETS[ref] : ref;
}

/** A registered asset shown in a product context: stock photography is captioned "Representative image". */
export function representative(id: AssetId): Asset {
  const a: Asset = ASSETS[id];
  return a.status === "stock" ? { ...a, representative: true } : a;
}

/** Helper for inline slots in catalogue/project data. */
export function slot(surface: TextureId, drawing: DrawingKind, alt: string, brief: string): Asset {
  return pending(surface, drawing, alt, brief);
}
