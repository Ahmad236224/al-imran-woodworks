import type { CategorySlug } from "@/types/catalogue";

/** Top-level navigation, in order: Home | Products ▼ | About | Contact. */
export const homeNav = { label: "Home", href: "/" } as const;
export const productsNav = { label: "Products", href: "/collections" } as const;
export const aboutNav = { label: "About", href: "/about" } as const;
export const contactNav = { label: "Contact", href: "/contact" } as const;

/** The nine product categories, in the order the business lists them. Each opens its category page. */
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

export const serviceHref = (slug: string) => `/collections/${slug}`;

/** Products menu entry, resolved on the server so the client bundle carries no catalogue data. */
export interface MenuService {
  slug: string;
  label: string;
  href: string;
  image: import("@/data/assets").Asset | null;
}

/** Secondary pages, linked from the footer only. */
export const secondaryNav = [
  { label: "Projects", href: "/projects" },
  { label: "Bespoke", href: "/bespoke" },
  { label: "Materials", href: "/materials" },
  { label: "Journal", href: "/journal" },
] as const;
