import Link from "next/link";
import { PlateView } from "@/components/ui/PlateView";
import { EnquiryButton } from "@/components/enquiry/EnquiryButton";
import { productEnquiry } from "@/lib/enquiry";
import { cn } from "@/lib/cn";
import type { Product } from "@/types/catalogue";

interface Props {
  product: Product;
  /** Category name, used in the card's detail line and the WhatsApp message. */
  categoryName: string;
  /** Facets the product carries, e.g. [{ label: "Type", value: "MDF" }]. Shown under the name and sent in the message. */
  attributes?: { label: string; value: string }[];
  sizes?: string;
  aspect?: string;
  className?: string;
  style?: React.CSSProperties;
  headingLevel?: "h2" | "h3";
  /** Load the photograph eagerly (first cards above the fold). */
  priority?: boolean;
}

/**
 * Product card: a large photograph, the name, one line of detail and an "Enquire on WhatsApp" button.
 * No prices, ratings, badges or stock; the model number carries the identity.
 */
export function ProductCard({
  product,
  categoryName,
  attributes = [],
  sizes = "(min-width: 1024px) 30vw, (min-width: 480px) 46vw, 100vw",
  aspect,
  className,
  style,
  headingLevel = "h3",
  priority,
}: Props) {
  const Heading = headingLevel;
  const media = product.gallery[0];
  // Frame follows the photograph: wide photos (beds, dewan) get a landscape card, doors stay tall.
  const frame = aspect ?? (media?.width && media.height && media.width > media.height ? "aspect-[4/3]" : "aspect-[4/5]");
  const detail = attributes.length ? attributes.map((a) => a.value).join(" · ") : categoryName;
  const name = product.modelNumber ? `${product.name} ${product.modelNumber}` : product.name;
  return (
    <article className={cn("group relative flex h-full flex-col", className)} style={style}>
      <Link href={`/products/${product.slug}`} className="block flex-1 outline-offset-4" aria-label={product.modelNumber ? `${product.name}, model ${product.modelNumber}` : product.name}>
        {media && <PlateView asset={media} aspect={frame} sizes={sizes} zoom priority={priority} drawingClassName="opacity-90" />}
        <Heading className="mt-3 text-[1rem] font-medium uppercase leading-snug tracking-[-0.01em]">
          {product.modelNumber ? (
            <>
              {product.name} <span className="font-mono font-normal text-oxblood">{product.modelNumber}</span>
            </>
          ) : (
            <span className="link-reveal">{product.name}</span>
          )}
        </Heading>
        <p className="meta mt-0.5 text-graphite">{detail}</p>
      </Link>
      <EnquiryButton
        request={productEnquiry(product, categoryName, attributes)}
        variant="outline"
        label="Enquire on WhatsApp"
        ariaLabel={`Enquire on WhatsApp about ${name}`}
        className="mt-3.5 w-full !min-h-11 !gap-2 !px-3 !tracking-[0.06em]"
      />
    </article>
  );
}
