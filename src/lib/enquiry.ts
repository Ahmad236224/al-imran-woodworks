import type { EnquiryRequest } from "@/components/enquiry/EnquiryProvider";
import type { Product } from "@/types/catalogue";

/**
 * The WhatsApp enquiry for one product, identical wherever it is opened from
 * (product page, catalogue card, homepage), so every message names the design the same way.
 * Used by client components too, so it must not import the catalogue data.
 */
export function productEnquiry(product: Product, categoryName: string, attributes: { label: string; value: string }[] = []): EnquiryRequest {
  return {
    context: "product",
    productName: product.name,
    modelNumber: product.modelNumber ?? undefined,
    categoryName,
    attributes,
    path: `/products/${product.slug}`,
    finishOptions: product.enquiry.finishes,
    sizeOptions: product.enquiry.sizes,
    askQuantity: product.enquiry.askQuantity,
  };
}
