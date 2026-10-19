"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useCallback, useEffect, useRef, useState } from "react";
import { ChevronDown } from "lucide-react";
import { Wordmark } from "@/components/ui/Wordmark";
import { homeNav, productsNav, aboutNav, contactNav, type MenuService } from "@/config/navigation";
import { MobileMenu } from "./MobileMenu";
import { ProductsMenu } from "./ProductsMenu";
import { cn } from "@/lib/cn";

/**
 * Site header.
 * - Transparent at the top of the page; light text over dark first sections (CSS :has, no flash).
 * - Gains a translucent surface once scrolled, matching the tone of the section beneath.
 * - Always visible (sticky) while the page scrolls.
 * - Desktop "Products" opens a panel of the nine categories on click (no hover timers, so it never opens or
 *   closes unexpectedly). Escape, a click outside or leaving the header with the keyboard closes it.
 */
export function Header({ services }: { services: MenuService[] }) {
  const pathname = usePathname();
  const ref = useRef<HTMLElement>(null);
  const trigger = useRef<HTMLButtonElement>(null);
  const [scrolled, setScrolled] = useState(false);
  const [onDark, setOnDark] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [productsOpen, setProductsOpen] = useState(false);
  const closeMenu = useCallback(() => setMenuOpen(false), []);
  const closeProducts = useCallback(() => setProductsOpen(false), []);

  // Close on route change (state adjusted during render, not in an effect).
  const [lastPath, setLastPath] = useState(pathname);
  if (lastPath !== pathname) {
    setLastPath(pathname);
    setProductsOpen(false);
  }

  // Escape closes and returns focus to the trigger; a click outside the header closes.
  useEffect(() => {
    if (!productsOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      closeProducts();
      trigger.current?.focus();
    };
    const onDown = (e: PointerEvent) => {
      if (!ref.current?.contains(e.target as Node)) closeProducts();
    };
    window.addEventListener("keydown", onKey);
    document.addEventListener("pointerdown", onDown);
    return () => {
      window.removeEventListener("keydown", onKey);
      document.removeEventListener("pointerdown", onDown);
    };
  }, [productsOpen, closeProducts]);

  useEffect(() => {
    let raf = 0;
    // Dark sections are looked up once per page, not on every scroll frame.
    const darkSections = Array.from(document.querySelectorAll<HTMLElement>("[data-tone='dark']"));
    const update = () => {
      raf = 0;
      setScrolled(window.scrollY > 24);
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
  const productsActive = pathname.startsWith("/collections") || pathname.startsWith("/products");
  const linkClass = (href: string) => cn("eyebrow link-reveal py-2", isActive(href) && "!bg-[length:100%_1px]");
  const navLink = (item: { label: string; href: string }) => (
    <li>
      <Link href={item.href} aria-current={isActive(item.href) ? "page" : undefined} className={cn(linkClass(item.href), "inline-flex min-h-11 items-center")}>
        {item.label}
      </Link>
    </li>
  );

  return (
    <>
      <header
        ref={ref}
        className={cn(
          "site-header fixed inset-x-0 top-0 z-50 text-[var(--hdr-fg)] transition-[background-color,color] duration-500 ease-[var(--ease-craft)]",
        )}
        style={
          productsOpen
            ? ({ "--hdr-fg": "var(--color-ink)", background: "var(--color-bone)" } as React.CSSProperties)
            : { background: menuOpen ? "var(--color-ink)" : "var(--hdr-bg)", backdropFilter: scrolled && !menuOpen ? "blur(10px)" : undefined }
        }
        data-scrolled={scrolled}
        data-on-dark={!productsOpen && (onDark || menuOpen)}
        data-panel={productsOpen ? "open" : undefined}
        onBlur={(e) => {
          if (productsOpen && e.relatedTarget && !ref.current?.contains(e.relatedTarget as Node)) closeProducts();
        }}
      >
        <div className="shell flex h-[var(--header-h)] items-center justify-between gap-6">
          <Link href="/" className="relative z-10 -my-2 py-2" aria-label="Al-Imran Wood Works — home">
            <Wordmark />
          </Link>

          <nav aria-label="Primary" className="hidden lg:block">
            <ul className="flex items-center gap-9">
              {navLink(homeNav)}
              <li>
                <button
                  ref={trigger}
                  id="products-trigger"
                  type="button"
                  aria-expanded={productsOpen}
                  aria-controls="products-menu"
                  className={cn("eyebrow inline-flex min-h-11 items-center gap-1.5", productsActive && "[&>span]:!bg-[length:100%_1px]")}
                  onClick={() => setProductsOpen((o) => !o)}
                >
                  <span className="link-reveal py-2">{productsNav.label}</span>
                  <ChevronDown className={cn("size-3.5 transition-transform duration-300", productsOpen && "rotate-180")} strokeWidth={1.5} aria-hidden="true" />
                </button>
                {/* Directly after its trigger in the DOM, so Tab moves from "Products" into the panel. Positioned against the header. */}
                <ProductsMenu services={services} open={productsOpen} onNavigate={closeProducts} />
              </li>
              {navLink(aboutNav)}
              <li>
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
      <MobileMenu open={menuOpen} onClose={closeMenu} pathname={pathname} services={services} />
    </>
  );
}
