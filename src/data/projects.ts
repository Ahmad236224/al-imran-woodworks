import { stock } from "@/data/assets";
import type { Project } from "@/types/catalogue";

/**
 * PROJECTS
 *
 * No completed Al-Imran project has been documented and approved for publication yet.
 * Every record below is a LAYOUT DEMONSTRATION (status "sample"): it is labelled "Sample layout"
 * wherever it appears, is excluded from the sitemap's indexable set (noindex), and describes itself
 * as a demonstration. City and materials stay empty because there is no real project to describe.
 *
 * To publish a real project: add a record with status "documented", real photography (status
 * "original" in the asset registry), the client's approval, and only facts the business confirms.
 */
export const projects: Project[] = [
  {
    slug: "sample-entrance-hallway",
    title: "Sample — Entrance & Hallway",
    type: "Entrance",
    city: null,
    materials: [],
    summary:
      "A layout demonstration showing how a documented entrance project will be presented: the door, the frame around it and the hallway beyond.",
    body: [
      "This is a sample layout, not a completed commission. It shows how an entrance project will be told on this site once real work has been photographed and approved by the client.",
      "An entrance is rarely a single object. A project page like this one would follow the door from the street side, through the frame and architrave, into the panelling and joinery that carry the hallway into the house.",
      "When a real project takes this place, the text will describe the brief, the decisions made at consultation, and the materials and finishes chosen — in the client's words where they are happy to share them. The drawings shown here are illustrative elevations only.",
    ],
    cover: stock("hero-entrance", { representative: true }),
    gallery: [
      stock("door-detail-hardware", { representative: true }),
      stock("wall-panelling", { representative: true }),
      stock("door-geometric", { representative: true }),
      stock("staircase-wood", { representative: true }),
    ],
    categories: ["doors", "interiors"],
    related: ["sample-living-media-wall", "sample-family-kitchen"],
    status: "sample",
    publication: "published",
  },
  {
    slug: "sample-family-kitchen",
    title: "Sample — Family Kitchen",
    type: "Kitchen",
    city: null,
    materials: [],
    summary:
      "A layout demonstration for a kitchen project: the working run, the island and the tall storage that keeps a busy room calm.",
    body: [
      "This is a sample layout, not a completed commission. It demonstrates how a documented kitchen will be presented here once photography and client approval are in place.",
      "Kitchen pages will move from the whole room to the small decisions that make it work: where the cooking happens, how storage is divided, how shutters, handles and worktops meet.",
      "A real project in this place will name the materials and finishes actually used and describe the brief honestly. The illustrations here are generic studies of a kitchen run, an island and tall cabinetry.",
    ],
    cover: stock("kitchen-wood-modern", { representative: true }),
    gallery: [
      stock("kitchen-cabinetry-detail", { representative: true }),
      stock("kitchen-island", { representative: true }),
      stock("editorial-2", { representative: true }),
    ],
    categories: ["kitchens"],
    related: ["sample-bedroom-suite", "sample-entrance-hallway"],
    status: "sample",
    publication: "published",
  },
  {
    slug: "sample-bedroom-suite",
    title: "Sample — Bedroom Suite",
    type: "Bedroom suite",
    city: null,
    materials: [],
    summary:
      "A layout demonstration for a bedroom suite: the bed, a wall of wardrobes and a dressing area designed as one room.",
    body: [
      "This is a sample layout, not a completed commission. It shows how a bedroom project will be presented once real work can be shared.",
      "Bedroom projects are best understood as a whole: the bed wall, the wardrobes, the dressing table and the storage that sits between them. A documented page will show how those pieces relate in proportion and finish.",
      "The drawings here are illustrative only. A real project will carry its own photographs, the materials confirmed by the business and a description agreed with the client.",
    ],
    cover: stock("wardrobe-built-in", { representative: true }),
    gallery: [
      stock("bedroom-wood-headboard", { representative: true }),
      stock("editorial-4", { representative: true }),
      stock("dressing-room", { representative: true }),
    ],
    categories: ["bedroom", "wardrobes"],
    related: ["sample-family-kitchen", "sample-living-media-wall"],
    status: "sample",
    publication: "published",
  },
  {
    slug: "sample-living-media-wall",
    title: "Sample — Living Room & Media Wall",
    type: "Living",
    city: null,
    materials: [],
    summary:
      "A layout demonstration for a living room: a media wall, low cabinetry and the furniture that gathers around it.",
    body: [
      "This is a sample layout, not a completed commission. It demonstrates how a living-room project will be presented here in future.",
      "A media wall works when it is treated as architecture rather than furniture: it sets the proportion of the room, hides what should be hidden and frames what should be seen. A documented page will explain those choices.",
      "The illustrations are generic studies. When a real project is published in this place, it will carry approved photography and only the details the client and the business are happy to share.",
    ],
    cover: stock("media-wall", { representative: true }),
    gallery: [
      stock("sideboard-furniture", { representative: true }),
      stock("dining-table-wood", { representative: true }),
      stock("editorial-1", { representative: true }),
      stock("interior-wood-ceiling-or-joinery", { representative: true }),
    ],
    categories: ["living", "interiors"],
    related: ["sample-entrance-hallway", "sample-bedroom-suite"],
    status: "sample",
    publication: "published",
  },
];
