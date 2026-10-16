"use client";

import { useMemo, useState } from "react";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { RotateCcw } from "lucide-react";
import { ProductCard } from "@/components/products/ProductCard";
import { EnquiryButton } from "@/components/enquiry/EnquiryButton";
import { cn } from "@/lib/cn";
import type { Product } from "@/types/catalogue";

export interface FacetOption {
  slug: string;
  name: string;
}

export interface Facet {
  /** URL parameter: "sub" (primary — door type, sofa style…) or "style" (doors only). */
  param: "sub" | "style";
  label: string;
  options: FacetOption[];
}

type SortKey = "curated" | "name" | "model";
type State = { sub: string; style: string; sort: SortKey };

interface Props {
  products: Product[];
  facets: Facet[];
  categoryName: string;
  /** Category page path, used in the WhatsApp message when nothing matches. */
  path: string;
}

const SORT_LABELS: Record<SortKey, string> = { curated: "Curated", name: "Name A–Z", model: "Model number" };

const GRID = "grid grid-cols-2 gap-x-[clamp(0.75rem,0.4rem+1.4vw,1.5rem)] gap-y-[clamp(2rem,1.2rem+2.5vw,3.5rem)] lg:grid-cols-3";
/** Editorial stagger: the middle column sits lower on large screens. */
const STAGGER = "lg:[&>*:nth-child(3n+2)]:translate-y-16";

const matches = (p: Product, param: Facet["param"], slug: string) => (param === "sub" ? p.subcategory === slug : p.styles.includes(slug));

/** Facet options with at least one product, so a chip never leads to an empty page on its own. */
function useOptions(products: Product[], facets: Facet[]) {
  return useMemo(() => {
    const live = facets
      .map((f) => ({ ...f, options: f.options.filter((o) => products.some((p) => matches(p, f.param, o.slug))) }))
      .filter((f) => f.options.length > 1);
    const sorts: SortKey[] = products.some((p) => p.kind === "model") ? ["curated", "name", "model"] : ["curated", "name"];
    return { live, sorts };
  }, [products, facets]);
}

function parse(sp: { get(name: string): string | null } | null, live: Facet[], sorts: SortKey[]): State {
  const pick = (param: Facet["param"]) => {
    const v = sp?.get(param) ?? "";
    return live.find((f) => f.param === param)?.options.some((o) => o.slug === v) ? v : "all";
  };
  const sort = sp?.get("sort") ?? "";
  return { sub: pick("sub"), style: pick("style"), sort: (sorts as string[]).includes(sort) ? (sort as SortKey) : "curated" };
}

function apply(products: Product[], s: State): Product[] {
  const list = products.filter((p) => (s.sub === "all" || p.subcategory === s.sub) && (s.style === "all" || p.styles.includes(s.style)));
  if (s.sort === "name") return [...list].sort((a, b) => a.name.localeCompare(b.name, "en-GB") || (a.modelNumber ?? "").localeCompare(b.modelNumber ?? ""));
  if (s.sort === "model")
    return [...list].sort((a, b) => {
      if (a.modelNumber && b.modelNumber) return a.modelNumber.localeCompare(b.modelNumber, "en-GB", { numeric: true });
      if (a.modelNumber) return -1;
      if (b.modelNumber) return 1;
      return a.name.localeCompare(b.name, "en-GB");
    });
  return list;
}

/** "MDF" · "Carved · Traditional" — the facets a product carries, by display name. */
export function facetLabel(p: Product, facets: Facet[]): string | undefined {
  const name = (param: Facet["param"], slug: string) => facets.find((f) => f.param === param)?.options.find((o) => o.slug === slug)?.name;
  const parts = [p.subcategory ? name("sub", p.subcategory) : undefined, ...p.styles.slice(0, 2).map((s) => name("style", s))].filter(Boolean);
  return parts.length ? parts.join(" · ") : undefined;
}

export function CategoryListing({ products, facets, categoryName, path }: Props) {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const { live, sorts } = useOptions(products, facets);
  const key = searchParams?.toString() ?? "";

  // Local state for instant feedback; re-synced whenever the URL changes (e.g. a homepage link).
  const [st, setSt] = useState(() => ({ key, value: parse(searchParams, live, sorts) }));
  let state = st.value;
  if (st.key !== key) {
    state = parse(searchParams, live, sorts);
    setSt({ key, value: state });
  }

  const update = (patch: Partial<State>) => {
    const next = { ...state, ...patch };
    setSt({ key, value: next });
    const qs = new URLSearchParams();
    if (next.sub !== "all") qs.set("sub", next.sub);
    if (next.style !== "all") qs.set("style", next.style);
    if (next.sort !== "curated") qs.set("sort", next.sort);
    const q = qs.toString();
    router.replace(q ? `${pathname}?${q}` : pathname, { scroll: false });
  };

  const results = apply(products, state);
  const filtered = state.sub !== "all" || state.style !== "all";
  const activeNames = live.flatMap((f) => {
    const v = f.param === "sub" ? state.sub : state.style;
    const o = f.options.find((x) => x.slug === v);
    return o ? [o.name] : [];
  });

  return (
    <div>
      <div className="flex flex-col gap-7 lg:flex-row lg:items-end lg:justify-between lg:gap-12">
        <div className="flex min-w-0 flex-col gap-6 lg:flex-1">
          {live.map((f) => {
            const value = f.param === "sub" ? state.sub : state.style;
            const id = `filter-${f.param}-label`;
            return (
              <div key={f.param} className="min-w-0">
                <p id={id} className="index mb-2.5 text-graphite">
                  ({f.label})
                </p>
                <div
                  role="group"
                  aria-labelledby={id}
                  className="rail -mx-[var(--gutter)] flex gap-1.5 overflow-x-auto px-[var(--gutter)] pb-1 [scroll-padding-inline:var(--gutter)] md:mx-0 md:flex-wrap md:overflow-visible md:px-0"
                >
                  <button type="button" className="chip shrink-0" aria-pressed={value === "all"} onClick={() => update({ [f.param]: "all" })}>
                    All
                  </button>
                  {f.options.map((o) => (
                    <button key={o.slug} type="button" className="chip shrink-0" aria-pressed={value === o.slug} onClick={() => update({ [f.param]: o.slug })}>
                      {o.name}
                    </button>
                  ))}
                </div>
              </div>
            );
          })}
        </div>

        <div className="w-full xs:w-44 lg:shrink-0">
          <label htmlFor="catalogue-sort" className="field-label">
            Sort
          </label>
          <select id="catalogue-sort" className="field !min-h-11 text-[0.9375rem]" value={state.sort} onChange={(e) => update({ sort: e.target.value as SortKey })}>
            {sorts.map((s) => (
              <option key={s} value={s}>
                {SORT_LABELS[s]}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div className="mt-8 flex flex-wrap items-baseline justify-between gap-x-6 gap-y-2 border-b border-ink/15 pb-3">
        <p className="meta text-graphite" aria-live="polite" aria-atomic="true">
          <span className="numeral mr-1.5 text-ink">{String(results.length).padStart(2, "0")}</span>
          {results.length === 1 ? "design" : "designs"}
          {activeNames.length ? ` · ${activeNames.join(" · ")}` : ""}
        </p>
        {filtered && results.length > 0 && (
          <button type="button" className="eyebrow link-line inline-flex min-h-11 items-center" onClick={() => update({ sub: "all", style: "all" })}>
            Clear filters
          </button>
        )}
      </div>

      {results.length > 0 ? (
        <ul key={`${state.sub}-${state.style}-${state.sort}`} className={cn("mt-10", GRID, STAGGER)}>
          {results.map((p, i) => (
            <li key={p.slug} className="card-enter" style={{ ["--i" as string]: Math.min(i, 8) }}>
              <ProductCard product={p} index={i} facetLabel={facetLabel(p, facets)} />
            </li>
          ))}
        </ul>
      ) : (
        <div className="card-enter mt-10 grid place-items-center border border-ink/15 px-6 py-20 text-center md:py-28">
          <p className="index text-oxblood">(Made to order)</p>
          <p className="display-s mt-4 max-w-md">No catalogued {categoryName.toLowerCase()} match {activeNames.join(" + ") || "this selection"} yet.</p>
          <p className="mt-4 max-w-sm text-[0.9375rem] text-graphite">Every piece is made to order — ask us about it anyway, or widen the selection.</p>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <EnquiryButton request={{ context: "category", categoryName: [categoryName, ...activeNames].join(" — "), path }} label="Ask on WhatsApp" />
            <button type="button" className="btn btn-outline" onClick={() => update({ sub: "all", style: "all", sort: "curated" })}>
              Show all
              <RotateCcw className="size-4" strokeWidth={1.25} aria-hidden="true" />
            </button>
          </div>
        </div>
      )}
      <div className="h-16" aria-hidden="true" />
    </div>
  );
}

/**
 * Suspense fallback: the full, server-rendered catalogue, so every design is in the HTML
 * for crawlers and no-JS visitors.
 */
export function CategoryListingFallback({ products, facets }: Pick<Props, "products" | "facets">) {
  return (
    <div aria-busy="true">
      <div className="mt-8 border-b border-ink/15 pb-3">
        <p className="meta text-graphite">
          <span className="numeral mr-1.5 text-ink">{String(products.length).padStart(2, "0")}</span>
          {products.length === 1 ? "design" : "designs"}
        </p>
      </div>
      <ul className={cn("mt-10", GRID, STAGGER)}>
        {products.map((p, i) => (
          <li key={p.slug}>
            <ProductCard product={p} index={i} facetLabel={facetLabel(p, facets)} />
          </li>
        ))}
      </ul>
    </div>
  );
}
