# Design System — 2026 redesign

The site is a photography-led portfolio in the manner of a furniture design house: the photographs carry the story, the
type is small and precise, and colour is reserved. Tokens live in `src/app/globals.css` (`@theme`).

## Colour

| Token | Hex | Use |
|---|---|---|
| `bone` | `#F1EEE7` | Page surface |
| `bone-2` | `#E8E3D9` | Alternate light panel (furniture, product details) |
| `sand` | `#D9D2C5` | Image placeholder background |
| `ink` | `#171716` | Text; dark chapters (doors, details, footer) |
| `graphite` | `#5C5852` | Secondary text on bone (6.1:1) |
| `ash` | `#A39E95` | Secondary text on ink (6.7:1) |
| `oxblood` | `#581F27` | Brand accent: index numbers, primary CTA, active filter, selection (11:1 on bone) |
| `blush` | `#D9B8B4` | Oxblood-family accent on ink (9.8:1) |
| `teak` | `#6B4A35` | Wood tone (rare; the photographs supply the walnut) |

Rules: oxblood is never a large fill except the product-page enquiry band; dark chapters alternate with bone, never two
dark sections in a row on the homepage. Legacy token names (`ivory`, `walnut`, `charcoal`…) are aliased onto this palette
for the secondary editorial pages.

## Type

- **Geist** (grotesk) for everything; **Geist Mono** for index numbers "(01)", model numbers and captions.
- No serif in the identity. Headings deliberately vary:
  - `display-hero` — monumental uppercase, 600, −0.055em (hero, "Doors", closing).
  - `display-xl` — chapter titles, uppercase (Modern / Traditional, category names).
  - `display-l` / `display-m` / `display-s` — sentence-case statements, 500.
  - `title`, `eyebrow` (11px uppercase, 0.14em), `meta` (13px), `index` (mono 11px).

## Layout

- 12-column grid (`grid-editorial`), 4 columns on mobile; gutter `clamp(1rem, …, 3rem)`.
- Simplicity first (client review, Oct 2026): the homepage has five sections — Hero → Our Products (nine photo tiles)
  → Featured Work → About Us → Contact. Navigation is Home | Products ▾ | About | Contact; every category is one click
  from the Products panel (desktop) or the mobile menu. Bespoke, Materials, Journal and Projects are footer-only.
- Category pages: photo banner → visual filters (photo tiles for the primary facet, e.g. door type) → product cards
  (photo, name, detail line, "Enquire on WhatsApp") → gallery → other products.
- Every image goes through `<Plate>`; placeholders render as a wood surface + hairline drawing, labelled "Photograph to come".

## Motion (GSAP + CSS)

- Quiet by design: no parallax, no clip-path masks, no hover-opened menus.
- Hero: the photograph settles from a 1.05 zoom (CSS, never hidden — LCP-safe); headline lines rise.
- `data-reveal="up" | "fade"`: a short fade as content enters the viewport, once ("mask" is treated as "fade").
- Hover: gentle 1.03 zoom on photographs, drawing underlines on links.
- No scroll hijacking; everything is visible without JavaScript; `prefers-reduced-motion` shows final frames.
