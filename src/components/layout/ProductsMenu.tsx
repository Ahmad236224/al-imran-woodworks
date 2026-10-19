"use client";

import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { PlateView } from "@/components/ui/PlateView";
import { productsNav, type MenuService } from "@/config/navigation";
import { cn } from "@/lib/cn";

interface Props {
  services: MenuService[];
  open: boolean;
  /** Called after any link is followed, so the panel always closes on navigation. */
  onNavigate: () => void;
}

/**
 * Desktop Products panel (≥ 1024px): the nine categories as photo tiles, one click from anywhere.
 * A disclosure panel of plain links (not an ARIA "menu"), so Tab / Shift+Tab move through it naturally.
 * Photos are only rendered while open, so closed pages never download them.
 */
export function ProductsMenu({ services, open, onNavigate }: Props) {
  return (
    <div
      id="products-menu"
      aria-labelledby="products-trigger"
      role="region"
      inert={!open}
      className={cn(
        "absolute inset-x-0 top-full hidden max-h-[calc(100svh-var(--header-h))] overflow-y-auto border-t border-ink/10 bg-bone text-ink shadow-[0_24px_48px_-24px_rgba(23,23,22,.25)] duration-300 ease-[var(--ease-craft)] lg:block",
        // Visibility switches instantly on open (so a fast Tab never skips the panel) and is delayed on close.
        open ? "visible opacity-100 transition-opacity" : "invisible opacity-0 transition-[opacity,visibility]",
      )}
    >
      <div className="shell py-[clamp(1.5rem,1rem+1vw,2.25rem)]">
        <ul aria-label="Products" className="grid grid-cols-9 gap-[clamp(0.5rem,0.2rem+0.6vw,1rem)]">
          {services.map((s) => (
            <li key={s.slug}>
              <Link href={s.href} onClick={onNavigate} className="group block">
                {open && s.image ? (
                  <PlateView asset={s.image} aspect="aspect-[4/5]" sizes="11vw" zoom hideLabel />
                ) : (
                  <div className="plate aspect-[4/5]" aria-hidden="true" />
                )}
                <span className="mt-2.5 block text-[0.8125rem] font-medium uppercase leading-tight tracking-[-0.01em] transition-colors duration-300 group-hover:text-oxblood">
                  {s.label}
                </span>
              </Link>
            </li>
          ))}
        </ul>
        <Link href={productsNav.href} onClick={onNavigate} className="eyebrow group mt-5 inline-flex min-h-11 items-center gap-2">
          <span className="link-reveal py-1">All products</span>
          <ArrowRight className="size-3.5 transition-transform duration-300 group-hover:translate-x-1" strokeWidth={1.25} aria-hidden="true" />
        </Link>
      </div>
    </div>
  );
}
