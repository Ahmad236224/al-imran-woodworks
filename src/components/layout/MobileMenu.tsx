"use client";

import Link from "next/link";
import { useEffect, useRef } from "react";
import { ArrowUpRight } from "lucide-react";
import { primaryNav, contactNav } from "@/config/navigation";
import { business } from "@/config/site";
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

  return (
    <div
      id="mobile-menu"
      ref={panel}
      aria-hidden={!open}
      inert={!open}
      className={cn(
        "fixed inset-0 z-40 flex flex-col overflow-y-auto bg-ebony text-ivory transition-[opacity,visibility] duration-500 lg:hidden",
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
                className="group flex items-baseline gap-4 border-b border-ivory/10 py-3"
                onClick={onClose}
              >
                <span className="numeral w-6 text-sm text-mist">{String(i + 1).padStart(2, "0")}</span>
                <span className="font-serif text-[2.1rem] leading-tight transition-colors group-hover:text-bronze-light group-aria-[current=page]:text-bronze-light">
                  {item.label}
                </span>
              </Link>
            </li>
          ))}
        </ol>

        <div className="mt-auto grid gap-6 pt-12">
          <p className="eyebrow text-mist">Follow the workshop</p>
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
