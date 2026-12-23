import { useRef } from "react";
import { site } from "@/content/site";
import { gsap, prefersReducedMotion, tilt, useGSAP } from "@/lib/motion";
import { Letters, Sticker } from "./ui";

/** Pinned statement that inks itself in, letter by letter, as you scroll. */
export const Manifesto = () => {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      if (prefersReducedMotion()) return;
      const css = getComputedStyle(document.documentElement);
      const brand = css.getPropertyValue("--brand").trim();
      const ink = css.getPropertyValue("--ink").trim();
      const faded = `rgb(${css.getPropertyValue("--brand-rgb").trim().split(" ").join(", ")}, 0.45)`.replace("rgb(", "rgba(");
      const letters = gsap.utils.toArray<HTMLElement>(".letter");
      const halo = (c: string) => `0.6px 0.6px 0 ${c}, -0.6px -0.6px 0 ${c}, 0.6px -0.6px 0 ${c}, -0.6px 0.6px 0 ${c}`;

      gsap.set(letters, { color: faded, textShadow: "0px 0px 0px rgba(0,0,0,0)" });
      const distance = () => (innerWidth < 480 ? 1150 : innerWidth < 992 ? 1550 : 2200);
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: root.current,
          start: "top top",
          end: () => `+=${distance()}`,
          pin: true,
          scrub: 0.8,
          anticipatePin: 1,
          invalidateOnRefresh: true,
        },
      });

      letters.forEach((letter, i) => {
        const at = (i / letters.length) * 85;
        tl.to(letter, { color: brand, scale: 1.12, rotation: tilt(4), textShadow: halo(brand), duration: 3.5, ease: "power1.out" }, at);
        tl.to(letter, { color: ink, scale: 1, rotation: 0, textShadow: "0px 0px 0px rgba(0,0,0,0)", duration: 3.5, ease: "power1.inOut" }, at + 3.5);
      });
      gsap.utils.toArray<HTMLElement>(".sticker").forEach((sticker, i) => {
        tl.from(sticker, { autoAlpha: 0, scale: 0.6, y: 24, duration: 6, ease: "back.out(2)" }, [35, 72, 96][i] ?? 96);
      });
    },
    { scope: root },
  );

  return (
    <section ref={root} id="about" className="manifesto">
      <div className="manifesto-inner">
        <h2 className="eyebrow">{site.manifesto.label}</h2>
        <p className="manifesto-copy">
          <Letters text={site.manifesto.text} />
        </p>
        {site.manifesto.stickers.map((text) => (
          <Sticker key={text}>{text}</Sticker>
        ))}
      </div>
    </section>
  );
};
