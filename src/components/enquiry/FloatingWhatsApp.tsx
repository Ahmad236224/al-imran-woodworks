"use client";

import { usePathname } from "next/navigation";
import { WhatsAppIcon } from "@/components/icons/WhatsAppIcon";
import { cn } from "@/lib/cn";
import { useEnquiry } from "./EnquiryProvider";

/**
 * Round WhatsApp button pinned to the bottom-right of every page. Opens the enquiry sheet
 * for the current page. Hidden on mobile product pages, which have their own sticky Enquire bar.
 */
export function FloatingWhatsApp() {
  const { open } = useEnquiry();
  const pathname = usePathname() ?? "/";
  const onProduct = pathname.startsWith("/products/");
  return (
    <a
      href="/contact"
      role="button"
      aria-label="Chat with us on WhatsApp"
      data-enquiry="general"
      onClick={(e) => {
        e.preventDefault();
        open({ context: "general", path: pathname });
      }}
      className={cn(
        "fixed bottom-[max(1.25rem,env(safe-area-inset-bottom))] right-4 z-30 size-14 items-center justify-center rounded-full bg-[#25D366] text-white shadow-[0_8px_24px_rgba(0,0,0,.25)] transition-transform duration-300 hover:scale-105 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#25D366] md:right-6 md:size-[3.75rem]",
        onProduct ? "hidden lg:flex" : "flex",
      )}
    >
      <WhatsAppIcon className="size-7 md:size-8" />
    </a>
  );
}
