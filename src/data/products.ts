import type { CategorySlug, Product, Verification } from "@/types/catalogue";
import type { DrawingKind } from "@/components/art/drawing-kinds";
import { ASSETS, branded, representative, slot, type AssetId, type MediaRef, type TextureId } from "@/data/assets";

/**
 * PRODUCT CATALOGUE
 *
 * Integrity rules (see docs/CATALOGUE-REGISTER.md):
 *  - Model numbers are copied exactly from client material. The DM fiber range is listed in fiberModel() calls below.
 *  - Material, finish, lead time and warranty stay `null` until the business confirms them.
 *  - Door `subcategory` is the construction type; `styles` are design styles. A product only carries
 *    a facet the business has named for it — a style line has no type, and a type line has no style.
 *  - Claims seen on promotional images (waterproof, anti-termite, lifetime guarantee) live in
 *    `claimsPendingApproval` and are never rendered.
 *  - No prices, stock levels or ratings exist in this data model by design.
 */

export const DEFAULT_FINISHES = ["Natural wood tone", "Dark walnut tone", "Light oak tone", "Painted / lacquered colour", "Not sure yet — advise me"];
export const DOOR_SIZES = ["Standard single opening", "Double opening", "Custom — I will share measurements"];
export const FURNITURE_SIZES = ["I will share measurements", "Need a site visit to measure", "Not sure yet"];

export const TBC = { status: "to-be-confirmed" as const, note: "Sizes are confirmed on enquiry. Share your opening or room measurements and we will advise." };

interface Base {
  slug: string;
  name: string;
  category: CategorySlug;
  subcategory: string | null;
  styles?: string[];
  shortDescription: string;
  description: string[];
  features: string[];
  customisation: string[];
  drawing: DrawingKind;
  surface: TextureId;
  verification: Verification;
  featured?: boolean;
  material?: string | null;
  related: string[];
  seoTitle: string;
  seoDescription: string;
  sizes?: string[];
  finishes?: string[];
  askQuantity?: boolean;
  photoBrief: string;
  /** Registered media, shown as "Representative image" until Al-Imran photography is approved. */
  photos?: MediaRef[];
}

function commission(b: Base): Product {
  return {
    id: `aiw-${b.slug}`,
    slug: b.slug,
    name: b.name,
    modelNumber: null,
    kind: "commission",
    category: b.category,
    subcategory: b.subcategory,
    styles: b.styles ?? [],
    shortDescription: b.shortDescription,
    description: b.description,
    gallery: b.photos?.length ? b.photos.map((m) => (typeof m === "string" ? representative(m) : m)) : [slot(b.surface, b.drawing, b.name, b.photoBrief)],
    material: b.material ?? null,
    finish: null,
    dimensions: TBC,
    features: b.features,
    variations: [],
    customisation: b.customisation,
    leadTime: null,
    warranty: null,
    featured: b.featured ?? false,
    publication: "published",
    verification: b.verification,
    related: b.related,
    seo: { title: b.seoTitle, description: b.seoDescription },
    enquiry: {
      finishes: b.finishes ?? DEFAULT_FINISHES,
      sizes: b.sizes ?? (b.category === "doors" ? DOOR_SIZES : FURNITURE_SIZES),
      askQuantity: b.askQuantity ?? b.category === "doors",
    },
    drawing: b.drawing,
  };
}

const FIBER_CLAIMS = ["Waterproof", "Anti-termite", "Durability claims", "Lifetime guarantee"];

function fiberModel(model: string, surface: TextureId, related: string[], photos: AssetId[] = []): Product {
  const slug = `fiber-door-${model.toLowerCase()}`;
  return {
    id: `aiw-${slug}`,
    slug,
    name: "Fiber Door",
    modelNumber: model,
    kind: "model",
    category: "doors",
    subcategory: "fiber",
    styles: [],
    shortDescription: `Fiber door, model ${model}, from the Al-Imran DM range.`,
    description: [
      `${model} is one of the fiber door designs in the Al-Imran DM range, catalogued under its model number exactly as it appears in our product material. Ask for current finishes, sizes and frame options, and we will send reference photographs on WhatsApp.`,
    ],
    gallery: photos.length
      ? photos.map((id) => ASSETS[id])
      : [slot(surface, "door-outline", `Fiber door model ${model}`, `Approved catalogue photograph of fiber door ${model}, full leaf, straight-on, on a neutral background.`)],
    material: "Fiber",
    finish: null,
    dimensions: TBC,
    features: [`Catalogue model ${model}`, "Fiber door construction", "Part of the DM fiber range"],
    variations: [],
    customisation: ["Finish and colour", "Leaf size", "Frame and architrave", "Hardware"],
    leadTime: null,
    warranty: null,
    featured: true,
    publication: "published",
    verification: "client-material",
    related,
    seo: {
      title: `Fiber Door ${model}`,
      description: `Fiber door model ${model} from Al-Imran Wood Works. Ask on WhatsApp for finishes, sizes, frame options and availability.`,
    },
    enquiry: { finishes: DEFAULT_FINISHES, sizes: DOOR_SIZES, askQuantity: true },
    claimsPendingApproval: FIBER_CLAIMS,
    drawing: "door-outline",
  };
}

/** Door construction lines: one per confirmed type. */
function doorType(slug: string, type: string, name: string, line: string, photos: MediaRef[], related: string[], extra: Partial<Base> = {}): Product {
  return commission({
    slug,
    name,
    category: "doors",
    subcategory: type,
    shortDescription: line,
    description: [`${line} Tell us how many doors you need, the openings and the finish you have in mind, and we will advise on designs and options for this construction.`],
    features: [`${name.replace(/ Door$/, "")} construction`, "Interior and entrance designs on enquiry", "Made for single doors or whole projects"],
    customisation: ["Design or pattern", "Finish and colour", "Size", "Frame and hardware"],
    drawing: "door-flush",
    surface: "walnut-panel",
    verification: "client-material",
    related,
    seoTitle: `${name}s`,
    seoDescription: `${name}s from Al-Imran Wood Works, Lahore. Ask about designs, sizes and finishes on WhatsApp.`,
    photoBrief: `${name} from client material, full leaf.`,
    photos,
    ...extra,
  });
}

export const products: Product[] = [
  // 01 — Doors: styles ------------------------------------------------------------
  commission({
    slug: "double-entrance-door",
    photos: [branded("door-062"), branded("door-063"), branded("door-101")],
    name: "Double Entrance Door",
    category: "doors",
    subcategory: null,
    styles: ["double-entrance", "modern"],
    shortDescription: "A pair of tall leaves for the front of the house, proportioned to the façade.",
    description: [
      "Two leaves set the scale of the façade, so the proportions, the line of the grooves or panels, and the length of the pulls are drawn to suit your opening. Frame, architrave, hardware and finish are considered together.",
    ],
    features: ["Pair of matched leaves", "Proportioned to the opening", "Statement pull hardware"],
    customisation: ["Height and leaf width", "Surface pattern — grooves, panels or relief", "Finish and colour", "Pull handles and locks", "Frame and architrave"],
    drawing: "door-double-grooved",
    surface: "walnut-leaf",
    verification: "client-material",
    featured: true,
    related: ["geometric-pattern-door", "carved-wooden-door", "solid-wood-door"],
    seoTitle: "Double Entrance Doors — Luxury Wooden Main Doors",
    seoDescription: "Luxury double entrance doors made to the proportions of your façade by Al-Imran Wood Works. Discuss size, pattern and finish on WhatsApp.",
    photoBrief: "Luxury double entrance door from client material, full elevation.",
  }),
  commission({
    slug: "geometric-pattern-door",
    photos: [branded("door-004"), branded("door-092"), branded("door-043"), branded("door-106"), branded("door-034")],
    name: "Geometric Pattern Door",
    category: "doors",
    subcategory: null,
    styles: ["geometric", "decorative"],
    shortDescription: "Relief and groove work set out in a precise geometric rhythm.",
    description: [
      "The pattern has to land evenly on the leaf, line up across a pair and stay crisp where it meets the frame. We can develop one from a reference you like, or from a motif elsewhere in the building.",
    ],
    features: ["Geometric relief or grooves", "Pattern aligned across pairs", "Single or paired leaves"],
    customisation: ["Pattern and scale", "Depth of relief", "Finish and colour", "Hardware position"],
    drawing: "door-double-geometric",
    surface: "walnut-leaf",
    verification: "client-material",
    featured: true,
    related: ["double-entrance-door", "cnc-door", "carved-wooden-door"],
    seoTitle: "Geometric Pattern Wooden Doors",
    seoDescription: "Wooden doors with geometric relief and groove patterns by Al-Imran Wood Works. Share a reference and discuss your design on WhatsApp.",
    photoBrief: "Geometric wood-pattern door from client material.",
  }),
  commission({
    slug: "carved-wooden-door",
    photos: [branded("door-038"), branded("door-002"), branded("door-088")],
    name: "Carved Wooden Door",
    category: "doors",
    subcategory: null,
    styles: ["carved", "traditional", "decorative"],
    shortDescription: "Traditional carved leaves with ornament, depth and shadow.",
    description: [
      "Carving gives a door depth and shadow that change through the day. Tell us the style you have in mind and where the door will sit, and we will discuss the motif, its depth and the finish that shows it best.",
    ],
    features: ["Carved ornament", "Traditional or transitional styles", "Arched or square heads"],
    customisation: ["Motif and density of carving", "Arched or square head", "Finish and colour", "Hardware"],
    drawing: "door-carved",
    surface: "teak-panel",
    verification: "client-material",
    featured: true,
    related: ["traditional-panel-door", "double-entrance-door", "solid-wood-door"],
    seoTitle: "Carved Wooden Doors",
    seoDescription: "Traditional carved wooden doors by Al-Imran Wood Works. Discuss motif, size and finish for your entrance on WhatsApp.",
    photoBrief: "Carved wooden door from client material, raking light to show the relief.",
  }),
  commission({
    slug: "traditional-panel-door",
    photos: [branded("door-015"), branded("door-039"), branded("door-091"), branded("door-008")],
    name: "Traditional Panel Door",
    category: "doors",
    subcategory: null,
    styles: ["panel", "traditional"],
    shortDescription: "The classic framed-and-panelled door, balanced and timeless.",
    description: [
      "A frame of stiles and rails holds raised or flat panels, and the door looks right in almost any room. We match the panel layout to the house, from a period interior to a run of new doors along a corridor.",
    ],
    features: ["Framed-and-panelled design", "Raised or flat panels", "Interiors and entrances"],
    customisation: ["Panel layout", "Moulding profile", "Finish and colour", "Hardware"],
    drawing: "door-panel",
    surface: "oak-panel",
    verification: "client-material",
    related: ["carved-wooden-door", "solid-wood-door", "flush-door"],
    seoTitle: "Traditional Panel Doors",
    seoDescription: "Traditional framed-and-panelled wooden doors from Al-Imran Wood Works for homes and interiors. Enquire on WhatsApp.",
    photoBrief: "Traditional panel door from client material.",
  }),
  commission({
    slug: "flush-door",
    photos: [branded("door-096"), branded("door-052"), branded("door-030"), branded("door-057")],
    name: "Flush Door",
    category: "doors",
    subcategory: null,
    styles: ["flush", "modern"],
    shortDescription: "Plain, flat leaves that let a calm interior speak.",
    description: [
      "A flush door is defined by restraint: a flat face, a clean edge and a carefully placed handle. It suits modern interiors and long runs of matching doors.",
    ],
    features: ["Flat, uninterrupted face", "Consistent across many doors", "Painted, lacquered or wood-toned"],
    customisation: ["Finish and colour", "Size", "Handle and hinges", "Frame and architrave"],
    drawing: "door-flush",
    surface: "oak-panel",
    verification: "client-material",
    related: ["mdf-door", "traditional-panel-door", "double-entrance-door"],
    seoTitle: "Flush Doors",
    seoDescription: "Flush interior doors from Al-Imran Wood Works, Lahore. Ask about finishes and sizes on WhatsApp.",
    photoBrief: "Flush door from client material.",
  }),

  // 01 — Doors: types -----------------------------------------------------------------
  doorType("hdx-door", "hdx", "HDX Door", "HDX doors for interiors and entrances.", ["door-contemporary"], ["mdf-door", "hdf-door", "semi-solid-door"]),
  doorType("mdf-door", "mdf", "MDF Door", "Smooth, stable MDF doors that take paint and routing cleanly.", ["door-minimal", "door-contemporary"], ["cnc-door", "hdf-door", "flush-door"], {
    material: "MDF",
  }),
  doorType("hdf-door", "hdf", "HDF Door", "HDF doors with crisp, pressed or moulded faces.", ["door-corridor"], ["mdf-door", "hdx-door", "malaysian-ply-door"]),
  doorType("cnc-door", "cnc", "CNC Door", "Machine-routed patterns, crisp and repeatable from door to door.", [branded("door-083"), branded("door-041"), branded("door-079"), branded("door-097"), branded("door-049")], ["geometric-pattern-door", "mdf-door", "double-entrance-door"], {
    styles: ["decorative"],
    drawing: "door-cnc",
  }),
  doorType("solid-wood-door", "solid", "Solid Wood Door", "Doors made in solid timber, with the weight and presence that brings.", ["door-japanese", "door-hardware", "grain-macro"], ["semi-solid-door", "double-entrance-door", "carved-wooden-door"], {
    material: "Solid wood",
    drawing: "door-panel",
    surface: "teak-panel",
  }),
  doorType("semi-solid-door", "semi-solid", "Semi-Solid Door", "A balance of timber and engineered construction for everyday doors.", ["door-contemporary", "door-corridor"], ["solid-wood-door", "mdf-door", "malaysian-ply-door"]),
  doorType("pvc-door", "pvc", "PVC Door", "Practical PVC doors for bathrooms, kitchens and service areas.", [], ["mdf-door", "hdx-door", "flush-door"], {
    material: "PVC",
    surface: "oak-panel",
  }),
  doorType("malaysian-ply-door", "ply", "Malaysian Ply Door", "Malaysian ply doors in panelled and arched designs, wood-toned or light.", ["ply-malaysian-4", "ply-malaysian-2", "ply-malaysian-1", "ply-malaysian-3", "ply-malaysian-pair"], ["melamine-ply-door", "ash-ply-door", "semi-solid-door"], { material: "Malaysian ply", surface: "teak-panel" }),
  doorType("melamine-ply-door", "ply", "Melamine Ply Door", "Melamine-faced ply doors, from pale and mahogany tones to black.", ["ply-melamine-3", "ply-melamine-2", "ply-melamine-6", "ply-melamine-1", "ply-melamine-4", "ply-melamine-5"], ["malaysian-ply-door", "ash-ply-door", "hdf-door"], { material: "Melamine ply", surface: "walnut-panel" }),
  doorType("ash-ply-door", "ply", "Ash Ply Door", "Ash ply doors with a warm golden grain.", ["ply-ash-1", "ply-ash-2"], ["malaysian-ply-door", "melamine-ply-door", "flush-door"], { material: "Ash ply", surface: "oak-panel" }),
  fiberModel("DM-773", "teak-panel", ["fiber-door-dm-777", "fiber-door-dm-799", "fiber-door-dm-750"], ["fiber-dm-773", "fiber-dm-773-b"]),
  fiberModel("DM-777", "ebony-panel", ["fiber-door-dm-799", "fiber-door-dm-750", "fiber-door-dm-754"], ["fiber-dm-777"]),
  fiberModel("DM-799", "teak-panel", ["fiber-door-dm-750", "fiber-door-dm-754", "fiber-door-dm-757"], ["fiber-dm-799"]),
  fiberModel("DM-750", "walnut-panel", ["fiber-door-dm-754", "fiber-door-dm-757", "fiber-door-dm-753"], ["fiber-dm-750"]),
  fiberModel("DM-754", "teak-panel", ["fiber-door-dm-757", "fiber-door-dm-753", "fiber-door-dm-729"], ["fiber-dm-754"]),
  fiberModel("DM-757", "teak-panel", ["fiber-door-dm-753", "fiber-door-dm-729", "fiber-door-dm-721"], ["fiber-dm-757"]),
  fiberModel("DM-753", "walnut-panel", ["fiber-door-dm-729", "fiber-door-dm-721", "fiber-door-dm-726"], ["fiber-dm-753"]),
  fiberModel("DM-729", "walnut-panel", ["fiber-door-dm-721", "fiber-door-dm-726", "fiber-door-dm-715"], ["fiber-dm-729"]),
  fiberModel("DM-721", "walnut-panel", ["fiber-door-dm-726", "fiber-door-dm-715", "fiber-door-dm-714"], ["fiber-dm-721"]),
  fiberModel("DM-726", "teak-panel", ["fiber-door-dm-715", "fiber-door-dm-714", "fiber-door-dm-710"], ["fiber-dm-726"]),
  fiberModel("DM-715", "teak-panel", ["fiber-door-dm-714", "fiber-door-dm-710", "fiber-door-dm-707"], ["fiber-dm-715"]),
  fiberModel("DM-714", "teak-panel", ["fiber-door-dm-710", "fiber-door-dm-707", "fiber-door-dm-705"], ["fiber-dm-714"]),
  fiberModel("DM-710", "oak-panel", ["fiber-door-dm-707", "fiber-door-dm-705", "fiber-door-dm-703"], ["fiber-dm-710"]),
  fiberModel("DM-707", "walnut-panel", ["fiber-door-dm-705", "fiber-door-dm-703", "fiber-door-dm-700"], ["fiber-dm-707"]),
  fiberModel("DM-705", "oak-panel", ["fiber-door-dm-703", "fiber-door-dm-700", "fiber-door-dm-713"], ["fiber-dm-705"]),
  fiberModel("DM-703", "teak-panel", ["fiber-door-dm-700", "fiber-door-dm-713", "fiber-door-dm-776"], ["fiber-dm-703"]),
  fiberModel("DM-700", "oak-panel", ["fiber-door-dm-713", "fiber-door-dm-776", "fiber-door-dm-773"], ["fiber-dm-700"]),
  fiberModel("DM-713", "ebony-panel", ["fiber-door-dm-776", "fiber-door-dm-773", "fiber-door-dm-777"]),
  fiberModel("DM-776", "oak-panel", ["fiber-door-dm-773", "fiber-door-dm-777", "fiber-door-dm-799"]),

  // 02 — Kitchen cabinets -----------------------------------------------------------
  commission({
    slug: "modular-kitchen",
    photos: ["kitchen-hero", "kitchen-detail"],
    name: "Modular Kitchen",
    category: "kitchen-cabinets",
    subcategory: "modular",
    shortDescription: "A kitchen planned in modules, fitted to the room and the way you cook.",
    description: ["Base, wall and tall units are planned around your room, your appliances and how you work. Send a sketch or photograph of the space and we will talk through the layout."],
    features: ["Base, wall and tall units", "Layout planned to the room"],
    customisation: ["Layout", "Door style and finish", "Worktop", "Handles", "Internal storage fittings"],
    drawing: "kitchen-run",
    surface: "walnut-panel",
    verification: "client-material",
    featured: true,
    related: ["contemporary-kitchen", "kitchen-cabinetry", "fitted-wardrobe"],
    seoTitle: "Modular Kitchens",
    seoDescription: "Modular kitchens planned and made to measure by Al-Imran Wood Works, Lahore. Discuss your layout on WhatsApp.",
    photoBrief: "Modular kitchen from client material.",
  }),
  commission({
    slug: "contemporary-kitchen",
    photos: ["kitchen-island", "kitchen-hero"],
    name: "Contemporary Kitchen",
    category: "kitchen-cabinets",
    subcategory: "contemporary",
    shortDescription: "Clean-lined fronts and integrated storage for a modern home.",
    description: ["Quiet fronts, careful alignment and storage that disappears. We plan the handles, the lighting and the worktop with you."],
    features: ["Clean-lined fronts", "Integrated storage"],
    customisation: ["Front material and finish", "Handle or handleless details", "Worktop", "Lighting positions"],
    drawing: "kitchen-island",
    surface: "oak-panel",
    verification: "client-material",
    related: ["modular-kitchen", "kitchen-cabinetry", "lcd-cabinet"],
    seoTitle: "Contemporary Kitchens",
    seoDescription: "Contemporary kitchens with clean-lined cabinetry from Al-Imran Wood Works, Lahore. Enquire on WhatsApp.",
    photoBrief: "Contemporary kitchen from client material.",
  }),
  commission({
    slug: "kitchen-cabinetry",
    photos: ["kitchen-detail", "kitchen-wide"],
    name: "Kitchen Cabinets",
    category: "kitchen-cabinets",
    subcategory: "cabinetry",
    shortDescription: "Base, wall and tall cabinets, made to fit existing spaces.",
    description: ["New cabinets for a new kitchen or a refit of an existing one, sized to the walls you have."],
    features: ["Base, wall and tall cabinets", "Made to fit existing spaces"],
    customisation: ["Cabinet sizes", "Door style and finish", "Handles", "Internal fittings"],
    drawing: "kitchen-tall",
    surface: "teak-panel",
    verification: "client-material",
    related: ["modular-kitchen", "contemporary-kitchen", "fitted-wardrobe"],
    seoTitle: "Kitchen Cabinets",
    seoDescription: "Made-to-measure kitchen cabinets from Al-Imran Wood Works, Lahore. Share your measurements on WhatsApp.",
    photoBrief: "Kitchen cabinets from client material.",
  }),

  // 03 — Wardrobes ----------------------------------------------------------------------
  commission({
    slug: "fitted-wardrobe",
    photos: ["wardrobe-hero", "wardrobe-2", "wardrobe-3"],
    name: "Fitted Wardrobe",
    category: "wardrobes",
    subcategory: "fitted",
    shortDescription: "Wall-to-wall wardrobes sized to the room and planned from the inside out.",
    description: ["Hanging, folding, drawers and shoe storage are planned together, so the outside can stay calm. We start from your measurements and from what needs to go inside."],
    features: ["Planned interiors", "Sized to the wall"],
    customisation: ["Door style — hinged or sliding (on enquiry)", "Finish", "Interior layout", "Handles"],
    drawing: "wardrobe-hinged",
    surface: "oak-panel",
    verification: "client-material",
    featured: true,
    related: ["dressing-storage-system", "wooden-bed", "kitchen-cabinetry"],
    seoTitle: "Fitted Wardrobes",
    seoDescription: "Fitted wardrobes made to measure by Al-Imran Wood Works, Lahore. Share your wall measurements on WhatsApp.",
    photoBrief: "Fitted wardrobe from client material.",
  }),
  commission({
    slug: "dressing-storage-system",
    photos: ["wardrobe-dressing", "wardrobe-4"],
    name: "Dressing & Storage",
    category: "wardrobes",
    subcategory: "dressing",
    shortDescription: "Dressing areas combining hanging, shelving and drawers.",
    description: ["A dressing area planned from what you own: long and short hanging, shelves, drawers and a place to sit."],
    features: ["Hanging, shelving and drawers combined", "Planned from your storage needs"],
    customisation: ["Layout", "Finish", "Drawer and shelf configuration", "Lighting (on enquiry)"],
    drawing: "walk-in",
    surface: "walnut-panel",
    verification: "client-material",
    related: ["fitted-wardrobe", "bedroom-furniture-set", "wooden-bed"],
    seoTitle: "Dressing Rooms & Storage",
    seoDescription: "Dressing areas and storage systems made to measure by Al-Imran Wood Works, Lahore. Enquire on WhatsApp.",
    photoBrief: "Dressing area from client material.",
  }),

  // 04 — Beds ---------------------------------------------------------------------------
  commission({
    slug: "wooden-bed",
    photos: [branded("bed-01"), branded("bed-02"), branded("bed-03"), branded("bed-04")],
    name: "Wooden Bed",
    category: "beds",
    subcategory: "beds",
    shortDescription: "A made-to-measure wooden bed, with the headboard drawn for your wall.",
    description: ["We think about the headboard and the wall behind it, the height of the frame and the bedside surfaces. Tell us the mattress size and the room."],
    features: ["Made to your mattress size", "Headboard designed for the room"],
    customisation: ["Bed size", "Headboard design", "Finish", "Storage (on enquiry)"],
    drawing: "bed",
    surface: "walnut-panel",
    verification: "client-material",
    featured: true,
    related: ["bedroom-furniture-set", "fitted-wardrobe", "study-table"],
    seoTitle: "Wooden Beds",
    seoDescription: "Made-to-measure wooden beds from Al-Imran Wood Works, Lahore. Enquire on WhatsApp.",
    photoBrief: "Wooden bed from client material.",
  }),
  commission({
    slug: "bedroom-furniture-set",
    photos: [branded("bed-05"), branded("bed-06"), branded("bed-07"), branded("bed-08"), branded("bed-09")],
    name: "Bedroom Set",
    category: "beds",
    subcategory: "bedroom-sets",
    shortDescription: "A bed with matching bedroom pieces, designed as one room.",
    description: ["The bed, side tables and dressing pieces made together, so the room reads as one. Pieces can match a wardrobe we are making for the same room."],
    features: ["Designed as a coordinated set", "Matched to the room's joinery"],
    customisation: ["Bed size", "Headboard design", "Finish", "Matching pieces"],
    drawing: "bed",
    surface: "teak-panel",
    verification: "client-material",
    related: ["wooden-bed", "dressing-storage-system", "fitted-wardrobe"],
    seoTitle: "Bedroom Sets",
    seoDescription: "Wooden bedroom sets made to order by Al-Imran Wood Works, Lahore. Enquire on WhatsApp.",
    photoBrief: "Bedroom set from client material.",
  }),

  // 05 — Sofas --------------------------------------------------------------------------
  commission({
    slug: "modern-sofa",
    photos: ["sofa-modern", "sofa-modern-2"],
    name: "Modern Sofa",
    category: "sofas",
    subcategory: "modern",
    shortDescription: "A contemporary sofa with a clean wooden frame, made to your room.",
    description: ["Low, generous and quiet in line. Tell us the wall length, the number of seats and the upholstery you like, and we will advise."],
    features: ["Made to the room", "Wooden frame", "Seat count and arm style on enquiry"],
    customisation: ["Length and seat count", "Frame finish", "Upholstery", "Cushion style"],
    drawing: "sofa",
    surface: "oak-panel",
    verification: "client-material",
    featured: true,
    related: ["traditional-carved-sofa-set", "wooden-dewan", "made-to-order-table"],
    seoTitle: "Modern Sofas",
    seoDescription: "Contemporary sofas made to order by Al-Imran Wood Works, Lahore. Enquire on WhatsApp.",
    photoBrief: "Modern sofa from client material.",
    askQuantity: false,
  }),
  commission({
    slug: "traditional-carved-sofa-set",
    photos: [branded("sofa-01"), branded("sofa-02"), "sofa-traditional"],
    name: "Traditional Carved Sofa Set",
    category: "sofas",
    subcategory: "traditional",
    shortDescription: "A carved wooden sofa set in the Pakistani tradition, for the formal drawing room.",
    description: ["Carved frames with depth and ornament, upholstered seats and matching pieces. Share a reference of the carving style you like and the size of the room."],
    features: ["Carved wooden frame", "Sofa set with matching pieces on enquiry"],
    customisation: ["Carving style and density", "Seat configuration", "Wood finish", "Upholstery"],
    drawing: "sofa-carved",
    surface: "walnut-panel",
    verification: "client-material",
    featured: true,
    related: ["modern-sofa", "wooden-dewan", "carved-wooden-door"],
    seoTitle: "Traditional Carved Wooden Sofa Sets",
    seoDescription: "Traditional carved wooden sofa sets made to order by Al-Imran Wood Works, Lahore. Enquire on WhatsApp.",
    photoBrief: "Traditional carved sofa set from client material.",
    askQuantity: false,
  }),

  // 06 — Dewan --------------------------------------------------------------------------
  commission({
    slug: "wooden-dewan",
    photos: [branded("dewan-01"), branded("dewan-02"), branded("dewan-03"), branded("dewan-04"), branded("dewan-05"), branded("dewan-06"), branded("dewan-07")],
    name: "Wooden Dewan",
    category: "dewan",
    subcategory: "dewan",
    shortDescription: "Low, generous wooden seating for the drawing room.",
    description: ["A dewan made to the length of your wall, plain or carved, with cushions to suit. Tell us the room and the style you have in mind."],
    features: ["Made to the length of the wall", "Plain or carved frame on enquiry"],
    customisation: ["Length", "Frame design", "Wood finish", "Cushions"],
    drawing: "dewan",
    surface: "teak-panel",
    verification: "client-material",
    featured: true,
    related: ["traditional-carved-sofa-set", "modern-sofa", "made-to-order-table"],
    seoTitle: "Wooden Dewan",
    seoDescription: "Wooden dewan seating made to order by Al-Imran Wood Works, Lahore. Enquire on WhatsApp.",
    photoBrief: "Dewan from client material.",
    askQuantity: false,
  }),

  // 07 — Study tables ---------------------------------------------------------------------
  commission({
    slug: "study-table",
    photos: ["study-hero", "study-2", "study-desk"],
    name: "Study Table",
    category: "study-tables",
    subcategory: "study-tables",
    shortDescription: "A study table sized to the room, the chair and the work.",
    description: ["Width, depth, drawers and shelves planned around who uses it and what they do: homework, a laptop, or drawings."],
    features: ["Made to size", "Drawers and shelving on enquiry"],
    customisation: ["Size", "Drawers and storage", "Finish", "Matching shelves"],
    drawing: "desk",
    surface: "oak-panel",
    verification: "client-material",
    featured: true,
    related: ["made-to-order-table", "wooden-bed", "fitted-wardrobe"],
    seoTitle: "Wooden Study Tables",
    seoDescription: "Wooden study tables made to measure by Al-Imran Wood Works, Lahore. Enquire on WhatsApp.",
    photoBrief: "Study table from client material.",
    askQuantity: false,
  }),

  // 08 — Tables ---------------------------------------------------------------------------
  commission({
    slug: "made-to-order-table",
    photos: ["table-hero", "table-2", "table-3"],
    name: "Wooden Table",
    category: "tables",
    subcategory: "tables",
    shortDescription: "Dining, centre and side tables made to the size the room needs.",
    description: ["Tell us the room, the number of people and the shape you like. Top, legs and finish are drawn to suit."],
    features: ["Made to size", "Dining, centre or side formats"],
    customisation: ["Format — dining, centre or side", "Size and shape", "Top and leg design", "Finish"],
    drawing: "dining-table",
    surface: "walnut-panel",
    verification: "public-profile",
    featured: true,
    related: ["study-table", "modern-sofa", "lcd-cabinet"],
    seoTitle: "Wooden Tables",
    seoDescription: "Wooden dining, centre and side tables made to order by Al-Imran Wood Works, Lahore. Enquire on WhatsApp.",
    photoBrief: "Wooden table from client material.",
    askQuantity: false,
  }),

  // 09 — LCD cabinets ---------------------------------------------------------------------
  commission({
    slug: "lcd-cabinet",
    photos: ["lcd-hero", "lcd-2", "lcd-sideboard"],
    name: "LCD Cabinet",
    category: "lcd-cabinets",
    subcategory: "lcd-cabinets",
    shortDescription: "An LCD cabinet or TV wall that frames the screen and hides the cables.",
    description: ["Screen size, equipment, speakers and storage are planned first, so the cabinet still reads as furniture when the screen is off."],
    features: ["Integrated screen framing", "Concealed storage and cable routes"],
    customisation: ["Wall layout", "Panel or slatted finish", "Cabinet configuration", "Lighting (on enquiry)"],
    drawing: "media-wall",
    surface: "ebony-panel",
    verification: "client-material",
    featured: true,
    related: ["made-to-order-table", "modern-sofa", "contemporary-kitchen"],
    seoTitle: "LCD Cabinets & TV Wall Units",
    seoDescription: "Wooden LCD cabinets and TV wall units made to order by Al-Imran Wood Works, Lahore. Enquire on WhatsApp.",
    photoBrief: "LCD cabinet from client material.",
    askQuantity: false,
  }),
];
