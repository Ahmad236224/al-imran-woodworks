"use client";

import Link from "next/link";
import { useEffect, useRef } from "react";
import { ArrowRight, ChevronRight } from "lucide-react";
import { Plate } from "@/components/ui/Plate";
import { doorTypeHref, doorTypesNav, serviceHref, servicesNav } from "@/config/navigation";
import { getCategory } from "@/lib/catalogue";
import { cn } from "@/lib/cn";

interface Props {
  open: boolean;
  /** Service whose preview is shown; "doors" also reveals the door-type submenu. */
  active: string;
  onActivate: (slug: string) => void;
  /** Called after any link is followed, so the panel always closes on navigation. */
  onNavigate: () => void;
  onPointerEnter: () => void;
}

const services = servicesNav.map((s, i) => {
  const c = getCategory(s.slug);
  return { ...s, index: String(i + 1).padStart(2, "0"), href: serviceHref(s.slug), hero: c?.hero, intro: c?.intro ?? "" };
});

/**
 * Desktop Services mega menu (≥ 1024px). A disclosure panel of plain links — not an ARIA "menu" — so
 * Tab / Shift+Tab move through it naturally. The Doors submenu sits in the DOM directly after "Doors",
 * so keyboard order matches reading order; it is displayed while Doors is hovered or focused.
 */
export function ServicesMenu({ open, active, onActivate, onNavigate, onPointerEnter }: Props) {
  const current = services.find((s) => s.slug === active) ?? services[0]!;
  const doorsActive = active === "doors";
  // Hover intent: while the Doors submenu is showing, brushing another row on the way to it doesn't swap it away.
  const timer = useRef<number | undefined>(undefined);
  const hover = (slug: string) => {
    window.clearTimeout(timer.current);
    if (slug === active) return;
    timer.current = window.setTimeout(() => onActivate(slug), doorsActive ? 160 : 0);
  };
  useEffect(() => () => window.clearTimeout(timer.current), []);

  return (
    <div
      id="services-menu"
      aria-labelledby="services-trigger"
      role="region"
      inert={!open}
      onPointerEnter={onPointerEnter}
      className={cn(
        "absolute inset-x-0 top-full hidden max-h-[calc(100svh-var(--header-h))] overflow-y-auto border-t border-ink/10 bg-bone text-ink shadow-[0_24px_48px_-24px_rgba(23,23,22,.25)] duration-500 ease-[var(--ease-craft)] lg:block",
        // Visibility switches instantly on open (a transition would keep it hidden for the first frame, so a fast Tab
        // could skip the panel) and is delayed on close, so the fade-out still plays.
        open ? "visible translate-y-0 opacity-100 transition-[opacity,transform]" : "invisible -translate-y-2 opacity-0 transition-[opacity,transform,visibility]",
      )}
    >
      <div className="shell grid grid-cols-12 gap-x-6 py-[clamp(2rem,1.5rem+1.5vw,3rem)]">
        <div className="relative col-span-5">
          <p className="index text-oxblood">(Services)</p>
          <ul className="mt-4 border-t border-ink/12">
            {services.map((s) => {
              const isActive = s.slug === active;
              return (
                <li key={s.slug} className="border-b border-ink/12" onPointerEnter={() => hover(s.slug)} onFocus={() => onActivate(s.slug)}>
                  <Link
                    href={s.href}
                    onClick={onNavigate}
                    className={cn(
                      "group flex min-h-11 items-center justify-between gap-4 py-1.5 transition-colors duration-300",
                      isActive ? "text-oxblood" : "hover:text-oxblood",
                    )}
                  >
                    <span className="flex items-baseline gap-4">
                      <span className="index w-7 text-graphite">{s.index}</span>
                      <span className="text-[clamp(1.05rem,0.7rem+0.75vw,1.45rem)] font-medium uppercase leading-tight tracking-[-0.03em]">{s.label}</span>
                    </span>
                    {s.slug === "doors" ? (
                      <ChevronRight className={cn("size-4 transition-transform duration-300", doorsActive && "translate-x-1")} strokeWidth={1.25} aria-hidden="true" />
                    ) : (
                      <ArrowRight
                        className={cn("size-3.5 transition-[opacity,transform] duration-300", isActive ? "translate-x-0 opacity-100" : "-translate-x-1 opacity-0")}
                        strokeWidth={1.25}
                        aria-hidden="true"
                      />
                    )}
                  </Link>

                  {s.slug === "doors" && (
                    <div
                      className={cn(
                        "absolute left-[calc(100%+clamp(1.5rem,0.5rem+2vw,3rem))] top-0 w-[17rem]",
                        doorsActive ? "block" : "hidden",
                      )}
                    >
                      <p className="index text-oxblood">(Door types)</p>
                      <ul aria-label="Door types" className="mt-4 border-t border-ink/12">
                        {doorTypesNav.map((d) => (
                          <li key={d.sub} className="border-b border-ink/12">
                            <Link
                              href={doorTypeHref(d.sub)}
                              onClick={onNavigate}
                              className="flex min-h-10 items-center justify-between gap-3 py-1 text-[0.9375rem] transition-colors duration-300 hover:text-oxblood"
                            >
                              {d.label}
                              <ArrowRight className="size-3.5 opacity-50" strokeWidth={1.25} aria-hidden="true" />
                            </Link>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}
                </li>
              );
            })}
          </ul>
          <Link href="/collections" onClick={onNavigate} className="eyebrow group mt-5 inline-flex min-h-11 items-center gap-2">
            <span className="link-reveal py-1">All services</span>
            <ArrowRight className="size-3.5 transition-transform duration-500 group-hover:translate-x-1" strokeWidth={1.25} aria-hidden="true" />
          </Link>
        </div>

        {/* Middle column: the active service's line (the Doors submenu overlays this column). */}
        <div className="col-span-3 col-start-7 pt-9">
          {!doorsActive && <p className="max-w-[16rem] text-[0.9375rem] leading-relaxed text-graphite">{current.intro}</p>}
        </div>

        <div className="col-span-3 col-start-10">
          {open && current.hero && (
            <Link href={current.href} onClick={onNavigate} className="group block" tabIndex={-1} aria-hidden="true">
              <Plate key={current.slug} media={current.hero} aspect="aspect-[4/5]" sizes="22vw" zoom hideLabel className="menu-preview" />
              <span className="index mt-2 block text-graphite">
                ({current.index}) {current.label}
              </span>
            </Link>
          )}
        </div>
      </div>
    </div>
  );
}
