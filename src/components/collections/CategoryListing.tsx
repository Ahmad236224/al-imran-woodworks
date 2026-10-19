"use client";

import { useMemo, useState } from "react";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { RotateCcw } from "lucide-react";
import { ProductCard } from "@/components/products/ProductCard";
import { EnquiryButton } from "@/components/enquiry/EnquiryButton";
import { PlateView } from "@/components/ui/PlateView";
import { cn } from "@/lib/cn";
import type { Asset } from "@/data/assets";
import type { Product } from "@/types/catalogue";

export interface FacetOption {
  slug: string;
  name: string;
  /** Photograph shown on the filter tile (primary facet only). */
  image?: Asset;
}

export interface Facet {
  /** URL parameter: "sub" (primary — door type, sofa style…) or "style" (doors only). */
  param: "sub" | "style";
  label: string;
  options: FacetOption[];
}

type State = { sub: string; style: string };

interface Props {
  products: Product[];
  facets: Facet[];
  categoryName: string;
  /** Photograph for the "All" filter tile. */
  allImage: Asset;
  /** Category page path, used in the WhatsApp message when nothing matches. */
  path: string;
}

const GRID = "grid grid-cols-1 gap-x-[clamp(0.75rem,0.4rem+1.4vw,1.5rem)] gap-y-[clamp(2.25rem,1.5rem+2.5vw,3.5rem)] xs:grid-cols-2 lg:grid-cols-3";

const matches = (p: Product, param: Facet["param"], slug: string) => (param === "sub" ? p.subcategory === slug : p.styles.includes(slug));

/** Facet options with at least one product, so a filter never leads to an empty page on its own. */
function useLiveFacets(products: Product[], facets: Facet[]) {
  return useMemo(
    () =>
      facets
        .map((f) => ({ ...f, options: f.options.filter((o) => products.some((p) => matches(p, f.param, o.slug))) }))
        .filter((f) => f.options.length > 1),
    [products, facets],
  );
}

function parse(sp: { get(name: string): string | null } | null, live: Facet[]): State {
  const pick = (param: Facet["param"]) => {
    const v = sp?.get(param) ?? "";
    return live.find((f) => f.param === param)?.options.some((o) => o.slug === v) ? v : "all";
  };
  return { sub: pick("sub"), style: pick("style") };
}

const apply = (products: Product[], s: State) => products.filter((p) => (s.sub === "all" || p.subcategory === s.sub) && (s.style === "all" || p.styles.includes(s.style)));

/** The facets a product carries, as label/value pairs (card detail line and WhatsApp message). */
export function facetAttributes(p: Product, facets: Facet[]): { label: string; value: string }[] {
  const find = (param: Facet["param"]) => facets.find((f) => f.param === param);
  const sub = find("sub");
  const style = find("style");
  const subName = p.subcategory ? sub?.options.find((o) => o.slug === p.subcategory)?.name : undefined;
  const styleNames = p.styles.flatMap((s) => style?.options.find((o) => o.slug === s)?.name ?? []);
  return [...(sub && subName ? [{ label: sub.label, value: subName }] : []), ...(style && styleNames.length ? [{ label: style.label, value: styleNames.slice(0, 2).join(", ") }] : [])];
}

/** A photo tile filter: picture + name, outlined when selected. */
function TileButton({ pressed, onClick, name, image }: { pressed: boolean; onClick: () => void; name: string; image?: Asset }) {
  return (
    <button type="button" aria-pressed={pressed} onClick={onClick} className="group w-[5.75rem] shrink-0 snap-start text-left sm:w-[6.75rem]">
      <span aria-hidden="true" className={cn("block p-0.5 outline outline-1 -outline-offset-1 transition-[outline-color] duration-300", pressed ? "outline-2 outline-oxblood" : "outline-transparent")}>
        {image ? (
          <PlateView asset={image} aspect="aspect-square" sizes="108px" hideLabel drawingClassName="opacity-80" />
        ) : (
          <span className="plate block aspect-square" />
        )}
      </span>
      <span className={cn("mt-1.5 block text-[0.8125rem] font-medium uppercase leading-tight tracking-[0.02em]", pressed ? "text-oxblood" : "text-ink group-hover:text-oxblood")}>{name}</span>
    </button>
  );
}

export function CategoryListing({ products, facets, categoryName, allImage, path }: Props) {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const live = useLiveFacets(products, facets);
  const key = searchParams?.toString() ?? "";

  // Local state for instant feedback; re-synced whenever the URL changes (e.g. a menu or homepage link).
  const [st, setSt] = useState(() => ({ key, value: parse(searchParams, live) }));
  let state = st.value;
  if (st.key !== key) {
    state = parse(searchParams, live);
    setSt({ key, value: state });
  }

  const update = (patch: Partial<State>) => {
    const next = { ...state, ...patch };
    setSt({ key, value: next });
    const qs = new URLSearchParams();
    if (next.sub !== "all") qs.set("sub", next.sub);
    if (next.style !== "all") qs.set("style", next.style);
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
      {live.length > 0 && (
        <div className="flex flex-col gap-6">
          {live.map((f) => {
            const value = f.param === "sub" ? state.sub : state.style;
            const id = `filter-${f.param}-label`;
            const visual = f.param === "sub";
            return (
              <div key={f.param} className="min-w-0">
                <p id={id} className="eyebrow mb-3 text-graphite">
                  {f.label}
                </p>
                <div
                  role="group"
                  aria-labelledby={id}
                  className={cn(
                    "rail -mx-[var(--gutter)] flex overflow-x-auto px-[var(--gutter)] pb-1 [scroll-padding-inline:var(--gutter)] md:mx-0 md:flex-wrap md:overflow-visible md:px-0",
                    visual ? "snap-x gap-3" : "gap-1.5",
                  )}
                >
                  {visual ? (
                    <>
                      <TileButton pressed={value === "all"} onClick={() => update({ sub: "all" })} name="All" image={allImage} />
                      {f.options.map((o) => (
                        <TileButton key={o.slug} pressed={value === o.slug} onClick={() => update({ sub: o.slug })} name={o.name} image={o.image} />
                      ))}
                    </>
                  ) : (
                    <>
                      <button type="button" className="chip shrink-0" aria-pressed={value === "all"} onClick={() => update({ [f.param]: "all" })}>
                        All
                      </button>
                      {f.options.map((o) => (
                        <button key={o.slug} type="button" className="chip shrink-0" aria-pressed={value === o.slug} onClick={() => update({ [f.param]: o.slug })}>
                          {o.name}
                        </button>
                      ))}
                    </>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      )}

      <div className="mt-8 flex flex-wrap items-center justify-between gap-x-6 gap-y-2 border-b border-ink/15 pb-3">
        <p className="meta text-graphite" aria-live="polite" aria-atomic="true">
          <span className="numeral mr-1.5 text-ink">{results.length}</span>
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
        <ul key={`${state.sub}-${state.style}`} className={cn("mt-8", GRID)}>
          {results.map((p, i) => (
            <li key={p.slug} className="card-enter" style={{ ["--i" as string]: Math.min(i, 8) }}>
              <ProductCard product={p} categoryName={categoryName} attributes={facetAttributes(p, facets)} />
            </li>
          ))}
        </ul>
      ) : (
        <div className="card-enter mt-8 grid place-items-center border border-ink/15 px-6 py-16 text-center md:py-24">
          <p className="display-s max-w-md">No {categoryName.toLowerCase()} match {activeNames.join(" + ") || "this selection"} yet.</p>
          <p className="mt-4 max-w-sm text-[0.9375rem] text-graphite">Everything is made to order — ask us about it anyway, or show all designs.</p>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <EnquiryButton request={{ context: "category", categoryName: [categoryName, ...activeNames].join(" — "), path }} label="Ask on WhatsApp" />
            <button type="button" className="btn btn-outline" onClick={() => update({ sub: "all", style: "all" })}>
              Show all
              <RotateCcw className="size-4" strokeWidth={1.25} aria-hidden="true" />
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

/**
 * Suspense fallback: the full, server-rendered catalogue, so every design is in the HTML
 * for crawlers and no-JS visitors.
 */
export function CategoryListingFallback({ products, facets, categoryName }: Pick<Props, "products" | "facets" | "categoryName">) {
  return (
    <div aria-busy="true">
      <div className="mt-8 border-b border-ink/15 pb-3">
        <p className="meta text-graphite">
          <span className="numeral mr-1.5 text-ink">{products.length}</span>
          {products.length === 1 ? "design" : "designs"}
        </p>
      </div>
      <ul className={cn("mt-8", GRID)}>
        {products.map((p) => (
          <li key={p.slug}>
            <ProductCard product={p} categoryName={categoryName} attributes={facetAttributes(p, facets)} />
          </li>
        ))}
      </ul>
    </div>
  );
}
