"use client";

import Link from "next/link";
import { useEffect, useRef } from "react";
import { ArrowUpRight } from "lucide-react";
import { PlateView } from "@/components/ui/PlateView";
import { EnquiryButton } from "@/components/enquiry/EnquiryButton";
import { homeNav, productsNav, aboutNav, contactNav, type MenuService } from "@/config/navigation";
import { business } from "@/config/site";
import { cn } from "@/lib/cn";

const BIG = "text-[clamp(2rem,9vw,3rem)] font-semibold uppercase leading-[0.95] tracking-[-0.05em] transition-colors";

/**
 * Full-screen mobile navigation (< 1024px). Everything is one tap away: no accordions.
 * While open, the page behind is made `inert` (no focus, no clicks, hidden from assistive tech) and Escape closes it.
 * Category thumbnails are only rendered while the menu is open, so they cost nothing on page load.
 */
export function MobileMenu({ open, onClose, pathname, services }: { open: boolean; onClose: () => void; pathname: string; services: MenuService[] }) {
  const panel = useRef<HTMLDivElement>(null);
  const lastPath = useRef(pathname);

  // Close when the route changes.
  useEffect(() => {
    if (lastPath.current !== pathname) {
      lastPath.current = pathname;
      onClose();
    }
  }, [pathname, onClose]);

  useEffect(() => {
    const targets = Array.from(document.querySelectorAll<HTMLElement>("#main, #site-footer"));
    if (open) {
      targets.forEach((t) => t.setAttribute("inert", ""));
      document.documentElement.style.overflow = "hidden";
      panel.current?.scrollTo(0, 0);
      panel.current?.querySelector<HTMLElement>("a")?.focus({ preventScroll: true });
      const onKey = (e: KeyboardEvent) => {
        if (e.key !== "Escape") return;
        onClose();
        document.querySelector<HTMLElement>("button[aria-controls='mobile-menu']")?.focus();
      };
      window.addEventListener("keydown", onKey);
      return () => {
        window.removeEventListener("keydown", onKey);
        targets.forEach((t) => t.removeAttribute("inert"));
        document.documentElement.style.overflow = "";
      };
    }
  }, [open, onClose]);

  const isCurrent = (href: string) => (href === "/" ? pathname === "/" : pathname === href || pathname.startsWith(`${href}/`));
  const bigLink = (item: { label: string; href: string }) => (
    <Link href={item.href} aria-current={isCurrent(item.href) ? "page" : undefined} className="group flex min-h-14 items-center" onClick={onClose}>
      <span className={cn(BIG, "group-hover:text-blush group-aria-[current=page]:text-blush")}>{item.label}</span>
    </Link>
  );

  return (
    <div
      id="mobile-menu"
      ref={panel}
      aria-hidden={!open}
      inert={!open}
      className={cn(
        "fixed inset-0 z-40 flex flex-col overflow-y-auto overscroll-contain bg-ink text-bone transition-[opacity,visibility] duration-300 lg:hidden",
        open ? "visible opacity-100" : "invisible opacity-0",
      )}
    >
      <nav aria-label="Mobile" className="shell flex flex-1 flex-col pb-10 pt-[calc(var(--header-h)+1rem)]">
        <ul>
          <li>{bigLink(homeNav)}</li>
          <li className="mt-2">
            {bigLink(productsNav)}
            <ul aria-label="Products" className="mt-2 grid grid-cols-1 border-t border-bone/15 xs:grid-cols-2 xs:gap-x-6">
              {services.map((s) => (
                <li key={s.slug} className="border-b border-bone/15">
                  <Link
                    href={s.href}
                    onClick={onClose}
                    aria-current={isCurrent(s.href) ? "page" : undefined}
                    className="flex min-h-14 items-center gap-3.5 py-1.5 text-[1.0625rem] font-medium hover:text-blush aria-[current=page]:text-blush"
                  >
                    {open && s.image ? (
                      <PlateView asset={s.image} aspect="aspect-square" sizes="48px" hideLabel className="w-11 shrink-0" />
                    ) : (
                      <span aria-hidden="true" className="plate aspect-square w-11 shrink-0" />
                    )}
                    {s.label}
                  </Link>
                </li>
              ))}
            </ul>
          </li>
          <li className="mt-4">{bigLink(aboutNav)}</li>
          <li>{bigLink(contactNav)}</li>
        </ul>

        <div className="mt-auto grid gap-5 pt-10">
          <EnquiryButton request={{ context: "general", path: pathname }} variant="light" label="Enquire on WhatsApp" className="w-full" />
          <ul className="flex flex-wrap gap-x-8 gap-y-3">
            {[business.social.instagram, business.social.facebook].map((s) => (
              <li key={s.url}>
                <a href={s.url} target="_blank" rel="noopener noreferrer" className="link-line inline-flex min-h-11 items-center gap-1.5 text-sm">
                  {s.label}
                  <ArrowUpRight className="size-3.5" strokeWidth={1.25} aria-hidden="true" />
                  <span className="sr-only">(opens in a new tab)</span>
                </a>
              </li>
            ))}
          </ul>
        </div>
      </nav>
    </div>
  );
}
