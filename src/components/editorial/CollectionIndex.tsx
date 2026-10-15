import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { getCategories, categoryHref } from "@/lib/catalogue";
import { cn } from "@/lib/cn";

/** Typographic index of the collections: letter, name, intro. */
export function CollectionIndex({ tone = "light" }: { tone?: "light" | "dark" }) {
  const dark = tone === "dark";
  return (
    <ul className={cn("border-t", dark ? "border-ivory/15" : "border-charcoal/15")}>
      {getCategories().map((c) => (
        <li key={c.slug} className={cn("border-b", dark ? "border-ivory/15" : "border-charcoal/15")}>
          <Link href={categoryHref(c.slug)} className="group grid-editorial items-baseline gap-y-2 py-6 md:py-8">
            <span className={cn("numeral col-span-1 text-[1.25rem]", dark ? "text-bronze-light" : "text-walnut")}>{c.letter}</span>
            <span className="display-s col-span-3 transition-transform duration-700 ease-[var(--ease-craft)] group-hover:translate-x-2 md:col-span-5">
              {c.name}
            </span>
            <span className={cn("col-span-4 col-start-1 text-[0.9375rem] md:col-span-5 md:col-start-7", dark ? "text-mist" : "text-stone-ink")}>
              {c.intro}
            </span>
            <span aria-hidden="true" className="hidden justify-self-end md:col-span-1 md:block">
              <ArrowUpRight className="size-5 transition-transform duration-500 group-hover:-translate-y-1 group-hover:translate-x-1" strokeWidth={1} />
            </span>
          </Link>
        </li>
      ))}
    </ul>
  );
}
