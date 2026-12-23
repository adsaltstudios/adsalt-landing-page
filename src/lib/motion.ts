import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { DrawSVGPlugin } from "gsap/DrawSVGPlugin";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SplitText } from "gsap/SplitText";

gsap.registerPlugin(useGSAP, DrawSVGPlugin, ScrollTrigger, SplitText);

/** True when the visitor asked their device to keep movement to a minimum. */
export const prefersReducedMotion = () =>
  typeof window !== "undefined" &&
  window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/** Small random tilt that makes letters feel hand-placed. */
export const tilt = (max: number) => gsap.utils.random(-max, max);

export { gsap, ScrollTrigger, SplitText, useGSAP };
