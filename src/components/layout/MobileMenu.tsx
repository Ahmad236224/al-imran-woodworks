"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { ArrowUpRight, Plus } from "lucide-react";
import { primaryNav, projectsNav, contactNav, servicesNav, doorTypesNav, serviceHref, doorTypeHref } from "@/config/navigation";
import { business } from "@/config/site";
import { cn } from "@/lib/cn";

/** Height-animating disclosure body. Collapsed content is inert, so it is never focusable or read out. */
function Collapse({ id, open, children }: { id: string; open: boolean; children: React.ReactNode }) {
  return (
    <div id={id} inert={!open} className={cn("grid transition-[grid-template-rows] duration-500 ease-[var(--ease-craft)]", open ? "grid-rows-[1fr]" : "grid-rows-[0fr]")}>
      <div className="min-h-0 overflow-hidden">{children}</div>
    </div>
  );
}

const BIG = "text-[clamp(2.4rem,11vw,3.5rem)] font-semibold uppercase leading-[0.95] tracking-[-0.05em] transition-colors";

/**
 * Full-screen mobile navigation (< 1024px). While open, the page behind is made `inert`
 * (no focus, no clicks, hidden from assistive tech) and Escape closes it.
 * Services and Doors expand as accordions.
 */
export function MobileMenu({ open, onClose, pathname }: { open: boolean; onClose: () => void; pathname: string }) {
  const panel = useRef<HTMLDivElement>(null);
  const lastPath = useRef(pathname);
  const [servicesOpen, setServicesOpen] = useState(false);
  const [doorsOpen, setDoorsOpen] = useState(false);
  const [wasOpen, setWasOpen] = useState(open);

  // Reset the accordions whenever the menu closes (state adjusted during render, not in an effect).
  if (wasOpen !== open) {
    setWasOpen(open);
    if (!open) {
      setServicesOpen(false);
      setDoorsOpen(false);
    }
  }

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
  const rows = [
    ...primaryNav.map((n) => ({ kind: "link" as const, ...n })),
    { kind: "services" as const, label: "Services", href: "/collections" },
    { kind: "link" as const, ...projectsNav },
    { kind: "link" as const, ...contactNav },
  ];

  return (
    <div
      id="mobile-menu"
      ref={panel}
      aria-hidden={!open}
      inert={!open}
      className={cn(
        "fixed inset-0 z-40 flex flex-col overflow-y-auto overscroll-contain bg-ink text-bone transition-[opacity,visibility] duration-500 lg:hidden",
        open ? "visible opacity-100" : "invisible opacity-0",
      )}
    >
      <nav aria-label="Mobile" className="shell flex flex-1 flex-col pb-10 pt-[calc(var(--header-h)+2rem)]">
        <ol className="space-y-1">
          {rows.map((item, i) => (
            <li
              key={item.label}
              className={cn("transition-[opacity,transform] duration-700 ease-[var(--ease-craft)]", open ? "translate-y-0 opacity-100" : "translate-y-4 opacity-0")}
              style={{ transitionDelay: open ? `${80 + i * 45}ms` : "0ms" }}
            >
              {item.kind === "link" ? (
                <Link
                  href={item.href}
                  aria-current={isCurrent(item.href) ? "page" : undefined}
                  className="group flex items-baseline justify-between gap-4 py-1.5"
                  onClick={onClose}
                >
                  <span className={cn(BIG, "group-hover:text-blush group-aria-[current=page]:text-blush")}>{item.label}</span>
                  <span className="index text-ash">({String(i + 1).padStart(2, "0")})</span>
                </Link>
              ) : (
                <>
                  <button
                    type="button"
                    aria-expanded={servicesOpen}
                    aria-controls="mobile-services"
                    onClick={() => setServicesOpen((o) => !o)}
                    className="group flex w-full items-baseline justify-between gap-4 py-1.5 text-left"
                  >
                    <span className={cn(BIG, servicesOpen ? "text-blush" : "group-hover:text-blush")}>{item.label}</span>
                    <span className="flex items-center gap-3">
                      <Plus className={cn("size-5 self-center transition-transform duration-500", servicesOpen && "rotate-45")} strokeWidth={1.25} aria-hidden="true" />
                      <span className="index text-ash">({String(i + 1).padStart(2, "0")})</span>
                    </span>
                  </button>
                  <Collapse id="mobile-services" open={servicesOpen}>
                    <ul aria-label="Services" className="mb-3 mt-2 border-t border-bone/15">
                      {servicesNav.map((s, si) => {
                        const href = serviceHref(s.slug);
                        const n = <span className="index w-7 shrink-0 text-ash">{String(si + 1).padStart(2, "0")}</span>;
                        return (
                          <li key={s.slug} className="border-b border-bone/15">
                            {s.slug === "doors" ? (
                              <>
                                <div className="flex items-center justify-between gap-2">
                                  <Link
                                    href={href}
                                    onClick={onClose}
                                    aria-current={isCurrent(href) ? "page" : undefined}
                                    className="flex min-h-12 flex-1 items-center gap-3 text-[1.125rem] font-medium uppercase tracking-[-0.02em] aria-[current=page]:text-blush"
                                  >
                                    {n}
                                    {s.label}
                                  </Link>
                                  <button
                                    type="button"
                                    aria-expanded={doorsOpen}
                                    aria-controls="mobile-door-types"
                                    aria-label="Door types"
                                    onClick={() => setDoorsOpen((o) => !o)}
                                    className="grid size-12 shrink-0 place-items-center border-l border-bone/15"
                                  >
                                    <Plus className={cn("size-4 transition-transform duration-500", doorsOpen && "rotate-45")} strokeWidth={1.25} aria-hidden="true" />
                                  </button>
                                </div>
                                <Collapse id="mobile-door-types" open={doorsOpen}>
                                  <ul aria-label="Door types" className="mb-2 grid grid-cols-1 border-t border-bone/10 pl-10 xs:grid-cols-2 xs:gap-x-6">
                                    {doorTypesNav.map((d) => (
                                      <li key={d.sub}>
                                        <Link href={doorTypeHref(d.sub)} onClick={onClose} className="flex min-h-11 items-center text-[0.9375rem] text-bone/85 hover:text-blush">
                                          {d.label}
                                        </Link>
                                      </li>
                                    ))}
                                  </ul>
                                </Collapse>
                              </>
                            ) : (
                              <Link
                                href={href}
                                onClick={onClose}
                                aria-current={isCurrent(href) ? "page" : undefined}
                                className="flex min-h-12 items-center gap-3 text-[1.125rem] font-medium uppercase tracking-[-0.02em] hover:text-blush aria-[current=page]:text-blush"
                              >
                                {n}
                                {s.label}
                              </Link>
                            )}
                          </li>
                        );
                      })}
                      <li>
                        <Link href="/collections" onClick={onClose} className="eyebrow flex min-h-12 items-center gap-2 text-ash hover:text-bone">
                          All services
                          <ArrowUpRight className="size-3.5" strokeWidth={1.25} aria-hidden="true" />
                        </Link>
                      </li>
                    </ul>
                  </Collapse>
                </>
              )}
            </li>
          ))}
        </ol>

        <div className="mt-auto grid gap-4 pt-10">
          <p className="eyebrow text-ash">Follow the workshop</p>
          <ul className="flex flex-wrap gap-x-8 gap-y-3">
            {[business.social.instagram, business.social.facebook].map((s) => (
              <li key={s.url}>
                <a href={s.url} target="_blank" rel="noopener noreferrer" className="link-line inline-flex min-h-11 items-center gap-1.5 text-sm">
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
