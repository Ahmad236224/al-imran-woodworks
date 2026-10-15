import type { CategorySlug, Product, Verification } from "@/types/catalogue";
import type { DrawingKind } from "@/components/art/drawing-kinds";
import { slot, stock, type TextureId } from "@/data/assets";
import type { StockPhotoId } from "@/data/stock-photos";

/**
 * PRODUCT CATALOGUE
 *
 * Integrity rules (see docs/CATALOGUE-REGISTER.md):
 *  - Model numbers are copied exactly from client material. Only DM-713, DM-721, DM-773, DM-776 are known.
 *  - Material, finish, lead time and warranty stay `null` until the business confirms them.
 *  - Claims seen on promotional images (waterproof, anti-termite, lifetime guarantee) live in
 *    `claimsPendingApproval` and are never rendered.
 *  - No prices, stock levels or ratings exist in this data model by design.
 */

const DEFAULT_FINISHES = ["Natural wood tone", "Dark walnut tone", "Light oak tone", "Painted / lacquered colour", "Not sure yet — advise me"];
const DOOR_SIZES = ["Standard single opening", "Double opening", "Custom — I will share measurements"];
const FURNITURE_SIZES = ["I will share measurements", "Need a site visit to measure", "Not sure yet"];

const TBC = { status: "to-be-confirmed" as const, note: "Sizes are confirmed on enquiry. Share your opening or room measurements and we will advise." };

interface Base {
  slug: string;
  name: string;
  category: CategorySlug;
  subcategory: string;
  shortDescription: string;
  description: string[];
  features: string[];
  customisation: string[];
  drawing: DrawingKind;
  surface: TextureId;
  verification: Verification;
  featured?: boolean;
  material?: string | null;
  finish?: string | null;
  variations?: string[];
  related?: string[];
  seoTitle: string;
  seoDescription: string;
  sizes?: string[];
  finishes?: string[];
  askQuantity?: boolean;
  photoBrief: string;
  /** Licensed stock photographs shown as "Representative image" until Al-Imran photography is approved. */
  photos?: StockPhotoId[];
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
    shortDescription: b.shortDescription,
    description: b.description,
    gallery: b.photos?.length
      ? b.photos.map((id) => stock(id, { representative: true, surface: b.surface }))
      : [
      slot(b.surface, b.drawing, b.name, b.photoBrief),
      slot(b.surface === "ebony-panel" ? "walnut-panel" : "ebony-panel", b.drawing, `${b.name} — detail`, `Close detail of the same piece: grain, edge, joint or hardware. Portrait 4:5.`),
      ],
    material: b.material ?? null,
    finish: b.finish ?? null,
    dimensions: TBC,
    features: b.features,
    variations: b.variations ?? [],
    customisation: b.customisation,
    leadTime: null,
    warranty: null,
    featured: b.featured ?? false,
    publication: "published",
    verification: b.verification,
    related: b.related ?? [],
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

function fiberModel(model: string, surface: TextureId, related: string[]): Product {
  const slug = `fiber-door-${model.toLowerCase()}`;
  return {
    id: `aiw-${slug}`,
    slug,
    name: "Fiber Door",
    modelNumber: model,
    kind: "model",
    category: "doors",
    subcategory: "fiber",
    shortDescription: `Fiber door, model ${model}, from the Al-Imran DM catalogue range.`,
    description: [
      `${model} is one of the fiber door designs in the Al-Imran DM range, catalogued under its model number exactly as it appears in our product material.`,
      "Fiber doors are a practical choice for interior openings and busy households. Ask us for the current finishes, sizes and frame options for this model, and we will send reference photographs on WhatsApp.",
    ],
    gallery: [slot(surface, "door-outline", `Fiber door model ${model}`, `Approved catalogue photograph of fiber door ${model}, full leaf, straight-on, on a neutral background.`)],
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

export const products: Product[] = [
  // A — Doors ------------------------------------------------------------------
  commission({
    slug: "double-entrance-door",
    photos: ["door-modern-double","hero-entrance-portrait","door-detail-hardware"],
    name: "Double Entrance Door",
    category: "doors",
    subcategory: "entrance",
    shortDescription: "A pair of tall leaves for the front of the house, proportioned to the façade.",
    description: [
      "The double entrance door is the most architectural thing we make. Two leaves set the scale of the façade, so the proportions, the line of the grooves or panels, and the length of the pull handles are drawn to suit your opening.",
      "We look at the whole threshold together: frame, architrave, hardware and finish. That way the door belongs to the building rather than looking added on.",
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
    photoBrief: "Luxury modern double entrance door from client material, full elevation.",
  }),
  commission({
    slug: "geometric-pattern-door",
    photos: ["door-heritage-geometric","door-geometric"],
    name: "Geometric Pattern Door",
    category: "doors",
    subcategory: "geometric",
    shortDescription: "Relief and groove work set out in a precise geometric rhythm.",
    description: [
      "Geometric doors depend on the setting-out. The pattern has to land evenly on the leaf, line up across a pair, and stay crisp where it meets the frame.",
      "We can develop a pattern from a reference you like, or from a motif elsewhere in the building, such as a screen, a floor or a window.",
    ],
    features: ["Geometric relief or grooves", "Pattern aligned across pairs", "Single or paired leaves on request"],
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
    photos: ["door-carved-traditional","door-carved-arched","door-detail-handle"],
    name: "Carved Wooden Door",
    category: "doors",
    subcategory: "carved",
    shortDescription: "Traditional carved leaves with ornament, depth and shadow.",
    description: [
      "Carving gives a door depth and shadow that change through the day. Carved doors suit traditional houses, and they can also be the one ornamental moment in an otherwise quiet modern façade.",
      "Tell us the style you have in mind and where the door will sit. We will discuss the motif, how deep it should be, and the finish that will show it best.",
    ],
    features: ["Carved ornament", "Panelled construction", "Traditional or transitional styles"],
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
    photos: ["door-panel-interior","door-detail-handle"],
    name: "Traditional Panel Door",
    category: "doors",
    subcategory: "panel",
    shortDescription: "The classic framed-and-panelled door, balanced and timeless.",
    description: [
      "The panel door has lasted because its proportions work. A frame of stiles and rails holds raised or flat panels, and the door looks right in almost any room.",
      "We match the number and layout of the panels to the house, whether that means a period interior or a run of new doors along a corridor.",
    ],
    features: ["Framed-and-panelled design", "Raised or flat panels", "Suited to interiors and entrances"],
    customisation: ["Panel layout", "Moulding profile", "Finish and colour", "Hardware"],
    drawing: "door-panel",
    surface: "oak-panel",
    verification: "client-material",
    related: ["carved-wooden-door", "solid-wood-door", "mdf-door"],
    seoTitle: "Traditional Panel Doors",
    seoDescription: "Traditional framed-and-panelled wooden doors from Al-Imran Wood Works for homes and interiors. Enquire on WhatsApp.",
    photoBrief: "Traditional panel door from client material.",
  }),
  commission({
    slug: "cnc-door",
    photos: ["door-geometric","door-heritage-geometric"],
    name: "CNC Door",
    category: "doors",
    subcategory: "cnc",
    shortDescription: "Machine-routed patterns, crisp and repeatable from door to door.",
    description: [
      "CNC routing cuts a pattern into the door face accurately and repeatably, so every door on a project carries exactly the same design.",
      "Choose from existing patterns or bring a reference. We will talk through what translates well into a routed surface.",
    ],
    features: ["CNC-routed surface pattern", "Consistent across multiple doors"],
    customisation: ["Pattern", "Finish and colour", "Size", "Hardware"],
    drawing: "door-cnc",
    surface: "walnut-panel",
    verification: "public-profile",
    related: ["geometric-pattern-door", "mdf-door", "double-entrance-door"],
    seoTitle: "CNC Doors — Routed Pattern Doors",
    seoDescription: "CNC doors with routed surface patterns from Al-Imran Wood Works. Ask about patterns, sizes and finishes on WhatsApp.",
    photoBrief: "CNC-routed door from client material, close enough to read the pattern.",
  }),
  commission({
    slug: "solid-wood-door",
    photos: ["door-japanese-entrance","door-detail-hardware","wood-grain-macro"],
    name: "Solid Wood Door",
    category: "doors",
    subcategory: "solid-wood",
    shortDescription: "Doors made in solid timber, with the weight and presence that brings.",
    description: [
      "A solid wood door has a presence you can feel when you open it. Choosing the timber, the design and the finish together is the most important conversation we will have.",
      "Ask us about the timbers currently available and how each suits your location and design.",
    ],
    features: ["Solid timber construction", "Entrance and interior use"],
    customisation: ["Timber species (confirmed per commission)", "Design", "Finish", "Hardware"],
    material: "Solid wood",
    drawing: "door-panel",
    surface: "teak-panel",
    verification: "public-profile",
    related: ["semi-solid-door", "double-entrance-door", "carved-wooden-door"],
    seoTitle: "Solid Wood Doors",
    seoDescription: "Solid wood doors for entrances and interiors by Al-Imran Wood Works. Discuss timber, design and finish on WhatsApp.",
    photoBrief: "Solid wood door from client material, showing grain.",
  }),
  commission({
    slug: "semi-solid-door",
    photos: ["door-contemporary-single","door-arched-corridor"],
    name: "Semi-Solid Door",
    category: "doors",
    subcategory: "semi-solid",
    shortDescription: "A balance of timber and engineered construction for everyday doors.",
    description: [
      "Semi-solid doors combine timber with engineered materials. They are a considered middle ground between the cost of solid wood and the look you want.",
      "We will explain the construction options for your project and what each means for the finish.",
    ],
    features: ["Timber and engineered construction", "Suited to interiors"],
    customisation: ["Design", "Finish and colour", "Size", "Hardware"],
    drawing: "door-flush",
    surface: "walnut-panel",
    verification: "public-profile",
    related: ["solid-wood-door", "mdf-door", "traditional-panel-door"],
    seoTitle: "Semi-Solid Wooden Doors",
    seoDescription: "Semi-solid wooden doors from Al-Imran Wood Works. Ask about construction, sizes and finishes on WhatsApp.",
    photoBrief: "Semi-solid door from client material.",
  }),
  commission({
    slug: "mdf-door",
    photos: ["door-minimal-shadow","door-contemporary-single"],
    name: "MDF Door",
    category: "doors",
    subcategory: "mdf",
    shortDescription: "Smooth, stable MDF doors, ideal for painted and routed designs.",
    description: [
      "MDF is dimensionally stable and takes paint and routing cleanly. That makes it a natural choice for modern interior doors with smooth faces or shallow patterns.",
      "Tell us how many doors you need and the finish you prefer, and we will advise on the options.",
    ],
    features: ["MDF construction", "Smooth faces for paint or lacquer", "Suited to routed designs"],
    customisation: ["Design or routed pattern", "Paint / lacquer colour", "Size", "Hardware"],
    material: "MDF",
    drawing: "door-flush",
    surface: "oak-panel",
    verification: "public-profile",
    related: ["cnc-door", "melamine-door", "laminated-door"],
    seoTitle: "MDF Doors",
    seoDescription: "MDF doors for modern interiors from Al-Imran Wood Works — painted, lacquered or routed. Enquire on WhatsApp.",
    photoBrief: "MDF door from client material.",
  }),
  commission({
    slug: "melamine-door",
    photos: ["door-arched-corridor","door-minimal-shadow"],
    name: "Melamine Door",
    category: "doors",
    subcategory: "melamine",
    shortDescription: "Hard-wearing melamine-faced doors for busy interiors.",
    description: [
      "Melamine surfaces are easy to clean and consistent in colour, which suits busy households, rental properties and commercial interiors.",
      "Ask for the current range of colours and wood-grain effects.",
    ],
    features: ["Melamine-faced surface", "Easy-care finish"],
    customisation: ["Colour or grain effect", "Size", "Hardware"],
    finish: "Melamine",
    drawing: "door-flush",
    surface: "walnut-panel",
    verification: "client-material",
    related: ["laminated-door", "mdf-door", "pvc-door"],
    seoTitle: "Melamine Doors",
    seoDescription: "Hard-wearing melamine doors from Al-Imran Wood Works. Ask for colours, sizes and availability on WhatsApp.",
    photoBrief: "Melamine door from client material.",
  }),
  commission({
    slug: "laminated-door",
    photos: ["door-contemporary-single","door-minimal-shadow"],
    name: "Laminated Door",
    category: "doors",
    subcategory: "laminated",
    shortDescription: "Laminate-finished doors in a wide range of colours and grains.",
    description: [
      "Laminate gives a durable, uniform surface in a wide choice of solid colours and wood-grain effects, so you can match doors to kitchen or wardrobe fronts.",
      "Share a photograph of your interior and we will help you choose a laminate that suits it.",
    ],
    features: ["Laminate surface", "Wide colour and grain choice"],
    customisation: ["Laminate colour or grain", "Size", "Hardware"],
    finish: "Laminate",
    drawing: "door-glass",
    surface: "teak-panel",
    verification: "client-material",
    related: ["melamine-door", "mdf-door", "pvc-door"],
    seoTitle: "Laminated Doors",
    seoDescription: "Laminated doors in a range of colours and grains from Al-Imran Wood Works. Enquire on WhatsApp.",
    photoBrief: "Laminated door from client material.",
  }),
  commission({
    slug: "pvc-door",
    name: "PVC Door",
    category: "doors",
    subcategory: "pvc",
    shortDescription: "Practical PVC doors for bathrooms, kitchens and service areas.",
    description: [
      "PVC doors are a practical option for bathrooms, kitchens and service areas, where a simple, easy-to-clean door is what the space needs.",
      "Ask us for the designs and colours currently available.",
    ],
    features: ["PVC construction", "Suited to bathrooms and service areas"],
    customisation: ["Design", "Colour", "Size"],
    material: "PVC",
    drawing: "door-flush",
    surface: "oak-panel",
    verification: "public-profile",
    related: ["melamine-door", "laminated-door", "mdf-door"],
    seoTitle: "PVC Doors",
    seoDescription: "PVC doors for bathrooms, kitchens and service areas from Al-Imran Wood Works. Ask for designs and sizes on WhatsApp.",
    photoBrief: "PVC door from client material.",
  }),
  fiberModel("DM-713", "ebony-panel", ["fiber-door-dm-721", "fiber-door-dm-773", "fiber-door-dm-776"]),
  fiberModel("DM-721", "walnut-panel", ["fiber-door-dm-713", "fiber-door-dm-773", "fiber-door-dm-776"]),
  fiberModel("DM-773", "teak-panel", ["fiber-door-dm-776", "fiber-door-dm-713", "fiber-door-dm-721"]),
  fiberModel("DM-776", "oak-panel", ["fiber-door-dm-773", "fiber-door-dm-721", "fiber-door-dm-713"]),

  // B — Kitchens --------------------------------------------------------------------
  commission({
    slug: "modular-kitchen",
    photos: ["kitchen-wood-modern","kitchen-cabinetry-detail"],
    name: "Modular Kitchen",
    category: "kitchens",
    subcategory: "modular",
    shortDescription: "A kitchen planned in modules, arranged around how you cook.",
    description: [
      "A modular kitchen is planned as a set of units — base, wall and tall — arranged to suit your room and the way you work. It is an efficient way to get a well-organised kitchen.",
      "Share your room dimensions, the positions of windows, plumbing and gas, and how you use the kitchen. We will propose a layout to discuss.",
    ],
    features: ["Base, wall and tall units", "Layout planned to the room"],
    customisation: ["Layout", "Door style and finish", "Worktop", "Handles", "Internal storage fittings"],
    drawing: "kitchen-run",
    surface: "oak-panel",
    verification: "client-material",
    featured: true,
    related: ["contemporary-kitchen", "kitchen-cabinetry", "fitted-wardrobe"],
    seoTitle: "Modular Kitchens",
    seoDescription: "Modular kitchens planned to your room by Al-Imran Wood Works. Send your dimensions and discuss the layout on WhatsApp.",
    photoBrief: "Modular kitchen from client material, wide shot.",
  }),
  commission({
    slug: "contemporary-kitchen",
    photos: ["kitchen-island","kitchen-wood-modern"],
    name: "Contemporary Kitchen",
    category: "kitchens",
    subcategory: "contemporary",
    shortDescription: "Clean lines, calm surfaces and storage that disappears.",
    description: [
      "Contemporary kitchens rely on restraint: long, unbroken lines, quiet handles or none at all, and storage planned so the worktops stay clear.",
      "We work through the details with you, from shadow gaps and panel alignment to the junction with the ceiling.",
    ],
    features: ["Clean-lined fronts", "Integrated storage"],
    customisation: ["Front material and finish", "Handle or handleless details", "Worktop", "Lighting positions"],
    drawing: "kitchen-island",
    surface: "walnut-panel",
    verification: "client-material",
    featured: true,
    related: ["modular-kitchen", "kitchen-cabinetry", "tv-cabinet-media-wall"],
    seoTitle: "Contemporary Kitchens",
    seoDescription: "Contemporary kitchens with clean lines and integrated storage by Al-Imran Wood Works. Discuss your kitchen on WhatsApp.",
    photoBrief: "Contemporary kitchen from client material.",
  }),
  commission({
    slug: "kitchen-cabinetry",
    photos: ["kitchen-cabinetry-detail","editorial-2"],
    name: "Kitchen Cabinetry",
    category: "kitchens",
    subcategory: "cabinetry",
    shortDescription: "Base, wall and tall cabinets made to fit your kitchen.",
    description: [
      "Sometimes a kitchen needs new cabinetry rather than a complete redesign: replacement fronts, a new run of wall units, or tall storage alongside the appliances.",
      "Send photographs and measurements of the space and we will advise on what will work.",
    ],
    features: ["Base, wall and tall cabinets", "Made to fit existing spaces"],
    customisation: ["Cabinet sizes", "Door style and finish", "Handles", "Internal fittings"],
    drawing: "kitchen-tall",
    surface: "teak-panel",
    verification: "client-material",
    related: ["modular-kitchen", "contemporary-kitchen", "dressing-storage-system"],
    seoTitle: "Kitchen Cabinets",
    seoDescription: "Kitchen cabinets made to fit your space by Al-Imran Wood Works. Share measurements and photographs on WhatsApp.",
    photoBrief: "Kitchen cabinetry from client material.",
  }),

  // C — Wardrobes -----------------------------------------------------------------------
  commission({
    slug: "fitted-wardrobe",
    photos: ["wardrobe-built-in","dressing-room"],
    name: "Wardrobe",
    category: "wardrobes",
    subcategory: "wardrobes",
    shortDescription: "Wardrobes made to fit the wall, with interiors planned around what you keep.",
    description: [
      "A wardrobe is judged by two things: how calm it looks closed, and how well it works open. We plan both, from the door style and handles to the hanging, shelving and drawers inside.",
      "Tell us the wall size and ceiling height, and roughly how much hanging, folding and drawer space you need.",
    ],
    features: ["Planned interiors", "Sized to the wall"],
    customisation: ["Door style — hinged or sliding (on enquiry)", "Finish", "Interior layout", "Handles"],
    drawing: "wardrobe-hinged",
    surface: "teak-panel",
    verification: "client-material",
    featured: true,
    related: ["dressing-storage-system", "bedroom-furniture-set", "kitchen-cabinetry"],
    seoTitle: "Custom Wardrobes",
    seoDescription: "Custom wardrobes made to fit your wall, with planned interiors, by Al-Imran Wood Works. Discuss your wardrobe on WhatsApp.",
    photoBrief: "Wardrobe from client material, straight-on, doors closed — plus one shot open.",
  }),
  commission({
    slug: "dressing-storage-system",
    photos: ["dressing-room","wardrobe-built-in"],
    name: "Dressing & Storage System",
    category: "wardrobes",
    subcategory: "dressing-storage",
    shortDescription: "Dressing areas and storage interiors with a place for everything.",
    description: [
      "Dressing areas and storage systems combine hanging, shelving, drawers and display, arranged so you can see and reach everything you own.",
      "We start from an inventory of what needs to be stored and from the shape of the room.",
    ],
    features: ["Hanging, shelving and drawers combined", "Planned from your storage needs"],
    customisation: ["Layout", "Finish", "Drawer and shelf configuration", "Lighting (on enquiry)"],
    drawing: "walk-in",
    surface: "walnut-panel",
    verification: "client-material",
    related: ["fitted-wardrobe", "bedroom-furniture-set", "kitchen-cabinetry"],
    seoTitle: "Dressing Rooms & Storage Systems",
    seoDescription: "Dressing areas and storage systems planned around what you keep, by Al-Imran Wood Works. Enquire on WhatsApp.",
    photoBrief: "Dressing/storage system from client material.",
  }),

  // D — Bedroom ---------------------------------------------------------------------------
  commission({
    slug: "bedroom-furniture-set",
    photos: ["bedroom-wood-headboard","bedroom-calm"],
    name: "Bedroom Furniture",
    category: "bedroom",
    subcategory: "bedroom-sets",
    shortDescription: "A bed and the pieces around it, designed as one calm room.",
    description: [
      "We design bedroom furniture as a set: the bed, the bedside surfaces and the storage, in one consistent language of material and detail.",
      "Pieces can be matched to a wardrobe or wall panelling in the same room.",
    ],
    features: ["Designed as a coordinated set", "Matched to the room's joinery"],
    customisation: ["Bed size", "Headboard design", "Finish", "Matching pieces"],
    drawing: "bed",
    surface: "walnut-panel",
    verification: "client-material",
    featured: true,
    related: ["fitted-wardrobe", "dressing-storage-system", "decorative-wall-installation"],
    seoTitle: "Bedroom Furniture",
    seoDescription: "Bedroom furniture designed as one coordinated room by Al-Imran Wood Works. Discuss your bedroom on WhatsApp.",
    photoBrief: "Bedroom furniture from client material.",
    askQuantity: false,
  }),

  // E — Living ----------------------------------------------------------------------------------
  commission({
    slug: "tv-cabinet-media-wall",
    photos: ["media-wall","sideboard-furniture"],
    name: "TV Cabinet & Media Wall",
    category: "living",
    subcategory: "media",
    shortDescription: "A media wall that frames the screen and hides the clutter.",
    description: [
      "A media wall frames the television, hides cables and equipment, and still looks like considered joinery when the screen is off.",
      "Tell us the screen size, the wall dimensions and what needs storing: consoles, speakers, books or display pieces.",
    ],
    features: ["Integrated screen framing", "Concealed storage and cable routes"],
    customisation: ["Wall layout", "Panel or slatted finish", "Cabinet configuration", "Lighting (on enquiry)"],
    drawing: "media-wall",
    surface: "ebony-panel",
    verification: "client-material",
    featured: true,
    related: ["custom-furniture-commission", "decorative-wall-installation", "made-to-order-table"],
    seoTitle: "TV Cabinets & Media Walls",
    seoDescription: "TV cabinets and media walls with concealed storage by Al-Imran Wood Works. Share your wall size on WhatsApp.",
    photoBrief: "TV cabinet / media wall from client material.",
  }),
  commission({
    slug: "made-to-order-table",
    photos: ["dining-table-wood","editorial-3"],
    name: "Made-to-Order Table",
    category: "living",
    subcategory: "tables",
    shortDescription: "Dining, coffee and console tables made to the size the room needs.",
    description: [
      "We make tables to the size and shape the room needs. That means the right length for the number of people who sit at it, and a height that suits the chairs you already have.",
      "Tell us where it will stand and how it will be used.",
    ],
    features: ["Made to size", "Dining, coffee or console formats on enquiry"],
    customisation: ["Size and shape", "Top and leg design", "Finish"],
    drawing: "dining-table",
    surface: "teak-panel",
    verification: "public-profile",
    related: ["custom-furniture-commission", "tv-cabinet-media-wall", "bedroom-furniture-set"],
    seoTitle: "Custom Wooden Tables",
    seoDescription: "Custom wooden tables made to size by Al-Imran Wood Works. Discuss size, design and finish on WhatsApp.",
    photoBrief: "Table from client material.",
  }),
  commission({
    slug: "custom-furniture-commission",
    photos: ["sideboard-furniture","editorial-1","editorial-4"],
    name: "Custom Furniture",
    category: "living",
    subcategory: "custom-furniture",
    shortDescription: "One-off pieces made to your brief.",
    description: [
      "Some pieces have to be made for one particular room: a sideboard for an awkward alcove, a cabinet to match existing joinery, or a piece drawn from a reference photograph.",
      "Send us the reference, the space and what the piece needs to do.",
    ],
    features: ["Made to brief", "Matched to your interior"],
    customisation: ["Design", "Size", "Finish", "Hardware"],
    drawing: "sideboard",
    surface: "walnut-panel",
    verification: "client-material",
    related: ["made-to-order-table", "tv-cabinet-media-wall", "bedroom-furniture-set"],
    seoTitle: "Custom Furniture Made to Order",
    seoDescription: "Custom furniture made to your brief by Al-Imran Wood Works. Send a reference and discuss it on WhatsApp.",
    photoBrief: "Custom furniture piece from client material.",
    askQuantity: false,
  }),

  // F — Interiors ------------------------------------------------------------------------------------
  commission({
    slug: "decorative-wall-installation",
    photos: ["wall-panelling","bedroom-calm"],
    name: "Decorative Wall Installation",
    category: "interiors",
    subcategory: "feature-walls",
    shortDescription: "Feature walls and panelling that give a room its character.",
    description: [
      "A panelled or feature wall can change a whole room. It brings warmth, rhythm and texture, and it can hide doors, storage or services.",
      "We plan the setting-out with you so panels, grooves and openings line up with the room's architecture.",
    ],
    features: ["Feature walls and panelling", "Setting-out aligned to the room"],
    customisation: ["Panel or slat pattern", "Finish", "Integrated lighting or storage (on enquiry)"],
    drawing: "wall-cladding",
    surface: "teak-panel",
    verification: "client-material",
    featured: true,
    related: ["interior-woodwork", "tv-cabinet-media-wall", "bedroom-furniture-set"],
    seoTitle: "Decorative Wall Panelling & Feature Walls",
    seoDescription: "Decorative wooden wall installations and feature walls by Al-Imran Wood Works. Discuss your interior on WhatsApp.",
    photoBrief: "Decorative wall installation from client material.",
    askQuantity: false,
  }),
  commission({
    slug: "interior-woodwork",
    photos: ["interior-wood-ceiling-or-joinery","staircase-wood","joinery-detail"],
    name: "Interior Woodwork",
    category: "interiors",
    subcategory: "interior-woodwork",
    shortDescription: "Site-specific joinery that ties an interior together.",
    description: [
      "Interior woodwork covers the joinery that belongs to one building: built-in pieces, panelling and details planned with the architect, designer or contractor.",
      "Share drawings or photographs of the space, and we will discuss scope and sequence.",
    ],
    features: ["Site-specific joinery", "Planned with your project team"],
    customisation: ["Scope", "Materials and finish", "Detailing"],
    drawing: "partition",
    surface: "ebony-panel",
    verification: "client-material",
    related: ["decorative-wall-installation", "custom-furniture-commission", "double-entrance-door"],
    seoTitle: "Interior Woodwork & Joinery",
    seoDescription: "Site-specific interior woodwork and joinery by Al-Imran Wood Works, planned with your architect or designer. Enquire on WhatsApp.",
    photoBrief: "Interior woodwork from client material.",
    askQuantity: false,
  }),
];
