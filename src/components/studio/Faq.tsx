import { useRef, useState } from "react";
import { site } from "@/content/site";
import { gsap, prefersReducedMotion, ScrollTrigger, useGSAP } from "@/lib/motion";
import { FaqArt } from "./FaqArt";
import { FaqBadge } from "./Logo";

const FaqItem = ({ id, question, answer, open, onOpen }: { id: string; question: string; answer: string; open: boolean; onOpen: () => void }) => {
  const root = useRef<HTMLLIElement>(null);
  const first = useRef(true);

  useGSAP(
    () => {
      const instant = first.current || prefersReducedMotion();
      first.current = false;
      const width = open ? (window.innerWidth >= 992 ? "50%" : "75%") : "100%";
      const tl = gsap.timeline({
        defaults: { ease: "power2.out" },
        // Page height changed, so scroll-based effects below need new positions.
        onComplete: () => { if (!instant) ScrollTrigger.refresh(); },
      });
      if (open) {
        tl.set(".faq-reply", { visibility: "visible" })
          .to(".faq-question", { width, duration: 0.45 }, 0)
          .fromTo(".faq-reply", { height: 0, scale: 0 }, { height: "auto", scale: 1, duration: 0.5, ease: "back.out(1.6)" }, 0.05)
          .fromTo(".faq-badge", { scale: 0 }, { scale: 1, duration: 0.45, ease: "back.out(2)" }, 0.15)
          .fromTo(".faq-answer p", { autoAlpha: 0, y: 20 }, { autoAlpha: 1, y: 0, duration: 0.4 }, 0.35);
      } else {
        tl.to(".faq-answer p", { autoAlpha: 0, y: 15, duration: 0.22, ease: "power2.in" }, 0)
          .to(".faq-badge", { scale: 0, duration: 0.25, ease: "power2.in" }, 0.12)
          .to(".faq-reply", { height: 0, scale: 0, duration: 0.4, ease: "power2.inOut" }, 0.15)
          .to(".faq-question", { width, duration: 0.45 }, 0.18)
          .set(".faq-reply", { visibility: "hidden" });
      }
      if (instant) tl.progress(1);
    },
    { scope: root, dependencies: [open] },
  );

  return (
    <li ref={root}>
      <h3>
        <button type="button" className="faq-question" aria-expanded={open} aria-controls={id} onClick={onOpen}>
          <span>{question}</span>
        </button>
      </h3>
      <div id={id} className="faq-reply">
        <div className="faq-reply-inner">
          <div className="faq-answer">
            <p>{answer}</p>
          </div>
          <span className="faq-badge" aria-hidden="true">
            <FaqBadge />
          </span>
        </div>
      </div>
    </li>
  );
};

/** Questions and answers styled like a text conversation. */
export const Faq = () => {
  const [open, setOpen] = useState(0);

  return (
    <section id="faq" className="faq">
      <div className="faq-aside">
        <div className="faq-heading">
          <p className="eyebrow">{site.faq.label}</p>
          <h2 className="section-title">{site.faq.title}</h2>
        </div>
        <div className="faq-art">
          <FaqArt />
        </div>
      </div>
      <ul className="faq-list">
        {site.faq.items.map((item, i) => (
          <FaqItem key={item.question} id={`faq-${i}`} {...item} open={open === i} onOpen={() => setOpen(i)} />
        ))}
      </ul>
    </section>
  );
};
