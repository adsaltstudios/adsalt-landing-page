import { useRef } from "react";
import { site } from "@/content/site";
import { gsap, prefersReducedMotion, ScrollTrigger, useGSAP } from "@/lib/motion";
import { Media } from "./Media";

const COPIES = 4;
const SPEED = 2.4;

/** Endless strip of tiles. Scrolling pushes it along, scrolling back reverses it. */
export const Showcase = () => {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      if (prefersReducedMotion()) return;
      const track = root.current?.querySelector<HTMLElement>(".showcase-track");
      if (!track) return;
      const slides = Array.from(track.children) as HTMLElement[];
      const setX = gsap.quickSetter(track, "x", "px");
      let x = 0;
      let heading = -1;
      let direction = -1;
      let push = 0;
      let loop = 0;
      let slideWidth = 0;
      const measure = () => {
        loop = slides[site.showcase.length].offsetLeft - slides[0].offsetLeft;
        slideWidth = slides[0].offsetWidth;
      };
      measure();

      const trigger = ScrollTrigger.create({
        trigger: root.current,
        start: "top bottom",
        end: "bottom top",
        onRefresh: measure,
        onUpdate: (self) => {
          heading = self.direction === 1 ? -1 : 1;
          push = Math.min(Math.abs(self.getVelocity()) / 220, 16) * heading;
        },
      });

      const tick = () => {
        if (!trigger.isActive) return;
        const frame = gsap.ticker.deltaRatio();
        direction += (heading - direction) * 0.06 * frame;
        push *= Math.pow(0.92, frame);
        x = gsap.utils.wrap(-loop, 0, x + (SPEED * direction + push) * frame);
        setX(x);
        // Tiles near the middle dip slightly smaller.
        slides.forEach((slide) => {
          const center = slide.offsetLeft + x + slideWidth / 2;
          const away = Math.min(1, Math.abs(center - innerWidth / 2) / (innerWidth * 0.45));
          slide.style.transform = `scale(${0.95 + 0.05 * away})`;
        });
      };
      gsap.ticker.add(tick);
      return () => gsap.ticker.remove(tick);
    },
    { scope: root },
  );

  return (
    <section ref={root} className="showcase" aria-label="A look at our work">
      <div className="showcase-track">
        {Array.from({ length: COPIES }, (_, copy) =>
          site.showcase.map((item) => (
            <div key={`${copy}-${item.src}`} className="showcase-slide" aria-hidden={copy > 0 || undefined}>
              <Media {...item} alt={copy > 0 ? "" : item.alt} />
            </div>
          )),
        )}
      </div>
    </section>
  );
};
