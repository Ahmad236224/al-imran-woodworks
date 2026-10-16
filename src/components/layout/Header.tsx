"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useCallback, useEffect, useRef, useState } from "react";
import { Wordmark } from "@/components/ui/Wordmark";
import { primaryNav, contactNav } from "@/config/navigation";
import { MobileMenu } from "./MobileMenu";
import { cn } from "@/lib/cn";

/**
 * Site header.
 * - Transparent at the top of the page; light text over dark first sections (CSS :has, no flash).
 * - Gains a translucent surface once scrolled, matching the tone of the section beneath.
 * - Hides while scrolling down, returns on scroll up. Never hides while focused or menu is open.
 */
export function Header() {
  const pathname = usePathname();
  const ref = useRef<HTMLElement>(null);
  const [scrolled, setScrolled] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [onDark, setOnDark] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const closeMenu = useCallback(() => setMenuOpen(false), []);

  useEffect(() => {
    let lastY = window.scrollY;
    let raf = 0;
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
      const dark = Array.from(document.querySelectorAll<HTMLElement>("[data-tone='dark']")).some((el) => {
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

  const isActive = (href: string) => pathname === href || pathname.startsWith(`${href}/`);

  return (
    <>
      <header
        ref={ref}
        className={cn(
          "site-header fixed inset-x-0 top-0 z-50 text-[var(--hdr-fg)] transition-[transform,background-color,color] duration-500 ease-[var(--ease-craft)]",
          hidden && !menuOpen && "-translate-y-full",
        )}
        style={{ background: menuOpen ? "transparent" : "var(--hdr-bg)", backdropFilter: scrolled && !menuOpen ? "blur(10px)" : undefined }}
        data-scrolled={scrolled}
        data-on-dark={onDark || menuOpen}
        onFocus={() => setHidden(false)}
      >
        <div className="shell flex h-[var(--header-h)] items-center justify-between gap-6">
          <Link href="/" className="relative z-10 -my-2 py-2" aria-label="Al-Imran Wood Works — home">
            <Wordmark />
          </Link>

          <nav aria-label="Primary" className="hidden lg:block">
            <ul className="flex items-center gap-9">
              {primaryNav.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    aria-current={isActive(item.href) ? "page" : undefined}
                    className={cn("eyebrow link-reveal py-2", isActive(item.href) && "!bg-[length:100%_1px]")}
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
              <li>
                <Link
                  href={contactNav.href}
                  aria-current={isActive(contactNav.href) ? "page" : undefined}
                  className="eyebrow group inline-flex min-h-11 items-center gap-2.5"
                >
                  <span aria-hidden="true" className="size-1.5 bg-oxblood transition-transform duration-500 group-hover:scale-150 [.site-header[data-on-dark=true]_&]:bg-blush" />
                  <span className="link-reveal py-2">Enquire</span>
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
