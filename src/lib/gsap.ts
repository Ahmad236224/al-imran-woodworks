import type { gsap as GsapType } from "gsap";
import type { ScrollTrigger as ScrollTriggerType } from "gsap/ScrollTrigger";

export interface GsapBundle {
  gsap: typeof GsapType;
  ScrollTrigger: typeof ScrollTriggerType;
}

let pending: Promise<GsapBundle> | null = null;

/** Loads GSAP + ScrollTrigger once, on demand, so they stay out of the initial bundle. */
export function loadGsap(): Promise<GsapBundle> {
  pending ??= Promise.all([import("gsap"), import("gsap/ScrollTrigger")]).then(([g, st]) => {
    g.gsap.registerPlugin(st.ScrollTrigger);
    return { gsap: g.gsap, ScrollTrigger: st.ScrollTrigger };
  });
  return pending;
}

/** True when scripted motion is allowed (no reduced-motion preference and motion boot succeeded). */
export function motionAllowed(): boolean {
  return typeof document !== "undefined" && document.documentElement.classList.contains("motion");
}

/** Inline <head> script: enables motion classes before first paint, with a failsafe. */
export const motionBootScript = `(function(){try{var d=document.documentElement;if(!window.matchMedia('(prefers-reduced-motion: reduce)').matches){d.classList.add('motion');setTimeout(function(){if(!window.__aiwMotion){d.classList.remove('motion')}},4000)}}catch(e){}})();`;
