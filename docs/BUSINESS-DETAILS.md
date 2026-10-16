# Business Details — Verified vs Outstanding

All business facts live in `src/config/site.ts`. A `null` value is rendered as nothing; it is never replaced with an
invented value. Confirm each item below with Al-Imran Wood Works, then update `site.ts` (or `.env`).

## Verified (with source)

| Item | Value | Source |
|---|---|---|
| Business name | Al-Imran Wood Works | Instagram & Facebook profiles |
| City | Lahore (Pakistan) | Facebook page title "Al-Imran wood works \| Lahore" |
| Instagram | @al_imranwoodworks123 | Provided in brief |
| Facebook | profile.php?id=100054534036053 | Provided in brief |
| Product families | Doors (MDF, CNC, fiber, solid, semi-solid, PVC), furniture, tables, kitchen work | Instagram bio |
| Fiber door models | DM-713, DM-721, DM-773, DM-776 | Client promotional material (per brief) |
| CEO | M. Imran Chughtai | Client brief (2026 redesign) |
| Service categories | Wardrobes, Kitchen Cabinets, Beds, Sofas, Dewan, Study Tables, Tables, Doors, LCD Cabinets | Client brief (2026 redesign) |
| Door types | HDX, MDF, HDF, CNC, Solid, Semi-Solid, Fiber, PVC, Ply | Client brief (2026 redesign) |
| Door styles | Modern, Traditional, Carved, Geometric, Panel, Double Entrance, Flush, Decorative | Client brief (2026 redesign) |

## Outstanding — required before launch

| Item | Where it goes | Current behaviour |
|---|---|---|
| **WhatsApp number** (international format) | `.env` → `NEXT_PUBLIC_WHATSAPP_NUMBER` | Enquiry sheet shows "WhatsApp line being configured" with Copy message / Instagram / Facebook alternatives |
| **Production domain** | `.env` → `NEXT_PUBLIC_SITE_URL` | Canonicals/sitemap use `http://localhost:3000`; robots.txt disallows crawling until set |
| Approved logo files | `src/components/ui/Wordmark.tsx`, `src/app/icon.svg` | Interim typographic wordmark + door monogram |
| Business email | `business.email` | Not shown |
| Street address | `business.location.address` | Not shown (city only) |
| Phone (if different from WhatsApp) | `business.phone` | Not shown |
| Opening hours | `business.openingHours` | Not shown |
| Service coverage | `business.serviceArea` | No geographic targeting in copy or schema |
| Founding year / history | `business.foundingYear` | Not mentioned anywhere |
| Delivery & installation | `business.installationOffered` | Process step reads "Delivery and fitting arrangements are agreed with your quotation" |
| Material specifications per product | `material` / `finish` in `src/data/products.ts` | "Confirmed at consultation" |
| Warranties | `warranty` per product | Not shown |
| Lead times | `leadTime` per product | Not shown |
| Prices | — | Deliberately not modelled; enquiries ask for an estimate |
| Promotional claims: waterproof, anti-termite, durability, lifetime guarantee (fiber doors) | `claimsPendingApproval` | Stored internally, never rendered. Approve wording before publishing |
| Completed projects | — | `/projects` states that projects are published once photographed and client-approved, and links to Instagram/Facebook. Add only documented, client-approved projects |
| Which door types/styles apply to which products | `src/data/products.ts` | Style lines carry no type and type lines carry no style until the business pairs them |
| Journal articles | `src/data/journal.ts` | Five general, educational drafts written for review — approve before launch |
