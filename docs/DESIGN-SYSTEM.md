# Al-Imran Wood Works — Design System & Contracts

Read this before writing any page or component. Creative consistency is an acceptance criterion.

## Concept
"The Threshold" — architectural restraint (Henrybuilt) + material warmth and editorial storytelling (deVOL),
expressed in our own language: ebony/ivory tonal fields, walnut grain, bronze hairlines, a condensed editorial
serif, numbered editorial sections, and architectural elevation drawings.

## Tokens (src/app/globals.css — Tailwind v4 `@theme`)
Colours (use as Tailwind classes, e.g. `bg-ebony text-ivory`):
- Light surfaces: `gallery` #faf7f2, `ivory` #f4efe6 (page default), `parchment` #e8e0d2, `linen` #d9cfbe (rules/borders)
- Dark surfaces: `espresso` #2e231c, `ebony` #16110e
- Text on light: `charcoal` (primary), `stone-ink` (secondary), `walnut` (accent/eyebrows)
- Text on dark: `ivory` (primary), `mist` (secondary), `bronze-light` (accent/eyebrows)
- `bronze` #a88b66 — rules, hairlines, details on dark ONLY. Never small text on light (fails contrast).
Never use other colours, gradients for decoration, purple/blue, or pure #000/#fff.

Type (custom utilities): `display-xl`, `display-l`, `display-m`, `display-s`, `title` (serif, Instrument Serif),
`lead`, `eyebrow` (uppercase tracked label), `meta`, `numeral`. Body is Manrope 16px/1.7.
- One `h1` per page. Headline accent = `<em>`/`italic` span in `text-walnut` (light) or `text-bronze-light` (dark).
- Keep body copy within `measure` (38rem) or `max-w-xl`.

Layout utilities: `shell` (max-width + gutters), `section` / `section-tight` (vertical rhythm), `grid-editorial`
(4 cols mobile / 12 cols ≥ md), `hairline`, `measure`.

Buttons: `btn btn-solid` (light bg), `btn btn-outline` (light bg), `btn btn-light` / `btn btn-ghost` (dark bg).
Rectangular — no rounded corners anywhere (no `rounded-*`), no shadows on cards, no pill chips except `.chip`.
Links: `link-line` (underlined, retracts on hover), `link-reveal` (underline appears on hover).
Chips (filters): `.chip` with `aria-pressed` or `aria-current`.
Forms: `.field-label`, `.field` (underline inputs).
Long-form: `.prose-craft`.

## Section rhythm
- Alternate tone: ivory → ebony → parchment/gallery → ivory … Never two identical layouts back to back.
- Dark sections: add `data-tone="dark"` and `on-dark` to the `<section>` (the header inverts over them).
- If a page's FIRST section is dark, the header automatically renders light over it.
- Section opener pattern: `<SectionLabel index="02">Label</SectionLabel>` then a serif heading.
- Use asymmetric grid placements (e.g. `md:col-span-5 md:col-start-2`, `md:col-span-6 md:col-start-7`).
- Page heroes: start with `pt-[calc(var(--header-h)+…)]` because the header is fixed.

## Imagery — ALWAYS use `<Plate>` (src/components/ui/Plate.tsx)
`<Plate media={assetIdOrSlot} aspect="aspect-[4/5]" sizes="(min-width:768px) 40vw, 100vw" />`
- Media comes from `src/data/assets.ts` (`ASSETS` ids) or inline `slot(...)` objects from data files.
- Plate handles real photos, stock photos, generated textures and labelled placeholders. Never use raw `<img>`.
- Aspect ratios in use: 4/5 (portrait), 3/2, 16/9, 3/4, 1/1. Hover zoom: add `zoom` and put `group` on the parent link.
- Never stretch; Plate uses object-cover.

## Motion (declarative — see src/components/motion/MotionOrchestrator.tsx)
- `data-reveal="up" | "fade" | "mask"` (+ optional `data-reveal-delay="0.15"`) on static server-rendered elements.
- `parallax={0.12}` prop on Plate for gentle drift (use sparingly: 1–2 per page).
- Do NOT put `data-reveal` on items rendered from client state (filtered lists) — use `className="card-enter"`
  with `style={{"--i": index}}` instead.
- Bespoke client-side GSAP: use `useGsap(scopeRef, ({gsap, ScrollTrigger}) => {...})` from components/motion/useGsap.
- Everything must be visible with JS off and under prefers-reduced-motion (handled by the system).

## WhatsApp enquiries
- `<EnquiryButton request={{ context: "product" | "category" | "project" | "bespoke" | "general", path, productName, modelNumber, categoryName, projectTitle, finishOptions, sizeOptions, askQuantity }} />`
- One enquiry CTA per section at most; no floating buttons.

## Data & content integrity (non-negotiable)
- Read catalogue data only via `src/lib/catalogue.ts` (filters drafts).
- Business facts only from `src/config/site.ts`. If a value is `null`, omit it — never invent addresses, phone
  numbers, founding years, team sizes, statistics, testimonials, awards, warranties, lead times or prices.
- Product claims seen in promo images (waterproof, anti-termite, lifetime guarantee) are NOT publishable.
- Projects with `status: "sample"` must be visibly labelled "Sample layout" and use `noindex`.
- Stock photography is never captioned as Al-Imran work.
- Spelling: British English (colour, customise, organise). Tone: calm, precise, warm; short sentences; no hype.

## SEO
- Every page exports `metadata` (or `generateMetadata`) via `pageMetadata({ title, description, path })` from src/lib/seo.ts.
- Dynamic routes: `generateStaticParams` + `notFound()` for unknown slugs.
- Use `<Breadcrumbs items={[...]}/>` on all non-home pages below the hero heading area.

## Accessibility
- Semantic landmarks; logical heading order; visible focus (global); touch targets ≥ 44px.
- Decorative images: Plate handles alt. Icons: `aria-hidden`. External links: `target="_blank" rel="noopener noreferrer"`.
