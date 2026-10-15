import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { Plate } from "@/components/ui/Plate";
import { productHref } from "@/lib/catalogue";
import { cn } from "@/lib/cn";
import type { Product } from "@/types/catalogue";

interface Props {
  product: Product;
  /** Subcategory display name, shown as the eyebrow. */
  subcategoryName?: string;
  /** Catalogue position, rendered as "01". */
  index?: number;
  sizes?: string;
  className?: string;
  style?: React.CSSProperties;
  headingLevel?: "h2" | "h3";
}

/**
 * Catalogue card: a large plate and a quiet caption. Deliberately not a shop tile —
 * no prices, ratings, badges or stock; the model number carries the identity.
 */
export function ProductCard({ product, subcategoryName, index, sizes = "(min-width: 1024px) 30vw, (min-width: 480px) 46vw, 100vw", className, style, headingLevel = "h3" }: Props) {
  const Heading = headingLevel;
  const media = product.gallery[0];
  return (
    <article className={cn("group relative", className)} style={style}>
      <Link href={productHref(product.slug)} className="block outline-offset-4" aria-label={product.modelNumber ? `${product.name}, model ${product.modelNumber}` : product.name}>
        {media && <Plate media={media} aspect="aspect-[4/5]" sizes={sizes} zoom drawingClassName="opacity-90" />}
        <div className="mt-5 flex items-baseline justify-between gap-4 border-t border-charcoal/15 pt-4">
          <p className="eyebrow min-w-0 truncate text-walnut">
            {typeof index === "number" && <span className="numeral mr-3 text-[0.8rem] tracking-normal text-stone-ink">{String(index + 1).padStart(2, "0")}</span>}
            {product.kind === "model" ? "Catalogue model" : subcategoryName ?? "Made to order"}
          </p>
          <ArrowUpRight
            className="size-4 shrink-0 -translate-x-1 translate-y-1 text-charcoal opacity-0 transition-all duration-500 ease-craft group-hover:translate-x-0 group-hover:translate-y-0 group-hover:opacity-100"
            strokeWidth={1.25}
            aria-hidden="true"
          />
        </div>
        <Heading className="mt-3">
          {product.modelNumber ? (
            <>
              <span className="meta block text-stone-ink">{product.name}</span>
              <span className="numeral display-s mt-1 block">{product.modelNumber}</span>
            </>
          ) : (
            <span className="title block">
              <span className="link-reveal">{product.name}</span>
            </span>
          )}
        </Heading>
        <p className="mt-2 line-clamp-2 max-w-[28rem] text-[0.9375rem] leading-relaxed text-stone-ink">{product.shortDescription}</p>
      </Link>
    </article>
  );
}
