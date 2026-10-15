"use client";

import { ArrowRight, MessageCircle } from "lucide-react";
import { useEnquiry, type EnquiryRequest } from "./EnquiryProvider";
import { cn } from "@/lib/cn";

interface Props {
  request: EnquiryRequest;
  label?: string;
  variant?: "solid" | "outline" | "light" | "ghost" | "text";
  className?: string;
  icon?: "whatsapp" | "arrow" | "none";
}

/**
 * Opens the WhatsApp enquiry sheet with context. Rendered as a real link to /contact so it
 * still leads somewhere useful before hydration or if scripting fails.
 */
export function EnquiryButton({ request, label = "Enquire on WhatsApp", variant = "solid", className, icon = "whatsapp" }: Props) {
  const { open } = useEnquiry();
  const Icon = icon === "whatsapp" ? MessageCircle : icon === "arrow" ? ArrowRight : null;
  return (
    <a
      href="/contact"
      role="button"
      data-enquiry={request.context}
      onClick={(e) => {
        e.preventDefault();
        open(request);
      }}
      onKeyDown={(e) => {
        if (e.key === " ") {
          e.preventDefault();
          open(request);
        }
      }}
      className={cn(variant === "text" ? "link-line eyebrow inline-flex items-center gap-2" : `btn btn-${variant}`, className)}
    >
      {label}
      {Icon && <Icon className="size-4" strokeWidth={1.25} aria-hidden="true" />}
    </a>
  );
}
