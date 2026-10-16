"use client";

import { useEffect, useRef, useState } from "react";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { cn } from "@/lib/cn";

/** Horizontal scroll-snap rail with accessible previous/next controls. Swipe on touch. */
export function Rail({
  children,
  label,
  className,
  tone = "light",
  heading,
}: {
  children: React.ReactNode;
  label: string;
  className?: string;
  tone?: "light" | "dark";
  /** Optional title shown on the same row as the previous/next buttons. */
  heading?: React.ReactNode;
}) {
  const track = useRef<HTMLDivElement>(null);
  const [edge, setEdge] = useState({ start: true, end: false });

  useEffect(() => {
    const el = track.current;
    if (!el) return;
    const update = () => setEdge({ start: el.scrollLeft < 8, end: el.scrollLeft + el.clientWidth >= el.scrollWidth - 8 });
    update();
    el.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      el.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, []);

  const step = (dir: 1 | -1) => {
    const el = track.current;
    if (!el) return;
    const item = el.querySelector<HTMLElement>("[data-rail-item]");
    const amount = item ? item.offsetWidth + 24 : el.clientWidth * 0.8;
    el.scrollBy({ left: dir * amount, behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" });
  };

  const btn = cn(
    "grid size-12 place-items-center border transition-colors duration-500 disabled:opacity-30",
    tone === "dark" ? "border-ivory/25 hover:enabled:bg-ivory hover:enabled:text-ebony" : "border-charcoal/20 hover:enabled:bg-charcoal hover:enabled:text-ivory",
  );

  return (
    <div className={className}>
      <div className={cn("mb-8 flex items-end gap-4", heading ? "justify-between" : "justify-end")}>
        {heading}
        <div className="flex shrink-0 gap-2">
        <button type="button" className={btn} onClick={() => step(-1)} disabled={edge.start} aria-label={`Previous — ${label}`}>
          <ArrowLeft className="size-4" strokeWidth={1.25} aria-hidden="true" />
        </button>
        <button type="button" className={btn} onClick={() => step(1)} disabled={edge.end} aria-label={`Next — ${label}`}>
          <ArrowRight className="size-4" strokeWidth={1.25} aria-hidden="true" />
        </button>
        </div>
      </div>
      <div
        ref={track}
        role="region"
        aria-label={label}
        tabIndex={0}
        className="rail -mx-[var(--gutter)] flex snap-x snap-mandatory gap-6 overflow-x-auto scroll-px-[var(--gutter)] px-[var(--gutter)] pb-2 focus-visible:outline-offset-[-2px]"
      >
        {children}
      </div>
    </div>
  );
}
