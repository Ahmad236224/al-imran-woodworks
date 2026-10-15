"use client";

import { useEffect, type DependencyList, type RefObject } from "react";
import { loadGsap, motionAllowed, type GsapBundle } from "@/lib/gsap";

/**
 * Runs a GSAP setup inside a gsap.context scoped to `scope`, and reverts it on unmount /
 * dependency change. Skipped entirely under prefers-reduced-motion.
 */
export function useGsap(scope: RefObject<HTMLElement | null>, setup: (b: GsapBundle) => void | (() => void), deps: DependencyList = []) {
  useEffect(() => {
    if (!motionAllowed() || !scope.current) return;
    let cancelled = false;
    let revert: (() => void) | undefined;
    loadGsap().then((b) => {
      if (cancelled || !scope.current) return;
      let extra: void | (() => void);
      const ctx = b.gsap.context(() => {
        extra = setup(b);
      }, scope.current);
      revert = () => {
        if (typeof extra === "function") extra();
        ctx.revert();
      };
    });
    return () => {
      cancelled = true;
      revert?.();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, deps);
}
