import { useRef } from "react";
import { gsap, prefersReducedMotion, useGSAP } from "@/lib/motion";
import { LoaderMark, RIBBON_IN } from "./Logo";

const RIBBON_WIDTH = 21; // same as the letter strokes
const DASH = 7; // visible length of the ribbon, in % of its path

/** How long a path is, without putting it on the page. */
const lengthOf = (d: string) => {
  const path = document.createElementNS("http://www.w3.org/2000/svg", "path");
  path.setAttribute("d", d);
  return path.getTotalLength();
};

/**
 * Intro: a ribbon swoops in, handwrites the "s" and flies off. The logo slides
 * to center, the other letters pop in around it, salt drops, and two big
 * strokes sweep away to reveal the page.
 */
export const Loader = ({ onDone }: { onDone: () => void }) => {
  const root = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      if (prefersReducedMotion()) {
        onDone();
        return;
      }
      const [under, over] = gsap.utils.toArray<SVGPathElement>(".loader-sweep path");
      gsap.set([under, over], { drawSVG: "0% 100%", strokeWidth: 3000 });

      const ribbon = root.current?.querySelector<SVGPathElement>(".ribbon");
      const letterS = root.current?.querySelector<SVGPathElement>(".ribbon-s");
      const logo = root.current?.querySelector<SVGSVGElement>(".loader-mark svg");
      if (!ribbon || !letterS || !logo) {
        onDone();
        return;
      }

      // The "s" is revealed exactly where the ribbon has already been.
      const total = ribbon.getTotalLength();
      const sFrom = (lengthOf(RIBBON_IN) / total) * 100;
      const sTo = sFrom + (letterS.getTotalLength() / total) * 100;
      const pen = { tail: 0, head: 0 };
      const draw = () => {
        const written = gsap.utils.clamp(0, 100, ((pen.head - sFrom) / (sTo - sFrom)) * 100);
        gsap.set(ribbon, { drawSVG: `${pen.tail}% ${pen.head}%` });
        gsap.set(letterS, { drawSVG: `0% ${written}%` });
      };
      draw();

      // Start with the "s" in the middle of the screen, not the whole logo.
      const { width, height } = logo.viewBox.baseVal;
      const unit = logo.getBoundingClientRect().width / width;
      gsap.set(logo, { x: (width / 2 - 487) * unit, y: (height / 2 - 111) * unit });

      const [a, d, a2, l, t, cap, lid] = gsap.utils.toArray<SVGPathElement>(".mark-pop");
      const pops = [d, a2, a, l, cap, t, lid];
      pops.forEach((el) => gsap.set(el, { scale: 0, rotation: gsap.utils.random(-25, 25), strokeWidth: 6, transformOrigin: "50% 50%" }));
      gsap.set(".mark-grain", { scale: 0, y: -55, transformOrigin: "50% 50%" });
      gsap.set(ribbon, { strokeWidth: 0 });

      const sweep = (x: number) => ({
        drawSVG: "50% 100%",
        strokeWidth: 1000,
        x,
        y: 1800,
        duration: 0.65,
        ease: "power2.inOut",
      });

      const intro = gsap
        .timeline()
        .timeScale(1.25)
        .set(".loader-mark", { autoAlpha: 1 })
        .to(ribbon, { strokeWidth: RIBBON_WIDTH, duration: 1, ease: "power2.in" }, 0)
        .to(pen, { head: DASH, duration: 0.7, ease: "power2.in", onUpdate: draw }, 0)
        .to(pen, { head: sTo, tail: sTo - DASH, duration: 1.75, ease: "none", onUpdate: draw }, 0.7)
        .to(pen, { head: 100, tail: 100, duration: 0.95, ease: "power1.out", onUpdate: draw })
        .to(ribbon, { strokeWidth: 0, duration: 0.45, ease: "power2.in" }, "-=0.45")
        .to(logo, { x: 0, y: 0, duration: 0.8, ease: "power2.inOut" }, "-=0.25")
        .to(pops, { scale: 1, rotation: 0, duration: 0.6, stagger: 0.08, ease: "back.out(3)" }, "-=0.3")
        .to(pops, { strokeWidth: 0, duration: 0.6, stagger: 0.08, ease: "power1.in" }, "<")
        .to(".mark-grain", { scale: 1, y: 0, duration: 0.5, stagger: 0.07, ease: "bounce.out" }, "-=0.4");

      gsap
        .timeline({ delay: 0.25, onComplete: onDone })
        .add(intro)
        .to({}, { duration: 0.2 })
        .addLabel("leave")
        .to(over, sweep(900), "leave")
        .to(".loader-mark", { autoAlpha: 0, duration: 0.15 }, "leave+=0.13")
        .to(under, sweep(-900), "leave+=0.16");
    },
    { scope: root },
  );

  return (
    <div ref={root} className="loader" role="status" aria-label="Loading">
      <svg className="loader-sweep" viewBox="0 0 1500 1093" preserveAspectRatio="xMidYMid slice" fill="none" aria-hidden="true">
        <path d="M1500 0C690 30 765 1068 0 1093" stroke="var(--brand)" strokeWidth="3000" strokeLinecap="round" />
        <path d="M0 0C810 30 735 1068 1500 1093" stroke="var(--blush)" strokeWidth="3000" strokeLinecap="round" />
      </svg>
      <div className="loader-mark" style={{ visibility: "hidden", color: "var(--brand)" }}>
        <LoaderMark />
      </div>
    </div>
  );
};
