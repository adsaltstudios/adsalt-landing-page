import { useRef } from "react";
import { site } from "@/content/site";
import { work } from "@/content/work";
import { useRise } from "@/hooks/use-rise";
import { gsap, prefersReducedMotion, useGSAP } from "@/lib/motion";
import { cn } from "@/lib/utils";

/** Who Adam is. The statement darkens word by word as you read down. */
export const About = () => {
  const root = useRef<HTMLElement>(null);
  useRise(root);

  useGSAP(
    () => {
      if (prefersReducedMotion()) return;
      gsap.from(".about-word", {
        opacity: 0.22,
        stagger: 0.1,
        ease: "none",
        scrollTrigger: { trigger: ".about-text", start: "top 80%", end: "bottom 45%", scrub: 0.6 },
      });
    },
    { scope: root },
  );

  const { portrait } = work;
  return (
    <section ref={root} id="about" className={cn("about section", portrait && "has-portrait")}>
      {portrait && <img className="about-portrait" data-rise src={portrait.src} alt={portrait.alt} width={886} height={886} decoding="async" />}
      <div>
        <h2 className="about-label">{site.about.label}</h2>
        <p className="about-text">
          {site.about.text.split(" ").map((word, i) => (
            <span key={i}>
              <span className="about-word">{word}</span>{" "}
            </span>
          ))}
        </p>
      </div>
    </section>
  );
};
