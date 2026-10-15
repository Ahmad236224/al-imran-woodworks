import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Plate } from "@/components/ui/Plate";
import { AccentHeadline } from "./AccentHeadline";
import { categoryHref } from "@/lib/catalogue";
import { cn } from "@/lib/cn";
import type { Category } from "@/types/catalogue";

interface TextProps {
  category: Category;
  count: number;
  tone?: "light" | "dark";
  className?: string;
  /** Compact chapters (paired layouts) list fewer subcategories inline. */
  compact?: boolean;
}

/** The written half of a collection chapter: letter, name, headline, intro, families, link. */
export function ChapterText({ category, count, tone = "light", className, compact }: TextProps) {
  const dark = tone === "dark";
  const accent = dark ? "text-bronze-light" : "text-walnut";
  const muted = dark ? "text-mist" : "text-stone-ink";
  const rule = dark ? "border-ivory/15" : "border-charcoal/15";
  return (
    <div className={className}>
      <div className={cn("flex items-baseline justify-between gap-6 border-b pb-4", rule)}>
        <p className={cn("eyebrow", accent)}>Collection {category.letter}</p>
        <p className={cn("meta", muted)}>
          <span className={cn("numeral text-[1rem]", dark ? "text-ivory" : "text-charcoal")}>{count}</span> {count === 1 ? "design" : "designs"}
        </p>
      </div>
      <div className="mt-8 flex items-start gap-5 md:gap-7">
        <span aria-hidden="true" className={cn("numeral -mt-[0.12em] text-[clamp(3.5rem,2.4rem+4vw,6.5rem)] leading-[0.85]", accent)}>
          {category.letter}
        </span>
        <div className="min-w-0">
          <h2 className={compact ? "display-s" : "display-m"}>
            <Link href={categoryHref(category.slug)} className="transition-opacity duration-500 hover:opacity-80">
              {category.name}
            </Link>
          </h2>
        </div>
      </div>
      <p className={cn("mt-6 font-serif text-[clamp(1.3rem,1.1rem+0.7vw,1.75rem)] leading-snug", muted)}>
        <AccentHeadline text={category.headline} tone={tone} />
      </p>
      <p className={cn("measure mt-5 text-[1rem] leading-[1.75]", dark ? "text-ivory/90" : "text-charcoal")}>{category.intro}</p>
      <ul className={cn("mt-7 flex flex-wrap gap-x-1 gap-y-1 text-[0.8125rem] leading-relaxed", muted)} aria-label={`${category.navLabel} families`}>
        {category.subcategories.map((s, i) => (
          <li key={s.slug} className="whitespace-nowrap">
            {s.name}
            {i < category.subcategories.length - 1 && (
              <span aria-hidden="true" className="mx-2 opacity-50">
                /
              </span>
            )}
          </li>
        ))}
      </ul>
      <Link href={categoryHref(category.slug)} className={cn("btn mt-9", dark ? "btn-ghost" : "btn-outline")}>
        Explore {category.navLabel}
        <span className="sr-only">: {category.name}</span>
        <ArrowRight className="size-4" strokeWidth={1.25} aria-hidden="true" />
      </Link>
    </div>
  );
}

/** A plate that links to the collection, with a hover zoom. */
export function ChapterPlate({
  category,
  aspect,
  sizes,
  className,
  parallax,
  caption = true,
  tone = "light",
}: {
  category: Category;
  aspect: string;
  sizes: string;
  className?: string;
  parallax?: number;
  caption?: boolean;
  tone?: "light" | "dark";
}) {
  return (
    <Link href={categoryHref(category.slug)} className={cn("group block", className)} tabIndex={-1} aria-hidden="true">
      <Plate media={category.hero} aspect={aspect} sizes={sizes} zoom reveal="mask" parallax={parallax} />
      {caption && (
        <p className={cn("meta mt-3 flex justify-between", tone === "dark" ? "text-mist" : "text-stone-ink")}>
          <span>
            Plate <span className="numeral">{category.letter}</span>
          </span>
          <span>{category.navLabel}</span>
        </p>
      )}
    </Link>
  );
}
