"use client";

import { useMemo, useState } from "react";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { RotateCcw } from "lucide-react";
import { ProductCard } from "@/components/products/ProductCard";
import { cn } from "@/lib/cn";
import type { Product } from "@/types/catalogue";

export interface SubOption {
  slug: string;
  name: string;
}

type TypeFilter = "all" | "model" | "commission";
type SortKey = "curated" | "name" | "model";

interface State {
  sub: string;
  type: TypeFilter;
  sort: SortKey;
}

interface Props {
  products: Product[];
  subcategories: SubOption[];
  categoryName: string;
}

const TYPE_LABELS: Record<TypeFilter, string> = { all: "All", model: "Catalogue models", commission: "Made to order" };
const SORT_LABELS: Record<SortKey, string> = { curated: "Curated", name: "Name A–Z", model: "Model number" };

const GRID = "grid grid-cols-1 gap-x-[clamp(1rem,0.6rem+1.6vw,2rem)] gap-y-14 xs:grid-cols-2 lg:grid-cols-3 lg:gap-y-20";
/** Editorial stagger: the middle column sits lower on large screens. */
const STAGGER = "lg:[&>*:nth-child(3n+2)]:mt-20";

function useOptions(products: Product[], subcategories: SubOption[]) {
  return useMemo(() => {
    const hasModels = products.some((p) => p.kind === "model");
    const hasCommissions = products.some((p) => p.kind === "commission");
    const subs = subcategories.filter((s) => products.some((p) => p.subcategory === s.slug));
    const sorts: SortKey[] = hasModels ? ["curated", "name", "model"] : ["curated", "name"];
    return { showType: hasModels && hasCommissions, subs, sorts };
  }, [products, subcategories]);
}

function parse(sp: { get(name: string): string | null } | null, subs: SubOption[], showType: boolean, sorts: SortKey[]): State {
  const sub = sp?.get("sub") ?? "";
  const type = sp?.get("type") ?? "";
  const sort = sp?.get("sort") ?? "";
  return {
    sub: subs.some((s) => s.slug === sub) ? sub : "all",
    type: showType && (type === "model" || type === "commission") ? type : "all",
    sort: (sorts as string[]).includes(sort) ? (sort as SortKey) : "curated",
  };
}

function apply(products: Product[], s: State): Product[] {
  const list = products.filter((p) => (s.sub === "all" || p.subcategory === s.sub) && (s.type === "all" || p.kind === s.type));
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

export function CategoryListing({ products, subcategories, categoryName }: Props) {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const { showType, subs, sorts } = useOptions(products, subcategories);
  const key = searchParams?.toString() ?? "";

  // Local state for instant feedback; re-synced whenever the URL changes (e.g. an overview link).
  const [st, setSt] = useState(() => ({ key, value: parse(searchParams, subs, showType, sorts) }));
  let state = st.value;
  if (st.key !== key) {
    state = parse(searchParams, subs, showType, sorts);
    setSt({ key, value: state });
  }

  const update = (patch: Partial<State>) => {
    const next = { ...state, ...patch };
    setSt({ key, value: next });
    const qs = new URLSearchParams();
    if (next.sub !== "all") qs.set("sub", next.sub);
    if (next.type !== "all") qs.set("type", next.type);
    if (next.sort !== "curated") qs.set("sort", next.sort);
    const q = qs.toString();
    router.replace(q ? `${pathname}?${q}` : pathname, { scroll: false });
  };

  const results = apply(products, state);
  const subName = (slug: string) => subcategories.find((s) => s.slug === slug)?.name;
  const filtered = state.sub !== "all" || state.type !== "all";
  const activeSub = state.sub !== "all" ? subName(state.sub) : null;

  return (
    <div>
      <FilterBar>
        {subs.length > 1 && (
          <div className="min-w-0 lg:flex-1">
            <p id="filter-sub-label" className="eyebrow mb-3 text-stone-ink">
              Type of piece
            </p>
            <div
              role="group"
              aria-labelledby="filter-sub-label"
              className="rail -mx-[var(--gutter)] flex gap-2 overflow-x-auto px-[var(--gutter)] pb-1 [scroll-padding-inline:var(--gutter)] md:mx-0 md:flex-wrap md:overflow-visible md:px-0"
            >
              <button type="button" className="chip shrink-0" aria-pressed={state.sub === "all"} onClick={() => update({ sub: "all" })}>
                All
              </button>
              {subs.map((s) => (
                <button key={s.slug} type="button" className="chip shrink-0" aria-pressed={state.sub === s.slug} onClick={() => update({ sub: s.slug })}>
                  {s.name}
                  <span className="text-[0.6875rem] tabular-nums opacity-55">{products.filter((p) => p.subcategory === s.slug).length}</span>
                </button>
              ))}
            </div>
          </div>
        )}

        <div className="flex flex-col gap-6 xs:flex-row xs:items-end xs:justify-between lg:shrink-0 lg:justify-end lg:gap-10">
          {showType && (
            <div>
              <p id="filter-type-label" className="eyebrow mb-3 text-stone-ink">
                Range
              </p>
              <div role="group" aria-labelledby="filter-type-label" className="flex flex-wrap gap-2">
                {(["all", "model", "commission"] as TypeFilter[]).map((t) => (
                  <button key={t} type="button" className="chip" aria-pressed={state.type === t} onClick={() => update({ type: t })}>
                    {TYPE_LABELS[t]}
                  </button>
                ))}
              </div>
            </div>
          )}
          <div className="w-full xs:w-44">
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
      </FilterBar>

      <div className="mt-8 flex flex-wrap items-baseline justify-between gap-x-6 gap-y-2 border-b border-charcoal/15 pb-4">
        <p className="meta text-stone-ink" aria-live="polite" aria-atomic="true">
          <span className="numeral mr-1.5 text-[1.05rem] text-charcoal">{results.length}</span>
          {results.length === 1 ? "design" : "designs"}
          {activeSub ? ` in ${activeSub}` : ""}
          {state.type !== "all" ? ` · ${TYPE_LABELS[state.type]}` : ""}
        </p>
        {filtered && results.length > 0 && (
          <button type="button" className="eyebrow link-line inline-flex min-h-11 items-center text-charcoal" onClick={() => update({ sub: "all", type: "all" })}>
            Clear filters
          </button>
        )}
      </div>

      {results.length > 0 ? (
        <ul key={`${state.sub}-${state.type}-${state.sort}`} className={cn("mt-12", GRID, STAGGER)}>
          {results.map((p, i) => (
            <li key={p.slug} className="card-enter" style={{ ["--i" as string]: Math.min(i, 8) }}>
              <ProductCard product={p} index={i} subcategoryName={subName(p.subcategory)} />
            </li>
          ))}
        </ul>
      ) : (
        <div className="card-enter mt-12 grid place-items-center border border-charcoal/15 px-6 py-20 text-center md:py-28">
          <p className="eyebrow text-walnut">Nothing here yet</p>
          <p className="display-s mt-4 max-w-md">
            No {categoryName.toLowerCase()} match <em className="italic text-walnut">this combination.</em>
          </p>
          <p className="mt-4 max-w-sm text-[0.9375rem] text-stone-ink">Every piece is made to order, so ask us about it anyway — or widen the selection.</p>
          <button type="button" className="btn btn-outline mt-8" onClick={() => update({ sub: "all", type: "all", sort: "curated" })}>
            Show all designs
            <RotateCcw className="size-4" strokeWidth={1.25} aria-hidden="true" />
          </button>
        </div>
      )}
    </div>
  );
}

function FilterBar({ children }: { children: React.ReactNode }) {
  return <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between lg:gap-12">{children}</div>;
}

/**
 * Suspense fallback: the filter rail in a resting state plus the full, server-rendered catalogue,
 * so every design is in the HTML for crawlers and no-JS visitors.
 */
export function CategoryListingFallback({ products, subcategories }: Pick<Props, "products" | "subcategories">) {
  const subName = (slug: string) => subcategories.find((s) => s.slug === slug)?.name;
  const chipCount = Math.min(6, subcategories.filter((s) => products.some((p) => p.subcategory === s.slug)).length + 1);
  return (
    <div aria-busy="true">
      {chipCount > 2 && (
        <div aria-hidden="true">
          <div className="mb-3 h-3 w-24 bg-charcoal/10" />
          <div className="flex gap-2 overflow-hidden">
            {Array.from({ length: chipCount }, (_, i) => (
              <div key={i} className="h-11 shrink-0 animate-pulse border border-charcoal/10 bg-parchment/50" style={{ width: `${6 + ((i * 3) % 5)}rem` }} />
            ))}
          </div>
        </div>
      )}
      <div className="mt-8 border-b border-charcoal/15 pb-4">
        <p className="meta text-stone-ink">
          <span className="numeral mr-1.5 text-[1.05rem] text-charcoal">{products.length}</span>
          {products.length === 1 ? "design" : "designs"}
        </p>
      </div>
      <ul className={cn("mt-12", GRID, STAGGER)}>
        {products.map((p, i) => (
          <li key={p.slug}>
            <ProductCard product={p} index={i} subcategoryName={subName(p.subcategory)} />
          </li>
        ))}
      </ul>
    </div>
  );
}
