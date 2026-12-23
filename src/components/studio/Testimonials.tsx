import { useRef } from "react";
import { site } from "@/content/site";
import { gsap, prefersReducedMotion, useGSAP } from "@/lib/motion";
import { UpArrowIcon } from "./icons";
import { SectionHeader } from "./ui";

const LEAN = [-7.5, 6.8, -5.5, 8.2, -8.5, 6.2, -7, 7.8];

/** A loose stack of cards. Top half deals the next one, bottom half brings the last one back. */
export const Testimonials = () => {
  const root = useRef<HTMLElement>(null);
  const deal = useRef<(step: 1 | -1) => void>(() => undefined);

  const { contextSafe } = useGSAP(
    () => {
      const board = root.current?.querySelector<HTMLElement>(".testimonial-board");
      if (!board) return;
      const cards = gsap.utils.toArray<HTMLElement>(".testimonial-card");
      const ticks = gsap.utils.toArray<HTMLElement>(".testimonial-ticks i");
      const count = cards.length;
      const lean = (i: number) => LEAN[i % LEAN.length];
      let current = 0;
      let busy = false;

      const layer = () =>
        cards.forEach((card, i) => {
          card.style.zIndex = String(count - ((i - current + count) % count));
          card.setAttribute("aria-hidden", String(i !== current));
          ticks[i].classList.toggle("is-active", i === current);
        });
      cards.forEach((card, i) => gsap.set(card, { rotation: i === 0 ? 0 : lean(i) }));
      layer();

      deal.current = (step) => {
        if (busy || count < 2) return;
        const from = current;
        const to = (current + step + count) % count;
        if (prefersReducedMotion()) {
          current = to;
          cards.forEach((card, i) => gsap.set(card, { rotation: i === to ? 0 : lean(i) }));
          layer();
          return;
        }
        busy = true;
        // Going forward the top card flies off and tucks under. Going back the last card slides out and lands on top.
        const mover = step === 1 ? from : to;
        const swing = lean(mover) + (mover % 2 === 0 ? 9 : -9);
        gsap
          .timeline({ defaults: { duration: 0.38 }, onComplete: () => { busy = false; } })
          .to(cards[mover], { yPercent: step === 1 ? -140 : 120, rotation: swing, ease: "power2.inOut" }, 0)
          .to(cards[step === 1 ? to : from], { rotation: step === 1 ? 0 : lean(from), ease: "power2.out" }, 0)
          .add(() => { current = to; layer(); })
          .to(cards[mover], { yPercent: 0, rotation: step === 1 ? lean(from) : 0, ease: "power2.out" });
      };

      // Arrow that follows the mouse and points the way.
      if (window.matchMedia("(hover: hover)").matches && !prefersReducedMotion()) {
        const cursor = ".testimonial-cursor";
        gsap.set(cursor, { xPercent: -50, yPercent: -50, scale: 0 });
        const toX = gsap.quickTo(cursor, "x", { duration: 0.15, ease: "power2.out" });
        const toY = gsap.quickTo(cursor, "y", { duration: 0.15, ease: "power2.out" });
        let down = false;
        const place = (e: MouseEvent) => {
          const box = board.getBoundingClientRect();
          return { x: e.clientX - box.left, y: e.clientY - box.top, lower: e.clientY - box.top > box.height / 2 };
        };
        const enter = (e: MouseEvent) => {
          const at = place(e);
          down = at.lower;
          toX(at.x, at.x);
          toY(at.y, at.y);
          gsap.set(cursor, { rotation: down ? 180 : 0 });
          gsap.to(cursor, { scale: 1, autoAlpha: 1, duration: 0.3, ease: "back.out(2)", overwrite: "auto" });
        };
        const move = (e: MouseEvent) => {
          const at = place(e);
          toX(at.x);
          toY(at.y);
          if (at.lower !== down) {
            down = at.lower;
            gsap.to(cursor, { rotation: down ? 180 : 0, duration: 0.25, ease: "power2.out", overwrite: "auto" });
          }
        };
        const leave = () => gsap.to(cursor, { scale: 0, autoAlpha: 0, duration: 0.2, ease: "power2.in", overwrite: "auto" });
        board.addEventListener("mouseenter", enter);
        board.addEventListener("mousemove", move);
        board.addEventListener("mouseleave", leave);
        return () => {
          board.removeEventListener("mouseenter", enter);
          board.removeEventListener("mousemove", move);
          board.removeEventListener("mouseleave", leave);
        };
      }
    },
    { scope: root },
  );

  const next = contextSafe(() => deal.current(1));
  const previous = contextSafe(() => deal.current(-1));

  return (
    <section ref={root} id="results" className="testimonials">
      <SectionHeader label={site.testimonials.label} title={site.testimonials.title} />
      <div className="testimonial-stage">
        <div className="testimonial-board">
          <div aria-live="polite">
            {site.testimonials.items.map((item) => (
              <article key={item.headline} className="testimonial-card">
                <h3 className="testimonial-headline">{item.headline}</h3>
                <div className="testimonial-body">
                  <div className="testimonial-person">
                    <div className="testimonial-photo">
                      <img src={item.photo} alt="" loading="lazy" decoding="async" />
                    </div>
                    <div>
                      <p className="testimonial-name">{item.name}</p>
                      <p className="testimonial-role">{item.role}</p>
                    </div>
                  </div>
                  <blockquote className="testimonial-quote">{item.quote}</blockquote>
                </div>
              </article>
            ))}
          </div>
          <div className="testimonial-ticks" aria-hidden="true">
            {site.testimonials.items.map((item) => (
              <i key={item.headline} />
            ))}
          </div>
          <button type="button" className="testimonial-hit" onClick={next} aria-label="Next testimonial" />
          <button type="button" className="testimonial-hit is-prev" onClick={previous} aria-label="Previous testimonial" />
          <span className="testimonial-cursor" aria-hidden="true">
            <UpArrowIcon />
          </span>
        </div>
      </div>
    </section>
  );
};
