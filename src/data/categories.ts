import type { Category, Subcategory, Verification } from "@/types/catalogue";
import type { DrawingKind } from "@/components/art/drawing-kinds";
import { branded, brandedDoors, media } from "@/data/assets";

/**
 * The nine service categories confirmed in the client brief.
 *
 * Verification follows docs/CATALOGUE-REGISTER.md:
 *  - client-material: named in the client brief / supplied material.
 *  - public-profile:  named on the business's own Instagram bio.
 *  - unverified:      candidate only → publication "draft", never rendered.
 *
 * Copy is deliberately short: each collection is introduced by its photography.
 */

const opt = (slug: string, name: string, summary: string, drawing: DrawingKind, verification: Verification = "client-material"): Subcategory => ({
  slug,
  name,
  summary,
  verification,
  publication: verification === "unverified" ? "draft" : "published",
  drawing,
});

export const DOOR_TYPES: Subcategory[] = [
  opt("hdx", "HDX", "HDX doors.", "door-flush"),
  opt("mdf", "MDF", "Smooth, stable MDF doors for interiors.", "door-flush"),
  opt("hdf", "HDF", "HDF doors.", "door-panel"),
  opt("cnc", "CNC", "Machine-routed patterns, repeatable from door to door.", "door-cnc"),
  opt("solid", "Solid", "Doors made in solid timber.", "door-panel"),
  opt("semi-solid", "Semi-Solid", "A balance of timber and engineered construction.", "door-flush"),
  opt("fiber", "Fiber", "The DM catalogue range of fiber doors.", "door-outline"),
  opt("pvc", "PVC", "PVC doors for practical, moisture-prone spaces.", "door-flush"),
  opt("ply", "Ply", "Plywood doors.", "door-flush"),
];

export const DOOR_STYLES: Subcategory[] = [
  opt("modern", "Modern", "Clean lines, grooves and long pulls.", "door-double-grooved"),
  opt("traditional", "Traditional", "Classic proportions and ornament.", "door-carved"),
  opt("carved", "Carved", "Hand-finished carving with depth.", "door-carved"),
  opt("geometric", "Geometric", "Relief and inlay in precise geometric rhythm.", "door-double-geometric"),
  opt("panel", "Panel", "Framed-and-panelled leaves.", "door-panel"),
  opt("double-entrance", "Double Entrance", "Statement pairs for the front of the house.", "door-double-grooved"),
  opt("flush", "Flush", "Plain, flat leaves for calm interiors.", "door-flush"),
  opt("decorative", "Decorative", "Patterned and ornamental faces.", "door-cnc"),
];

export const categories: Category[] = [
  {
    slug: "doors",
    index: "01",
    name: "Doors",
    navLabel: "Doors",
    intro: "Entrance and interior doors in nine constructions and every style, from carved double entrances to calm flush leaves.",
    hero: media("door-arched-gate"),
    heroPortrait: media("door-hero-portrait"),
    heroLineup: [media("hero-door-1"), media("hero-door-2"), media("hero-door-3"), media("hero-door-4"), media("hero-door-5"), media("hero-door-6"), media("hero-door-7"), media("hero-door-8")],
    gallery: brandedDoors(),
    drawing: "door-double-grooved",
    verification: "client-material",
    publication: "published",
    rangeLabel: "Type",
    subcategories: DOOR_TYPES,
    stylesLabel: "Style",
    styles: DOOR_STYLES,
    seo: {
      title: "Wooden Doors — HDX, MDF, HDF, CNC, Solid, Fiber, PVC & Ply",
      description:
        "Carved, geometric, panel and double entrance doors, and interior doors in HDX, MDF, HDF, CNC, solid, semi-solid, fiber, PVC and ply, from Al-Imran Wood Works, Lahore. Enquire on WhatsApp.",
    },
  },
  {
    slug: "kitchen-cabinets",
    index: "02",
    name: "Kitchen Cabinets",
    navLabel: "Kitchens",
    intro: "Kitchen cabinetry planned around how you cook, store and gather, and sized to the room you have.",
    hero: media("kitchen-hero"),
    gallery: [media("kitchen-island"), media("kitchen-detail"), media("kitchen-wide")],
    drawing: "kitchen-run",
    verification: "client-material",
    publication: "published",
    rangeLabel: "Range",
    subcategories: [
      opt("modular", "Modular", "Kitchens planned in modules for flexible layouts.", "kitchen-run"),
      opt("contemporary", "Contemporary", "Clean-lined kitchens for modern homes.", "kitchen-island"),
      opt("cabinetry", "Cabinets", "Base, wall and tall kitchen cabinets.", "kitchen-tall"),
    ],
    seo: {
      title: "Kitchen Cabinets & Modular Kitchens",
      description: "Modular and contemporary kitchen cabinets made to measure by Al-Imran Wood Works, Lahore. Discuss your kitchen on WhatsApp.",
    },
  },
  {
    slug: "wardrobes",
    index: "03",
    name: "Wardrobes",
    navLabel: "Wardrobes",
    intro: "Wardrobes and dressing storage made to fit the wall, the ceiling height and everything that goes inside.",
    hero: media("wardrobe-hero"),
    gallery: [media("wardrobe-dressing"), media("wardrobe-2"), media("wardrobe-3"), media("wardrobe-4")],
    drawing: "wardrobe-hinged",
    verification: "client-material",
    publication: "published",
    rangeLabel: "Range",
    subcategories: [
      opt("fitted", "Fitted wardrobes", "Built-in wardrobes, wall to wall.", "wardrobe-hinged"),
      opt("dressing", "Dressing & storage", "Dressing areas and organised storage interiors.", "walk-in"),
    ],
    seo: {
      title: "Custom Wardrobes & Dressing Storage",
      description: "Custom wardrobes and dressing storage made to measure by Al-Imran Wood Works, Lahore. Share your measurements on WhatsApp.",
    },
  },
  {
    slug: "beds",
    index: "04",
    name: "Beds",
    navLabel: "Beds",
    intro: "Wooden beds and the pieces around them, made as one calm room.",
    hero: branded("bed-01"),
    gallery: [branded("bed-02"), branded("bed-03"), branded("bed-04"), branded("bed-05"), branded("bed-06"), branded("bed-07"), branded("bed-08"), branded("bed-09")],
    drawing: "bed",
    verification: "client-material",
    publication: "published",
    rangeLabel: "Range",
    subcategories: [
      opt("beds", "Beds", "Made-to-measure wooden beds.", "bed"),
      opt("bedroom-sets", "Bedroom sets", "Beds with matching bedroom pieces.", "bed"),
    ],
    seo: {
      title: "Wooden Beds & Bedroom Sets",
      description: "Wooden beds and bedroom sets made to order by Al-Imran Wood Works, Lahore. Enquire on WhatsApp.",
    },
  },
  {
    slug: "sofas",
    index: "05",
    name: "Sofas",
    navLabel: "Sofas",
    intro: "Two worlds, made with equal care: contemporary sofas and traditional carved wooden sofa sets.",
    hero: media("sofa-modern"),
    heroSecond: branded("sofa-01"),
    gallery: [branded("sofa-02"), media("sofa-traditional"), media("sofa-modern-2")],
    drawing: "sofa",
    verification: "client-material",
    publication: "published",
    rangeLabel: "Style",
    subcategories: [
      opt("modern", "Modern", "Contemporary sofas with clean wooden frames.", "sofa"),
      opt("traditional", "Traditional", "Carved wooden sofa sets in the Pakistani tradition.", "sofa-carved"),
    ],
    seo: {
      title: "Modern & Traditional Carved Wooden Sofas",
      description: "Contemporary sofas and traditional carved wooden sofa sets made to order by Al-Imran Wood Works, Lahore. Enquire on WhatsApp.",
    },
  },
  {
    slug: "dewan",
    index: "06",
    name: "Dewan",
    navLabel: "Dewan",
    intro: "The dewan: low, generous wooden seating for the drawing room.",
    hero: branded("dewan-01"),
    gallery: [branded("dewan-02"), branded("dewan-03"), branded("dewan-04"), branded("dewan-05"), branded("dewan-06"), branded("dewan-07")],
    drawing: "dewan",
    verification: "client-material",
    publication: "published",
    rangeLabel: "Range",
    subcategories: [opt("dewan", "Dewan", "Wooden dewan seating, made to order.", "dewan")],
    seo: {
      title: "Wooden Dewan",
      description: "Wooden dewan seating made to order by Al-Imran Wood Works, Lahore. Enquire on WhatsApp.",
    },
  },
  {
    slug: "study-tables",
    index: "07",
    name: "Study Tables",
    navLabel: "Study Tables",
    intro: "Study and writing tables sized to the room, the chair and the work.",
    hero: media("study-hero"),
    gallery: [media("study-2"), media("study-desk")],
    drawing: "desk",
    verification: "client-material",
    publication: "published",
    rangeLabel: "Range",
    subcategories: [opt("study-tables", "Study tables", "Made-to-measure study tables.", "desk")],
    seo: {
      title: "Wooden Study Tables",
      description: "Wooden study tables made to measure by Al-Imran Wood Works, Lahore. Enquire on WhatsApp.",
    },
  },
  {
    slug: "tables",
    index: "08",
    name: "Tables",
    navLabel: "Tables",
    intro: "Dining, centre and side tables made to the size the room needs.",
    hero: media("table-hero"),
    gallery: [media("table-2"), media("table-3")],
    drawing: "dining-table",
    verification: "public-profile",
    publication: "published",
    rangeLabel: "Range",
    subcategories: [opt("tables", "Tables", "Made-to-order tables.", "dining-table", "public-profile")],
    seo: {
      title: "Wooden Dining, Centre & Side Tables",
      description: "Wooden tables made to order by Al-Imran Wood Works, Lahore. Tell us the room and the size on WhatsApp.",
    },
  },
  {
    slug: "lcd-cabinets",
    index: "09",
    name: "LCD Cabinets",
    navLabel: "LCD Cabinets",
    intro: "LCD cabinets and TV walls that hide the cables and still read as furniture when the screen is off.",
    hero: media("lcd-hero"),
    gallery: [media("lcd-2"), media("lcd-sideboard")],
    drawing: "media-wall",
    verification: "client-material",
    publication: "published",
    rangeLabel: "Range",
    subcategories: [opt("lcd-cabinets", "LCD cabinets", "LCD cabinets and TV wall units.", "media-wall")],
    seo: {
      title: "LCD Cabinets & TV Wall Units",
      description: "Wooden LCD cabinets and TV wall units made to order by Al-Imran Wood Works, Lahore. Enquire on WhatsApp.",
    },
  },
];
