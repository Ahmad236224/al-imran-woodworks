import type { Category } from "@/types/catalogue";

/**
 * Catalogue categories A–F.
 *
 * Subcategory verification follows docs/CATALOGUE-REGISTER.md:
 *  - client-material:  listed in the brief as appearing in the client's supplied photographs.
 *  - public-profile:   named in the business's Instagram bio ("doors (MDF, CNC, fiber, solid and
 *                      semi-solid, PVC), furniture, tables, kitchen work").
 *  - unverified:       catalogue candidate → publication "draft", never rendered publicly.
 */
export const categories: Category[] = [
  {
    slug: "doors",
    letter: "A",
    name: "Doors & Architectural Entrances",
    navLabel: "Doors",
    headline: "The threshold, considered.",
    intro:
      "A door is the first piece of architecture anyone touches. Our doors range from statement double entrances and carved leaves to everyday interior doors in MDF, fiber, melamine, laminate and PVC.",
    body: [
      "Entrance doors set the tone of a building before anyone steps inside. We work on proportion, the rhythm of the panels or grooves, how the hardware sits, and how the finish reads in daylight and at night.",
      "For interior doors the priorities change: consistency from room to room, finishes that are easy to live with, and sizes that suit the openings you have. Bring us your measurements or drawings and we will talk through the options.",
    ],
    hero: "collection-doors",
    drawing: "door-double-grooved",
    verification: "client-material",
    publication: "published",
    subcategories: [
      { slug: "entrance", name: "Main & double entrance doors", summary: "Statement single and double leaves for the front of the house.", verification: "client-material", publication: "published", drawing: "door-double-grooved" },
      { slug: "geometric", name: "Geometric pattern doors", summary: "Relief, grooves and inlay arranged in precise geometric rhythm.", verification: "client-material", publication: "published", drawing: "door-double-geometric" },
      { slug: "carved", name: "Carved doors", summary: "Traditional carved leaves with ornament and depth.", verification: "client-material", publication: "published", drawing: "door-carved" },
      { slug: "panel", name: "Panel doors", summary: "Classic framed-and-panelled doors.", verification: "client-material", publication: "published", drawing: "door-panel" },
      { slug: "cnc", name: "CNC doors", summary: "Machine-routed patterns, repeatable from door to door.", verification: "public-profile", publication: "published", drawing: "door-cnc" },
      { slug: "solid-wood", name: "Solid wood doors", summary: "Doors made in solid timber.", verification: "public-profile", publication: "published", drawing: "door-panel" },
      { slug: "semi-solid", name: "Semi-solid doors", summary: "A balance of timber and engineered construction.", verification: "public-profile", publication: "published", drawing: "door-flush" },
      { slug: "fiber", name: "Fiber doors", summary: "The DM catalogue range of fiber doors.", verification: "client-material", publication: "published", drawing: "door-outline" },
      { slug: "mdf", name: "MDF doors", summary: "Smooth, stable MDF doors for interiors.", verification: "public-profile", publication: "published", drawing: "door-flush" },
      { slug: "melamine", name: "Melamine doors", summary: "Hard-wearing melamine-faced doors.", verification: "client-material", publication: "published", drawing: "door-flush" },
      { slug: "laminated", name: "Laminated doors", summary: "Laminate-finished doors in a range of colours and grains.", verification: "client-material", publication: "published", drawing: "door-glass" },
      { slug: "pvc", name: "PVC doors", summary: "PVC doors for practical, moisture-prone spaces.", verification: "public-profile", publication: "published", drawing: "door-flush" },
      { slug: "veneer", name: "Veneer doors", summary: "Candidate — awaiting confirmation.", verification: "unverified", publication: "draft", drawing: "door-flush" },
      { slug: "flush", name: "Flush doors", summary: "Candidate — awaiting confirmation.", verification: "unverified", publication: "draft", drawing: "door-flush" },
      { slug: "glass-accent", name: "Glass-accent doors", summary: "Candidate — awaiting confirmation.", verification: "unverified", publication: "draft", drawing: "door-glass" },
      { slug: "pivot", name: "Pivot doors", summary: "Candidate — awaiting confirmation.", verification: "unverified", publication: "draft", drawing: "door-pivot" },
      { slug: "door-frames", name: "Custom door frames", summary: "Candidate — awaiting confirmation.", verification: "unverified", publication: "draft", drawing: "door-frame" },
    ],
    seo: {
      title: "Wooden Doors, Entrance Doors, Fiber & MDF Doors",
      description:
        "Custom wooden entrance doors, carved and geometric doors, and interior doors in MDF, fiber, melamine, laminate and PVC from Al-Imran Wood Works. Enquire on WhatsApp.",
    },
  },
  {
    slug: "kitchens",
    letter: "B",
    name: "Kitchens & Cabinetry",
    navLabel: "Kitchens",
    headline: "The working heart of the house.",
    intro:
      "Kitchens are planned around how you cook, store and gather. We make contemporary and modular kitchen cabinetry, sized to the room you have.",
    body: [
      "A good kitchen is mostly invisible decisions: where the bins go, how deep a drawer should be, which surfaces take the heat and the knocks. Those decisions are made with you, not assumed.",
      "Send us a sketch, a photograph of the room or an architect's plan, and we will talk through the layout, the carcass and door materials, and the finishes.",
    ],
    hero: "collection-kitchens",
    drawing: "kitchen-run",
    verification: "client-material",
    publication: "published",
    subcategories: [
      { slug: "modular", name: "Modular kitchens", summary: "Kitchens planned in modules for flexible layouts.", verification: "client-material", publication: "published", drawing: "kitchen-run" },
      { slug: "contemporary", name: "Contemporary kitchens", summary: "Clean-lined kitchens for modern homes.", verification: "client-material", publication: "published", drawing: "kitchen-island" },
      { slug: "cabinetry", name: "Kitchen cabinets", summary: "Base, wall and tall kitchen cabinetry.", verification: "client-material", publication: "published", drawing: "kitchen-tall" },
      { slug: "islands", name: "Kitchen islands", summary: "Candidate — awaiting confirmation.", verification: "unverified", publication: "draft", drawing: "kitchen-island" },
      { slug: "pantry", name: "Pantry cabinetry", summary: "Candidate — awaiting confirmation.", verification: "unverified", publication: "draft", drawing: "kitchen-tall" },
      { slug: "utility", name: "Utility room cabinetry", summary: "Candidate — awaiting confirmation.", verification: "unverified", publication: "draft", drawing: "kitchen-run" },
      { slug: "open-shelving", name: "Open kitchen shelving", summary: "Candidate — awaiting confirmation.", verification: "unverified", publication: "draft", drawing: "shelving" },
    ],
    seo: {
      title: "Modular Kitchens & Kitchen Cabinetry",
      description: "Modular and contemporary kitchens with made-to-measure cabinetry from Al-Imran Wood Works. Discuss your kitchen layout on WhatsApp.",
    },
  },
  {
    slug: "wardrobes",
    letter: "C",
    name: "Wardrobes & Storage",
    navLabel: "Wardrobes",
    headline: "Order, built in.",
    intro: "Wardrobes, dressing areas and storage systems made to fit the wall, the ceiling height and the way you keep your things.",
    body: [
      "Fitted storage only works when it fits precisely: to the alcove, the skirting, the slope of an old floor. We start from your measurements and from what needs to go inside.",
      "Hanging, folding, drawers, shoe storage and lighting are planned together, so the outside can stay calm and simple.",
    ],
    hero: "collection-wardrobes",
    drawing: "wardrobe-hinged",
    verification: "client-material",
    publication: "published",
    subcategories: [
      { slug: "wardrobes", name: "Wardrobes", summary: "Fitted and freestanding wardrobes.", verification: "client-material", publication: "published", drawing: "wardrobe-hinged" },
      { slug: "dressing-storage", name: "Dressing & storage systems", summary: "Dressing areas and organised storage interiors.", verification: "client-material", publication: "published", drawing: "walk-in" },
      { slug: "sliding", name: "Sliding-door wardrobes", summary: "Candidate — awaiting confirmation.", verification: "unverified", publication: "draft", drawing: "wardrobe-sliding" },
      { slug: "walk-in", name: "Walk-in closets", summary: "Candidate — awaiting confirmation.", verification: "unverified", publication: "draft", drawing: "walk-in" },
      { slug: "shoe-cabinets", name: "Shoe cabinets", summary: "Candidate — awaiting confirmation.", verification: "unverified", publication: "draft", drawing: "sideboard" },
      { slug: "display", name: "Display cabinets", summary: "Candidate — awaiting confirmation.", verification: "unverified", publication: "draft", drawing: "shelving" },
      { slug: "under-stair", name: "Under-stair storage", summary: "Candidate — awaiting confirmation.", verification: "unverified", publication: "draft", drawing: "staircase" },
    ],
    seo: {
      title: "Custom Wardrobes, Dressing Rooms & Storage",
      description: "Custom wardrobes, dressing areas and fitted storage made to measure by Al-Imran Wood Works. Share your measurements on WhatsApp.",
    },
  },
  {
    slug: "bedroom",
    letter: "D",
    name: "Bedroom Furniture",
    navLabel: "Bedroom",
    headline: "Quiet rooms, made calmly.",
    intro: "Bedroom furniture designed as one room rather than separate pieces: the bed, the storage around it and the surfaces you reach for every day.",
    body: [
      "A bedroom wants fewer, better things. We think about the headboard and the wall behind it, the height of a bedside surface, and drawers that close softly.",
      "Pieces can be made to match existing joinery or a wardrobe we are making for the same room.",
    ],
    hero: "collection-bedroom",
    drawing: "bed",
    verification: "client-material",
    publication: "published",
    subcategories: [
      { slug: "bedroom-sets", name: "Bedroom furniture", summary: "Beds and matching bedroom pieces.", verification: "client-material", publication: "published", drawing: "bed" },
      { slug: "beds", name: "Custom beds & headboards", summary: "Candidate — awaiting confirmation.", verification: "unverified", publication: "draft", drawing: "bed" },
      { slug: "dressing-tables", name: "Dressing tables", summary: "Candidate — awaiting confirmation.", verification: "unverified", publication: "draft", drawing: "dressing-table" },
      { slug: "storage-beds", name: "Storage beds", summary: "Candidate — awaiting confirmation.", verification: "unverified", publication: "draft", drawing: "bed" },
      { slug: "chests", name: "Chests of drawers", summary: "Candidate — awaiting confirmation.", verification: "unverified", publication: "draft", drawing: "sideboard" },
    ],
    seo: {
      title: "Bedroom Furniture Made to Order",
      description: "Bedroom furniture designed and made to order by Al-Imran Wood Works — beds and matching pieces for a calm, coherent room.",
    },
  },
  {
    slug: "living",
    letter: "E",
    name: "Living & Dining Furniture",
    navLabel: "Living",
    headline: "Furniture for gathering.",
    intro: "TV cabinets and media walls, tables, and custom furniture for the rooms where people spend their evenings.",
    body: [
      "A media wall has to hide cables and equipment, frame the screen and still look like a piece of furniture when the screen is off. That balance is worked out with you before anything is cut.",
      "Tables and freestanding pieces are made to the size the room needs, not the size a catalogue happens to stock.",
    ],
    hero: "collection-living",
    drawing: "media-wall",
    verification: "client-material",
    publication: "published",
    subcategories: [
      { slug: "media", name: "TV cabinets & media walls", summary: "Media walls and TV cabinetry.", verification: "client-material", publication: "published", drawing: "media-wall" },
      { slug: "tables", name: "Tables", summary: "Made-to-order tables.", verification: "public-profile", publication: "published", drawing: "dining-table" },
      { slug: "custom-furniture", name: "Custom furniture", summary: "One-off furniture made to brief.", verification: "client-material", publication: "published", drawing: "sideboard" },
      { slug: "sideboards", name: "Sideboards & consoles", summary: "Candidate — awaiting confirmation.", verification: "unverified", publication: "draft", drawing: "sideboard" },
      { slug: "bookshelves", name: "Bookshelves", summary: "Candidate — awaiting confirmation.", verification: "unverified", publication: "draft", drawing: "shelving" },
      { slug: "partitions", name: "Decorative partitions", summary: "Candidate — awaiting confirmation.", verification: "unverified", publication: "draft", drawing: "partition" },
    ],
    seo: {
      title: "TV Cabinets, Media Walls, Tables & Custom Furniture",
      description: "TV cabinets, media walls, tables and custom furniture made to order by Al-Imran Wood Works. Enquire on WhatsApp.",
    },
  },
  {
    slug: "interiors",
    letter: "F",
    name: "Architectural & Interior Woodwork",
    navLabel: "Interiors",
    headline: "Woodwork as architecture.",
    intro: "Decorative wall installations and interior woodwork that become part of the building itself.",
    body: [
      "Interior woodwork sits where furniture becomes architecture: panelled and feature walls, and the joinery that ties a room together.",
      "This work is always site-specific. It starts with the room, its light and its proportions, and is planned alongside your architect or contractor where there is one.",
    ],
    hero: "collection-interiors",
    drawing: "wall-cladding",
    verification: "client-material",
    publication: "published",
    subcategories: [
      { slug: "feature-walls", name: "Decorative wall installations", summary: "Feature walls and decorative panelling.", verification: "client-material", publication: "published", drawing: "wall-cladding" },
      { slug: "interior-woodwork", name: "Interior woodwork", summary: "Site-specific interior joinery.", verification: "client-material", publication: "published", drawing: "partition" },
      { slug: "cnc-decorative", name: "CNC decorative work", summary: "Candidate — awaiting confirmation.", verification: "unverified", publication: "draft", drawing: "partition" },
      { slug: "ceilings", name: "Wooden ceilings", summary: "Candidate — awaiting confirmation.", verification: "unverified", publication: "draft", drawing: "ceiling" },
      { slug: "staircases", name: "Staircases & railings", summary: "Candidate — awaiting confirmation.", verification: "unverified", publication: "draft", drawing: "staircase" },
      { slug: "flooring", name: "Wooden flooring", summary: "Candidate — awaiting confirmation.", verification: "unverified", publication: "draft", drawing: "wall-cladding" },
      { slug: "trim", name: "Architraves & skirting", summary: "Candidate — awaiting confirmation.", verification: "unverified", publication: "draft", drawing: "door-frame" },
      { slug: "commercial", name: "Commercial interior woodwork", summary: "Candidate — awaiting confirmation.", verification: "unverified", publication: "draft", drawing: "wall-cladding" },
    ],
    seo: {
      title: "Interior Woodwork & Decorative Wall Panelling",
      description: "Decorative wall installations and site-specific interior woodwork by Al-Imran Wood Works. Discuss your interior on WhatsApp.",
    },
  },
];
