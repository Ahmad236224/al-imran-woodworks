"use client";

import Link from "next/link";
import { useRef, useState } from "react";
import { ArrowUpRight } from "lucide-react";
import { Plate } from "@/components/ui/Plate";
import type { MediaRef } from "@/data/assets";
import { cn } from "@/lib/cn";

export interface CollectionRow {
  slug: string;
  letter: string;
  name: string;
  headline: string;
  subcategories: string[];
  count: number;
  hero: MediaRef;
}

/**
 * Index-style collection navigation. On fine pointers a preview plate follows the cursor;
 * on touch, each row carries its own thumbnail, so nothing depends on hover.
 */
export function CollectionsIndex({ rows }: { rows: CollectionRow[] }) {
  const [active, setActive] = useState<number | null>(null);
  const wrap = useRef<HTMLDivElement>(null);
  const preview = useRef<HTMLDivElement>(null);

  const move = (e: React.PointerEvent) => {
    if (e.pointerType !== "mouse" || !wrap.current || !preview.current) return;
    const r = wrap.current.getBoundingClientRect();
    const x = e.clientX - r.left;
    const y = e.clientY - r.top;
    preview.current.style.transform = `translate3d(${x + 32}px, ${y - 180}px, 0)`;
  };

  return (
    <div ref={wrap} className="relative" onPointerMove={move} onPointerLeave={() => setActive(null)}>
      <ul className="border-t border-charcoal/15">
        {rows.map((row, i) => (
          <li key={row.slug} className="border-b border-charcoal/15">
            <Link
              href={`/collections/${row.slug}`}
              className="group grid grid-cols-[2.25rem_1fr_auto] items-center gap-x-4 gap-y-1 py-6 md:grid-cols-[4rem_minmax(0,5fr)_minmax(0,4fr)_auto] md:gap-x-8 md:py-8"
              onPointerEnter={(e) => e.pointerType === "mouse" && setActive(i)}
              onFocus={() => setActive(i)}
              onBlur={() => setActive(null)}
            >
              <span className="numeral self-start pt-2 text-lg text-walnut md:self-center md:pt-0">{row.letter}</span>
              <span className="min-w-0">
                <span className="display-s block transition-[transform,font-style] duration-700 ease-[var(--ease-craft)] group-hover:translate-x-2 md:group-hover:translate-x-4">
                  {row.name}
                </span>
                <span className="meta mt-2 block text-stone-ink md:hidden">{row.headline}</span>
              </span>
              <span className="col-start-2 row-start-2 meta hidden text-stone-ink md:col-start-3 md:row-start-1 md:block">
                {row.subcategories.slice(0, 4).join(" · ")}
                {row.subcategories.length > 4 ? " …" : ""}
              </span>
              <span className="col-start-3 row-span-2 row-start-1 flex items-center gap-4 md:col-start-4 md:row-span-1">
                <span className="relative block size-16 shrink-0 overflow-hidden sm:size-20 md:hidden">
                  <Plate media={row.hero} fill sizes="80px" hideLabel drawing={false} />
                </span>
                <span className="meta hidden whitespace-nowrap text-stone-ink md:inline">{row.count} {row.count === 1 ? "design" : "designs"}</span>
                <span className="grid size-11 place-items-center border border-charcoal/20 transition-colors duration-500 group-hover:border-charcoal group-hover:bg-charcoal group-hover:text-ivory max-md:hidden">
                  <ArrowUpRight className="size-4" strokeWidth={1.25} aria-hidden="true" />
                </span>
              </span>
            </Link>
          </li>
        ))}
      </ul>

      {/* cursor-following preview (mouse only) */}
      <div
        ref={preview}
        aria-hidden="true"
        className="pointer-events-none absolute left-0 top-0 z-10 hidden w-[19rem] transition-[transform] duration-500 ease-[var(--ease-craft)] [@media(pointer:fine)]:md:block"
      >
        <div className={cn("relative aspect-[4/5] transition-[opacity,clip-path] duration-700 ease-[var(--ease-craft)]", active === null ? "opacity-0 [clip-path:inset(12%_12%_12%_12%)]" : "opacity-100 [clip-path:inset(0)]")}>
          {rows.map((row, i) => (
            <div key={row.slug} className={cn("absolute inset-0 transition-opacity duration-500", active === i ? "opacity-100" : "opacity-0")}>
              <Plate media={row.hero} fill sizes="304px" hideLabel />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
