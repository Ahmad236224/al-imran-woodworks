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
 * Site-wide declarative motion — deliberately quiet: a short fade (optionally rising a few pixels) as content
 * enters the viewport, once. No parallax, no clip-path masks, nothing scroll-linked.
 *   data-reveal="up" | "fade"   ("mask" is treated as "fade")
 *   data-reveal-delay="0.2"     seconds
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
          const delay = Number(el.dataset.revealDelay ?? 0);
          gsap.fromTo(
            el,
            { opacity: 0, y: el.dataset.reveal === "up" ? 16 : 0 },
            { opacity: 1, y: 0, duration: 0.8, ease: "power2.out", delay, scrollTrigger: { trigger: el, start: "top 92%", once: true }, clearProps: "transform" },
          );
        });
      }, main);

      // Safety net: reveal elements added later (client-side state changes) are shown at once.
      const observer = new MutationObserver(() => {
        main.querySelectorAll<HTMLElement>("[data-reveal]:not([data-reveal-bound])").forEach((el) => {
          el.dataset.revealBound = "1";
          el.dataset.revealed = "1";
          gsap.set(el, { opacity: 1 });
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
