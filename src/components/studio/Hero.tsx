import { Fragment, useRef } from "react";
import { site } from "@/content/site";
import { gsap, prefersReducedMotion, SplitText, useGSAP } from "@/lib/motion";
import { HeroScene } from "./HeroScene";
import { Sticker } from "./ui";

const RIBBON = "M-43 293C180 174 464 116 713 91c222-23 454-16 724 14";

export const Hero = ({ ready }: { ready: boolean }) => {
  const root = useRef<HTMLElement>(null);

  // Headline rises, stickers pop on, loops draw in. Waits for the loader.
  useGSAP(
    () => {
      if (prefersReducedMotion()) return;
      if (!ready) {
        gsap.set(".hero-title, .hero .sticker, .hero-loop", { autoAlpha: 0 });
        return;
      }
      gsap.set(".hero-title, .hero .sticker, .hero-loop", { autoAlpha: 1 });
      const split = SplitText.create(".hero-title", { type: "lines", mask: "lines", linesClass: "line" });
      const lineTime = split.lines.length * 0.12 + 0.5;
      const tl = gsap.timeline().timeScale(0.75);

      tl.from(split.lines, { yPercent: 115, autoAlpha: 0, duration: 0.85, stagger: 0.12, ease: "back.out(1.4)" }, 0);
      gsap.utils.toArray<HTMLElement>(".sticker").forEach((sticker, i, all) => {
        const at = 0.2 + (i / all.length) * lineTime * 0.7;
        tl.from(sticker, { autoAlpha: 0, scale: 0.4, y: 20, duration: 0.55, ease: "back.out(2.5)" }, at);
        tl.from(sticker.children, { yPercent: 105, autoAlpha: 0, duration: 0.5, ease: "back.out(1.6)" }, at + 0.15);
      });
      tl.from(".hero-loop path", { drawSVG: "0%", strokeWidth: 0, duration: 0.9, stagger: 0.15, ease: "power2.out" }, lineTime * 0.4);
      // Undo the split afterwards so the headline can re-wrap on resize.
      tl.add(() => split.revert());
    },
    { scope: root, dependencies: [ready], revertOnUpdate: true },
  );

  // Ribbon draws in when scrolled to; its text runs forever.
  useGSAP(
    () => {
      if (prefersReducedMotion()) return;
      const ribbon = ".hero-ribbon-band, .hero-ribbon-mask";
      gsap.from(ribbon, {
        drawSVG: "100% 100%",
        duration: 1.3,
        ease: "power2.out",
        scrollTrigger: { trigger: ".hero-ribbon", start: "top 85%", once: true },
      });
      let run: gsap.core.Tween | undefined;
      document.fonts.ready.then(() => {
        const unit = root.current?.querySelector<SVGTSpanElement>(".hero-ribbon tspan");
        const length = unit?.getComputedTextLength();
        if (!length) return;
        run = gsap.to(".hero-ribbon textPath", { attr: { startOffset: -length }, duration: length / 75, ease: "none", repeat: -1 });
      });
      return () => run?.kill();
    },
    { scope: root },
  );

  const phrase = site.hero.ribbon.map((line) => `${line}\u00a0\u00a0•\u00a0\u00a0`).join("");

  return (
    <section ref={root} id="top" className="hero">
      <div className="hero-copy">
        <h1 className="hero-title">
          {site.hero.title.split("\n").map((line, i) => (
            <Fragment key={line}>
              {i > 0 && <br />}
              {line}
            </Fragment>
          ))}
        </h1>
        {site.hero.stickers.map((text) => (
          <Sticker key={text}>{text}</Sticker>
        ))}
      </div>

      <div className="hero-scene">
        <HeroScene />
      </div>

      <svg className="hero-loop is-left" viewBox="0 0 229 599" fill="none" aria-hidden="true">
        <path
          d="M34 584c71-27 113-108 109-190-4-58-37-112-84-141-51-32-63 133-6 153 87 30 172-37 159-153-4-33-20-74-60-131C118 74 42 12 42 12"
          stroke="currentColor"
          strokeWidth="30"
          strokeLinecap="round"
        />
      </svg>
      <svg className="hero-loop is-right" viewBox="0 0 354 487" fill="none" aria-hidden="true">
        <path
          d="M251 12C193 53 115 200 246 316c131 116 118-175-11-233C153 47 55 107 30 172-60 411 278 472 278 472"
          stroke="currentColor"
          strokeWidth="30"
          strokeLinecap="round"
        />
      </svg>

      <svg className="hero-ribbon" viewBox="0 0 1440 370" role="img" aria-label={site.hero.ribbon.join(". ")}>
        <defs>
          {/* Runs well past the right edge so new words are ready before they appear. */}
          <path id="ribbon-curve" d={`${RIBBON}L5000 507`} />
          <mask id="ribbon-reveal" maskUnits="userSpaceOnUse" x="-200" y="-200" width="1900" height="800">
            <path className="hero-ribbon-mask" d={RIBBON} stroke="#fff" strokeWidth="220" strokeLinecap="round" fill="none" />
          </mask>
        </defs>
        <path className="hero-ribbon-band" d={RIBBON} stroke="var(--brand)" strokeWidth="154" strokeLinecap="round" fill="none" />
        <g mask="url(#ribbon-reveal)" aria-hidden="true">
          <text dy="0.33em">
            <textPath href="#ribbon-curve" startOffset="0">
              {[0, 1, 2, 3, 4].map((i) => (
                <tspan key={i}>{phrase}</tspan>
              ))}
            </textPath>
          </text>
        </g>
      </svg>
    </section>
  );
};
