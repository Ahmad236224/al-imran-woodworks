import Link from "next/link";
import { Plate } from "@/components/ui/Plate";
import { productHref } from "@/lib/catalogue";
import { cn } from "@/lib/cn";
import type { Product } from "@/types/catalogue";

interface Props {
  product: Product;
  /** Facet label shown under the name, e.g. "MDF" or "Carved · Traditional". */
  facetLabel?: string;
  /** Catalogue position, rendered as "(01)". */
  index?: number;
  sizes?: string;
  aspect?: string;
  className?: string;
  style?: React.CSSProperties;
  headingLevel?: "h2" | "h3";
}

/**
 * Catalogue card: a large photograph and a quiet caption, in the manner of a design-house catalogue.
 * No prices, ratings, badges or stock; the model number carries the identity.
 */
export function ProductCard({
  product,
  facetLabel,
  index,
  sizes = "(min-width: 1024px) 30vw, (min-width: 480px) 46vw, 100vw",
  aspect = "aspect-[4/5]",
  className,
  style,
  headingLevel = "h3",
}: Props) {
  const Heading = headingLevel;
  const media = product.gallery[0];
  return (
    <article className={cn("group relative", className)} style={style}>
      <Link href={productHref(product.slug)} className="block outline-offset-4" aria-label={product.modelNumber ? `${product.name}, model ${product.modelNumber}` : product.name}>
        {media && <Plate media={media} aspect={aspect} sizes={sizes} zoom drawingClassName="opacity-90" />}
        <div className="mt-3 flex items-start justify-between gap-4">
          <Heading className="min-w-0">
            {product.modelNumber ? (
              <span className="block text-[0.9375rem] font-medium uppercase tracking-[-0.01em]">
                {product.name} <span className="font-mono font-normal text-oxblood">{product.modelNumber}</span>
              </span>
            ) : (
              <span className="block text-[0.9375rem] font-medium uppercase tracking-[-0.01em]">
                <span className="link-reveal">{product.name}</span>
              </span>
            )}
            <span className="meta mt-0.5 block text-graphite">{product.kind === "model" ? "Catalogue model" : (facetLabel ?? "Made to order")}</span>
          </Heading>
          {typeof index === "number" && <span className="index shrink-0 pt-1 text-graphite">({String(index + 1).padStart(2, "0")})</span>}
        </div>
      </Link>
    </article>
  );
}
