import type { RefObject } from "react";
import { gsap, prefersReducedMotion, ScrollTrigger, useGSAP } from "@/lib/motion";

/** The one entrance on the page: anything marked data-rise settles up into place, once. */
export const useRise = (root: RefObject<HTMLElement>) => {
  useGSAP(
    () => {
      if (prefersReducedMotion()) return;
      const items = gsap.utils.toArray<HTMLElement>("[data-rise]");
      if (!items.length) return;
      gsap.set(items, { autoAlpha: 0, y: 28 });
      ScrollTrigger.batch(items, {
        start: "top 88%",
        once: true,
        onEnter: (batch) => gsap.to(batch, { autoAlpha: 1, y: 0, duration: 0.9, stagger: 0.08, ease: "power3.out" }),
      });
      // Keyboard users can reach a link before it has scrolled in: show it right away.
      const reveal = (e: FocusEvent) => {
        const item = (e.target as HTMLElement).closest("[data-rise]");
        if (item) gsap.to(item, { autoAlpha: 1, y: 0, duration: 0.2, overwrite: true });
      };
      const el = root.current;
      el?.addEventListener("focusin", reveal);
      return () => el?.removeEventListener("focusin", reveal);
    },
    { scope: root },
  );
};
