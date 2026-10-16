"use client";

import { usePathname } from "next/navigation";
import { useEffect } from "react";
import { loadGsap, motionAllowed } from "@/lib/gsap";

declare global {
  interface Window {
    __aiwMotion?: boolean;
  }
}

/**
 * Site-wide declarative motion:
 *   data-reveal="up" | "fade" | "mask"   entrance on scroll (once)
 *   data-reveal-delay="0.2"               seconds
 *   data-parallax="0.12"                  gentle scrubbed drift (fraction of element height)
 *
 * Content is only hidden while html.motion is set (see motionBootScript), and any reveal
 * element that mounts after setup is shown immediately, so nothing can be stranded invisible.
 */
export function MotionOrchestrator() {
  const pathname = usePathname();

  // After the first page has mounted, later route changes may play the entrance fade (see .route-enter).
  useEffect(() => {
    const id = requestAnimationFrame(() => document.documentElement.classList.add("navigated"));
    return () => cancelAnimationFrame(id);
  }, []);

  useEffect(() => {
    if (!motionAllowed()) return;
    let cancelled = false;
    let cleanup: (() => void) | undefined;

    // Load GSAP once the browser is idle after hydration, so it never competes with first render on slow phones.
    // Content is visible regardless (reveal states apply only once motion is active).
    const idle = (cb: () => void) => ("requestIdleCallback" in window ? window.requestIdleCallback(cb, { timeout: 1500 }) : globalThis.setTimeout(cb, 200));
    new Promise<void>((resolve) => idle(resolve)).then(loadGsap).then(({ gsap, ScrollTrigger }) => {
      if (cancelled) return;
      window.__aiwMotion = true;
      const main = document.getElementById("main");
      if (!main) return;

      const ctx = gsap.context(() => {
        gsap.utils.toArray<HTMLElement>("[data-reveal]").forEach((el) => {
          el.dataset.revealBound = "1";
          const type = el.dataset.reveal;
          const delay = Number(el.dataset.revealDelay ?? 0);
          const trigger = { trigger: el, start: "top 90%", once: true };
          if (type === "mask") {
            gsap.fromTo(
              el,
              { clipPath: "inset(100% 0% 0% 0%)" },
              { clipPath: "inset(0% 0% 0% 0%)", duration: 1.5, ease: "expo.out", delay, scrollTrigger: trigger, onStart: () => void (el.dataset.revealed = "1") },
            );
          } else {
            gsap.fromTo(
              el,
              { opacity: 0, y: type === "up" ? 36 : 0 },
              { opacity: 1, y: 0, duration: 1.15, ease: "power3.out", delay, scrollTrigger: trigger, clearProps: "transform" },
            );
          }
        });

        // Scrubbed parallax only where it is cheap and meaningful: wide screens with a fine pointer.
        // On phones and touch devices it is skipped, keeping scrolling smooth on low-end hardware.
        const parallax = window.matchMedia("(min-width: 768px) and (pointer: fine)").matches;
        if (parallax) gsap.utils.toArray<HTMLElement>("[data-parallax]").forEach((el) => {
          const amount = Number(el.dataset.parallax) || 0.1;
          gsap.fromTo(
            el,
            { yPercent: -amount * 50 },
            { yPercent: amount * 50, ease: "none", scrollTrigger: { trigger: el.parentElement ?? el, start: "top bottom", end: "bottom top", scrub: 0.6 } },
          );
        });
      }, main);

      // Safety net: reveal elements added later (client-side state changes) are shown at once.
      const observer = new MutationObserver(() => {
        main.querySelectorAll<HTMLElement>("[data-reveal]:not([data-reveal-bound])").forEach((el) => {
          el.dataset.revealBound = "1";
          el.dataset.revealed = "1";
          gsap.set(el, { opacity: 1, clipPath: "none" });
        });
      });
      observer.observe(main, { childList: true, subtree: true });

      // One re-measure once fonts and images have settled (each refresh forces a full-page layout).
      let queued = 0;
      const refresh = () => {
        cancelAnimationFrame(queued);
        queued = requestAnimationFrame(() => ScrollTrigger.refresh());
      };
      if (document.readyState === "complete") document.fonts?.ready.then(refresh);
      else window.addEventListener("load", refresh, { once: true });

      cleanup = () => {
        observer.disconnect();
        cancelAnimationFrame(queued);
        window.removeEventListener("load", refresh);
        ctx.revert();
      };
    });

    return () => {
      cancelled = true;
      cleanup?.();
    };
  }, [pathname]);

  return null;
}
