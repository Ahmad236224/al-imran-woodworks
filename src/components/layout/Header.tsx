"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useCallback, useEffect, useRef, useState } from "react";
import { ChevronDown } from "lucide-react";
import { Wordmark } from "@/components/ui/Wordmark";
import { primaryNav, projectsNav, contactNav, type MenuService } from "@/config/navigation";
import { MobileMenu } from "./MobileMenu";
import { ServicesMenu } from "./ServicesMenu";
import { cn } from "@/lib/cn";

const CLOSE_DELAY = 200;

/**
 * Site header.
 * - Transparent at the top of the page; light text over dark first sections (CSS :has, no flash).
 * - Gains a translucent surface once scrolled, matching the tone of the section beneath.
 * - Hides while scrolling down, returns on scroll up. Never hides while focused or a menu is open.
 * - Desktop "Services" opens a mega menu on hover (with a short close delay, so moving the pointer into the
 *   panel never flickers) and on click/keyboard. Escape closes it and returns focus to the trigger.
 */
export function Header({ services }: { services: MenuService[] }) {
  const pathname = usePathname();
  const ref = useRef<HTMLElement>(null);
  const trigger = useRef<HTMLButtonElement>(null);
  const closeTimer = useRef<number | undefined>(undefined);
  const hoverOpenedAt = useRef(0);
  const focusFirstOnOpen = useRef(false);
  const [scrolled, setScrolled] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [onDark, setOnDark] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);
  const [activeService, setActiveService] = useState("wardrobes");
  const closeMenu = useCallback(() => setMenuOpen(false), []);

  const cancelClose = () => window.clearTimeout(closeTimer.current);
  const closeServices = useCallback(() => {
    window.clearTimeout(closeTimer.current);
    setServicesOpen(false);
  }, []);
  const scheduleClose = () => {
    cancelClose();
    closeTimer.current = window.setTimeout(() => setServicesOpen(false), CLOSE_DELAY);
  };
  const openByHover = () => {
    cancelClose();
    if (!servicesOpen) hoverOpenedAt.current = Date.now();
    setServicesOpen(true);
  };

  // Close on route change (state adjusted during render, not in an effect).
  const [lastPath, setLastPath] = useState(pathname);
  if (lastPath !== pathname) {
    setLastPath(pathname);
    setServicesOpen(false);
  }

  // Escape closes and returns focus to the trigger.
  useEffect(() => {
    if (!servicesOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      closeServices();
      trigger.current?.focus();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [servicesOpen, closeServices]);

  useEffect(() => () => window.clearTimeout(closeTimer.current), []);

  // ArrowDown on the trigger: focus the first service once the panel has rendered open (no longer inert).
  useEffect(() => {
    if (!servicesOpen || !focusFirstOnOpen.current) return;
    focusFirstOnOpen.current = false;
    document.querySelector<HTMLElement>("#services-menu a")?.focus();
  }, [servicesOpen]);

  useEffect(() => {
    let lastY = window.scrollY;
    let raf = 0;
    // Dark sections are looked up once per page, not on every scroll frame.
    const darkSections = Array.from(document.querySelectorAll<HTMLElement>("[data-tone='dark']"));
    const update = () => {
      raf = 0;
      const y = window.scrollY;
      setScrolled(y > 24);
      const goingDown = y > lastY + 4;
      const goingUp = y < lastY - 4;
      const focusedInside = ref.current?.contains(document.activeElement) ?? false;
      if (goingDown && y > 160 && !focusedInside) setHidden(true);
      else if (goingUp || y < 160) setHidden(false);
      lastY = y;
      const probe = 36;
      const dark = darkSections.some((el) => {
        const r = el.getBoundingClientRect();
        return r.top <= probe && r.bottom >= probe;
      });
      setOnDark(dark);
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      cancelAnimationFrame(raf);
    };
  }, [pathname]);

  const isActive = (href: string) => (href === "/" ? pathname === "/" : pathname === href || pathname.startsWith(`${href}/`));
  const servicesActive = pathname.startsWith("/collections") || pathname.startsWith("/products");
  const linkClass = (href: string) => cn("eyebrow link-reveal py-2", isActive(href) && "!bg-[length:100%_1px]");
  // Hovering another top-level item closes the panel (mouse only; touch taps never "hover").
  const leaveServices = (e: React.PointerEvent) => {
    if (e.pointerType === "mouse" && servicesOpen) closeServices();
  };

  return (
    <>
      <header
        ref={ref}
        className={cn(
          "site-header fixed inset-x-0 top-0 z-50 text-[var(--hdr-fg)] transition-[transform,background-color,color] duration-500 ease-[var(--ease-craft)]",
          hidden && !menuOpen && !servicesOpen && "-translate-y-full",
        )}
        style={
          servicesOpen
            ? ({ "--hdr-fg": "var(--color-ink)", background: "var(--color-bone)" } as React.CSSProperties)
            : { background: menuOpen ? "var(--color-ink)" : "var(--hdr-bg)", backdropFilter: scrolled && !menuOpen ? "blur(10px)" : undefined }
        }
        data-scrolled={scrolled}
        data-on-dark={!servicesOpen && (onDark || menuOpen)}
        data-panel={servicesOpen ? "open" : undefined}
        onFocus={() => setHidden(false)}
        onPointerLeave={(e) => {
          if (e.pointerType === "mouse" && servicesOpen) scheduleClose();
        }}
        onBlur={(e) => {
          if (servicesOpen && !ref.current?.contains(e.relatedTarget as Node | null)) closeServices();
        }}
      >
        <div className="shell flex h-[var(--header-h)] items-center justify-between gap-6">
          <Link href="/" className="relative z-10 -my-2 py-2" aria-label="Al-Imran Wood Works — home">
            <Wordmark />
          </Link>

          <nav aria-label="Primary" className="hidden lg:block">
            <ul className="flex items-center gap-9">
              {primaryNav.map((item) => (
                <li key={item.href} onPointerEnter={leaveServices}>
                  <Link href={item.href} aria-current={isActive(item.href) ? "page" : undefined} className={linkClass(item.href)}>
                    {item.label}
                  </Link>
                </li>
              ))}
              <li
                onPointerEnter={(e) => {
                  if (e.pointerType === "mouse") openByHover();
                }}
              >
                <button
                  ref={trigger}
                  id="services-trigger"
                  type="button"
                  aria-expanded={servicesOpen}
                  aria-controls="services-menu"
                  className={cn("eyebrow group inline-flex min-h-11 items-center gap-1.5", servicesActive && "[&>span]:!bg-[length:100%_1px]")}
                  onClick={() => {
                    // A click straight after hover-open keeps the panel open rather than toggling it shut.
                    if (servicesOpen && Date.now() - hoverOpenedAt.current < 600) return;
                    cancelClose();
                    setServicesOpen((o) => !o);
                  }}
                  onKeyDown={(e) => {
                    if (e.key !== "ArrowDown") return;
                    e.preventDefault();
                    if (servicesOpen) document.querySelector<HTMLElement>("#services-menu a")?.focus();
                    else {
                      focusFirstOnOpen.current = true;
                      setServicesOpen(true);
                    }
                  }}
                >
                  <span className="link-reveal py-2">Services</span>
                  <ChevronDown className={cn("size-3.5 transition-transform duration-300", servicesOpen && "rotate-180")} strokeWidth={1.5} aria-hidden="true" />
                </button>
                {/* Directly after its trigger in the DOM, so Tab moves from "Services" into the panel. Positioned against the header. */}
                <ServicesMenu services={services} open={servicesOpen} active={activeService} onActivate={setActiveService} onNavigate={closeServices} onPointerEnter={cancelClose} />
              </li>
              <li onPointerEnter={leaveServices}>
                <Link href={projectsNav.href} aria-current={isActive(projectsNav.href) ? "page" : undefined} className={linkClass(projectsNav.href)}>
                  {projectsNav.label}
                </Link>
              </li>
              <li onPointerEnter={leaveServices}>
                <Link
                  href={contactNav.href}
                  aria-current={isActive(contactNav.href) ? "page" : undefined}
                  className="eyebrow group inline-flex min-h-11 items-center gap-2.5"
                >
                  <span aria-hidden="true" className="size-1.5 bg-oxblood transition-transform duration-500 group-hover:scale-150 [.site-header[data-on-dark=true]_&]:bg-blush" />
                  <span className={cn("link-reveal py-2", isActive(contactNav.href) && "!bg-[length:100%_1px]")}>{contactNav.label}</span>
                </Link>
              </li>
            </ul>
          </nav>

          <button
            type="button"
            className="relative z-10 -mr-2 flex min-h-11 items-center gap-3 px-2 lg:hidden"
            aria-expanded={menuOpen}
            aria-controls="mobile-menu"
            onClick={() => setMenuOpen((o) => !o)}
          >
            <span className="eyebrow">{menuOpen ? "Close" : "Menu"}</span>
            <span aria-hidden="true" className="relative block h-3 w-6">
              <span className={cn("absolute left-0 top-0 h-px w-6 bg-current transition-transform duration-500", menuOpen && "translate-y-1.5 rotate-45")} />
              <span className={cn("absolute bottom-0 left-0 h-px w-6 bg-current transition-transform duration-500", menuOpen && "-translate-y-1.5 -rotate-45")} />
            </span>
          </button>
        </div>

      </header>
      <MobileMenu open={menuOpen} onClose={closeMenu} pathname={pathname} />
    </>
  );
}
