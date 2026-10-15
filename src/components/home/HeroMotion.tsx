"use client";

import { useEffect, useRef } from "react";
import { loadGsap, motionAllowed } from "@/lib/gsap";

/** Scroll choreography for the hero: the leaves open further and the copy lifts away. */
export function HeroMotion() {
  const marker = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const hero = marker.current?.closest<HTMLElement>("[data-hero]");
    if (!hero || !motionAllowed()) return;
    let cancelled = false;
    let revert: (() => void) | undefined;

    loadGsap().then(({ gsap }) => {
      if (cancelled) return;
      const ctx = gsap.context(() => {
        const st = { trigger: hero, start: "top top", end: "bottom top", scrub: 0.8 };
        const [left, right] = gsap.utils.toArray<HTMLElement>("[data-door-scrub]");
        if (left) gsap.to(left, { rotateY: 22, ease: "none", scrollTrigger: st });
        if (right) gsap.to(right, { rotateY: -22, ease: "none", scrollTrigger: st });
        gsap.to("[data-door-glow]", { scaleX: 1.25, opacity: 1, ease: "none", scrollTrigger: st });
        gsap.to("[data-hero-copy]", { yPercent: -12, opacity: 0.25, ease: "none", scrollTrigger: st });
        gsap.to("[data-hero-door-wrap]", { yPercent: 6, ease: "none", scrollTrigger: st });
      }, hero);
      revert = () => ctx.revert();
    });

    return () => {
      cancelled = true;
      revert?.();
    };
  }, []);

  return <span ref={marker} hidden />;
}
