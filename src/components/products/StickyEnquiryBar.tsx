"use client";

import { useEffect, useState } from "react";
import { EnquiryButton } from "@/components/enquiry/EnquiryButton";
import type { EnquiryRequest } from "@/components/enquiry/EnquiryProvider";
import { cn } from "@/lib/cn";

interface Props {
  /** id of the primary CTA; the bar appears once it has scrolled above the viewport. */
  anchorId: string;
  title: string;
  modelNumber: string | null;
  request: EnquiryRequest;
}

/**
 * Mobile-only enquiry bar. Appears after the main CTA scrolls out of view and steps aside again
 * when any [data-sticky-hide] block or the footer is on screen, so it never covers content for good.
 */
export function StickyEnquiryBar({ anchorId, title, modelNumber, request }: Props) {
  const [pastCta, setPastCta] = useState(false);
  const [blocked, setBlocked] = useState(false);

  useEffect(() => {
    const anchor = document.getElementById(anchorId);
    if (!anchor) return;
    const ctaObs = new IntersectionObserver(([entry]) => {
      if (entry) setPastCta(!entry.isIntersecting && entry.boundingClientRect.top < 0);
    });
    ctaObs.observe(anchor);

    const visible = new Set<Element>();
    const hideObs = new IntersectionObserver((entries) => {
      entries.forEach((e) => (e.isIntersecting ? visible.add(e.target) : visible.delete(e.target)));
      setBlocked(visible.size > 0);
    });
    document.querySelectorAll("[data-sticky-hide], #site-footer").forEach((el) => hideObs.observe(el));
    return () => {
      ctaObs.disconnect();
      hideObs.disconnect();
    };
  }, [anchorId]);

  const show = pastCta && !blocked;

  return (
    <div
      aria-hidden={!show}
      inert={!show}
      className={cn(
        "fixed inset-x-0 bottom-0 z-40 border-t border-linen bg-ivory/95 backdrop-blur-sm transition-transform duration-500 ease-craft lg:hidden",
        show ? "translate-y-0" : "translate-y-full",
      )}
    >
      <div className="shell flex items-center justify-between gap-4 pb-[max(0.75rem,env(safe-area-inset-bottom))] pt-3">
        <div className="min-w-0">
          <p className="eyebrow truncate text-walnut">{modelNumber ? "Model" : "Enquire about"}</p>
          <p className={cn("truncate", modelNumber ? "numeral text-[1.35rem] leading-tight" : "font-serif text-[1.15rem] leading-tight")}>{modelNumber ?? title}</p>
        </div>
        <EnquiryButton request={request} label="Enquire" className="shrink-0 !px-5" />
      </div>
    </div>
  );
}
