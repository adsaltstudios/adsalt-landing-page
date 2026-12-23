import { useRef } from "react";
import { gsap, prefersReducedMotion, useGSAP } from "@/lib/motion";
import { LoaderMark } from "./Logo";

/** Full-screen color that shakes the logo in, then sweeps away to reveal the page. */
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

      const sweep = (x: number) => ({
        drawSVG: "50% 100%",
        strokeWidth: 1000,
        x,
        y: 1800,
        duration: 0.65,
        ease: "power2.inOut",
      });

      gsap
        .timeline({ delay: 0.25, onComplete: onDone })
        .timeScale(1.15)
        .set(".loader-mark", { autoAlpha: 1 })
        .from(".mark-cap", { y: -260, autoAlpha: 0, rotation: -14, transformOrigin: "50% 100%", duration: 0.7, ease: "back.out(1.7)" })
        .from(".mark-lid", { scale: 0, transformOrigin: "50% 0%", duration: 0.45, ease: "back.out(2.5)" }, "-=0.3")
        .to(".mark-shaker", { rotation: 9, transformOrigin: "50% 50%", duration: 0.09, repeat: 5, yoyo: true, ease: "sine.inOut" })
        .set(".mark-shaker", { rotation: 0 })
        .from(".mark-grain", { y: -70, scale: 0, transformOrigin: "50% 50%", duration: 0.5, stagger: 0.08, ease: "bounce.out" }, "-=0.35")
        .from(".mark-letter", { y: 60, scale: 0, rotation: () => gsap.utils.random(-25, 25), transformOrigin: "50% 100%", duration: 0.6, stagger: 0.07, ease: "back.out(2.6)" }, "-=0.45")
        .to({}, { duration: 0.35 })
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
