import { useRef } from "react";
import { site } from "@/content/site";
import { gsap, prefersReducedMotion, SplitText, useGSAP } from "@/lib/motion";
import { PillButton } from "./ui";

/** One headline, one line of help, one button. The ribbon from the logo intro passes behind once, then rests. */
export const Hero = ({ ready, onContact }: { ready: boolean; onContact: () => void }) => {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      if (prefersReducedMotion()) return;
      const parts = ".hero-title, .hero-foot, .hero-ribbon";
      if (!ready) {
        gsap.set(parts, { autoAlpha: 0 });
        return;
      }
      gsap.set(parts, { autoAlpha: 1 });
      const split = SplitText.create(".hero-title", { type: "lines", mask: "lines", linesClass: "line" });
      gsap
        .timeline({ defaults: { ease: "power3.out" } })
        .from(".hero-ribbon path", { drawSVG: "0%", duration: 2.2, ease: "power2.inOut" }, 0)
        .from(split.lines, { yPercent: 110, duration: 1.1, stagger: 0.12 }, 0.1)
        .from(".hero-foot > *", { autoAlpha: 0, y: 20, duration: 0.9, stagger: 0.12 }, 0.7)
        // Undo the split afterwards so the headline can re-wrap on resize.
        .add(() => split.revert());
    },
    { scope: root, dependencies: [ready], revertOnUpdate: true },
  );

  const { hero } = site;
  return (
    <section ref={root} id="top" className="hero">
      <svg className="hero-ribbon" viewBox="0 0 1440 900" preserveAspectRatio="xMidYMid slice" fill="none" aria-hidden="true">
        <path d="M1560 60C1290 40 960 130 930 330c-28 190 330 190 400 340 60 130-90 230-330 330" stroke="currentColor" strokeWidth="150" strokeLinecap="round" />
      </svg>
      <h1 className="hero-title">{hero.title}</h1>
      <div className="hero-foot">
        <div className="hero-lead">
          <p>{hero.lead}</p>
          <PillButton onClick={onContact}>{site.cta}</PillButton>
        </div>
        <div className="hero-proof">
          <p>{hero.proofLabel}</p>
          <ul>
            {hero.proof.map((name) => (
              <li key={name}>{name}</li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
};
