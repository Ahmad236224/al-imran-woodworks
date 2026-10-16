import type { CategorySlug } from "@/types/catalogue";

/** Top-level navigation, in order: Home | About | Services ▼ | Projects | Contact. */
export const primaryNav = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
] as const;

export const projectsNav = { label: "Projects", href: "/projects" } as const;

export const contactNav = { label: "Contact", href: "/contact" } as const;

/** The Services menu, in the order the business lists them. Each item opens its collection page. */
export const servicesNav: { slug: CategorySlug; label: string }[] = [
  { slug: "wardrobes", label: "Wardrobes" },
  { slug: "kitchen-cabinets", label: "Kitchen Cabinets" },
  { slug: "beds", label: "Beds" },
  { slug: "sofas", label: "Sofas" },
  { slug: "dewan", label: "Dewan" },
  { slug: "study-tables", label: "Study Tables" },
  { slug: "tables", label: "Tables" },
  { slug: "doors", label: "Doors" },
  { slug: "lcd-cabinets", label: "LCD Cabinets" },
];

/** Door types in the Doors submenu. Each opens the doors catalogue filtered to that type. */
export const doorTypesNav = [
  { sub: "hdx", label: "HDX Doors" },
  { sub: "mdf", label: "MDF Doors" },
  { sub: "hdf", label: "HDF Doors" },
  { sub: "cnc", label: "CNC Doors" },
  { sub: "solid", label: "Solid Wood Doors" },
  { sub: "semi-solid", label: "Semi-Solid Doors" },
  { sub: "fiber", label: "Fiber Doors" },
] as const;

export const serviceHref = (slug: string) => `/collections/${slug}`;

/** Services menu entry, resolved on the server so the client bundle carries no catalogue data. */
export interface MenuService {
  slug: string;
  label: string;
  index: string;
  href: string;
  intro: string;
  image: import("@/data/assets").Asset | null;
}
export const doorTypeHref = (sub: string) => `/collections/doors?sub=${sub}#catalogue`;

/** Secondary editorial pages, linked from the footer only. */
export const secondaryNav = [
  { label: "Bespoke", href: "/bespoke" },
  { label: "Materials", href: "/materials" },
  { label: "Journal", href: "/journal" },
] as const;
