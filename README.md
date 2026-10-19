# Al-Imran Wood Works — website

The digital showroom for **Al-Imran Wood Works**, Lahore: a photography-led portfolio of nine collections (doors, kitchen
cabinets, wardrobes, beds, sofas, dewan, study tables, tables, LCD cabinets) with product pages and WhatsApp enquiries.
There is no cart, checkout or login. Design rules: `docs/DESIGN-SYSTEM.md`.

## Run it

```bash
npm install
cp .env.example .env.local      # then fill in the values below
npm run dev                     # http://localhost:3000
```

| Variable | Purpose |
|---|---|
| `NEXT_PUBLIC_WHATSAPP_NUMBER` | Business WhatsApp number, international format (e.g. `92XXXXXXXXXX`). **Empty = enquiry sheet shows a safe "line being configured" state.** |
| `NEXT_PUBLIC_SITE_URL` | Production origin (no trailing slash). Used for canonicals, sitemap, OG and links in WhatsApp messages. Until set, robots.txt blocks crawling. |
| `NEXT_PUBLIC_LABEL_PLACEHOLDERS` | `false` hides "photograph pending / representative image" captions (keep `true` until real photos exist). |

## Check & test

```bash
npm run typecheck        # TypeScript (strict)
npm run lint             # ESLint (next/core-web-vitals + typescript)
npm test                 # Vitest unit tests — WhatsApp message/URL logic, catalogue integrity
npm run build            # production build
npx playwright test      # E2E: navigation + link crawl, catalogue filters, WhatsApp (pending + configured),
                         # axe accessibility, motion safety, responsive 320–1920px
REVIEW_SHOTS=1 npx playwright test responsive   # also saves full-page review screenshots
```

Playwright builds and starts two production servers: `:3100` (no WhatsApp number) and `:3200` (fictional test number
`+1 555-555-0100`). Set `E2E_DEV=1` to test against `next dev` instead (slower and prone to navigation timeouts).
No test opens wa.me or sends a message.

## Where things live

| Path | What |
|---|---|
| `src/config/site.ts` | **All business facts** (verified or `null`). |
| `src/data/categories.ts`, `src/data/products.ts` | Catalogue: nine categories; doors have two facets (type `?sub=`, style `?style=`); products. |
| `src/data/journal.ts` | Journal articles (drafts for client review). |
| `src/data/assets.ts` | **Media registry**. Every image slot, its status and alt text. Swap in real photos here. |
| `src/data/stock-photos.ts` | Licensed photo records (Unsplash, Pexels, Wikimedia CC BY-SA), credited at `/credits`. |
| `src/lib/catalogue.ts`, `src/lib/content.ts` | Published-only data queries (drafts can never leak). |
| `src/lib/whatsapp.ts` | Number normalisation, message builder, wa.me URL builder. |
| `src/components/` | `layout/` header, menu, footer · `home/` hero + the five homepage sections · `collections/` listing with visual filters, category tiles · `products/` · `editorial/` · `enquiry/` WhatsApp sheet · `motion/` GSAP orchestration · `ui/` Plate, Rail, Breadcrumbs · `art/` placeholder drawings |
| `scripts/` | Texture generator, asset-manifest / catalogue-register generators, screenshot & audit tools. |
| `docs/` | `DESIGN-SYSTEM.md`, `ASSET-MANIFEST.md`, `BUSINESS-DETAILS.md`, `CATALOGUE-REGISTER.md`. |

## Common edits

- **Add a product:** add an entry in `src/data/products.ts` (category + a published type/range and/or door styles). It appears in its
  category page, filters, sitemap and related products automatically.
- **Publish a draft subcategory:** confirm with the business, then set `verification: "business-confirmed"`, `publication: "published"`.
- **Replace a photo:** see "How to add real photography" in `docs/ASSET-MANIFEST.md`.
- **Regenerate docs:** `node scripts/asset-manifest.mjs` and `node scripts/catalogue-register.mjs`.

Stack: Next.js 16 (App Router) · React 19 · TypeScript 6 · Tailwind CSS 4 · GSAP + ScrollTrigger · Playwright · Vitest.
