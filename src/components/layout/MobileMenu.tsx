"use client";

import Link from "next/link";
import { useEffect, useRef } from "react";
import { ArrowUpRight } from "lucide-react";
import { primaryNav, contactNav } from "@/config/navigation";
import { business } from "@/config/site";
import { getCategories, categoryHref } from "@/lib/catalogue";
import { cn } from "@/lib/cn";

/**
 * Full-screen mobile navigation. While open, the page behind is made `inert`
 * (no focus, no clicks, hidden from assistive tech) and Escape closes it.
 */
export function MobileMenu({ open, onClose, pathname }: { open: boolean; onClose: () => void; pathname: string }) {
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
      panel.current?.querySelector<HTMLElement>("a")?.focus({ preventScroll: true });
      const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
      window.addEventListener("keydown", onKey);
      return () => {
        window.removeEventListener("keydown", onKey);
        targets.forEach((t) => t.removeAttribute("inert"));
        document.documentElement.style.overflow = "";
      };
    }
  }, [open, onClose]);

  const items = [...primaryNav, contactNav];
  const categories = getCategories();

  return (
    <div
      id="mobile-menu"
      ref={panel}
      aria-hidden={!open}
      inert={!open}
      className={cn(
        "fixed inset-0 z-40 flex flex-col overflow-y-auto bg-ink text-bone transition-[opacity,visibility] duration-500 lg:hidden",
        open ? "visible opacity-100" : "invisible opacity-0",
      )}
    >
      <nav aria-label="Mobile" className="shell flex flex-1 flex-col pb-10 pt-[calc(var(--header-h)+2rem)]">
        <ol className="space-y-1">
          {items.map((item, i) => (
            <li
              key={item.href}
              className={cn("transition-[opacity,transform] duration-700 ease-[var(--ease-craft)]", open ? "translate-y-0 opacity-100" : "translate-y-4 opacity-0")}
              style={{ transitionDelay: open ? `${80 + i * 45}ms` : "0ms" }}
            >
              <Link
                href={item.href}
                aria-current={pathname === item.href || pathname.startsWith(`${item.href}/`) ? "page" : undefined}
                className="group flex items-baseline justify-between gap-4 py-1.5"
                onClick={onClose}
              >
                <span className="text-[clamp(2.4rem,11vw,3.5rem)] font-semibold uppercase leading-[0.95] tracking-[-0.05em] transition-colors group-hover:text-blush group-aria-[current=page]:text-blush">
                  {item.label}
                </span>
                <span className="index text-ash">({String(i + 1).padStart(2, "0")})</span>
              </Link>
            </li>
          ))}
        </ol>

        <div className="mt-10 border-t border-bone/15 pt-6">
          <p className="eyebrow text-ash">Collections</p>
          <ul className="mt-4 grid grid-cols-2 gap-x-6 gap-y-1">
            {categories.map((c) => (
              <li key={c.slug}>
                <Link href={categoryHref(c.slug)} onClick={onClose} className="flex min-h-11 items-center text-[0.9375rem]">
                  {c.name}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div className="mt-auto grid gap-4 pt-10">
          <p className="eyebrow text-ash">Follow the workshop</p>
          <ul className="flex flex-wrap gap-x-8 gap-y-3">
            {[business.social.instagram, business.social.facebook].map((s) => (
              <li key={s.url}>
                <a href={s.url} target="_blank" rel="noopener noreferrer" className="link-line inline-flex items-center gap-1.5 text-sm">
                  {s.label}
                  <ArrowUpRight className="size-3.5" strokeWidth={1.25} aria-hidden="true" />
                </a>
              </li>
            ))}
          </ul>
        </div>
      </nav>
    </div>
  );
}
