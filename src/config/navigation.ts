export const primaryNav = [
  { label: "Collections", href: "/collections" },
  { label: "Doors", href: "/collections/doors" },
  { label: "Sofas", href: "/collections/sofas" },
  { label: "About", href: "/about" },
] as const;

export const contactNav = { label: "Contact", href: "/contact" } as const;

/** Secondary editorial pages, linked from the footer only. */
export const secondaryNav = [
  { label: "Bespoke", href: "/bespoke" },
  { label: "Materials", href: "/materials" },
  { label: "Journal", href: "/journal" },
] as const;
