import { useEffect, useRef, useState } from "react";
import { site } from "@/content/site";
import { gsap, prefersReducedMotion, tilt, useGSAP } from "@/lib/motion";
import { cn } from "@/lib/utils";
import { ContactArt } from "./ContactArt";
import { CloseIcon } from "./icons";
import { Wordmark } from "./Logo";
import { HopLink, Letters } from "./ui";

/** Full-screen "let's talk" panel. A brush stroke floods the screen, then the words pop in. */
export const ContactPanel = ({ open, onClose }: { open: boolean; onClose: () => void }) => {
  const root = useRef<HTMLDivElement>(null);
  const closeButton = useRef<HTMLButtonElement>(null);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    if (open) setMounted(true);
  }, [open]);

  // Keyboard: focus moves in when it opens, Escape closes. The page hands focus back.
  useEffect(() => {
    if (!open || !mounted) return;
    closeButton.current?.focus();
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, mounted, onClose]);

  useGSAP(
    () => {
      if (!mounted) return;
      const flood = ".contact-flood path";
      const pieces = ".contact-logo, .contact-close, .contact-main, .contact-chip, .contact-art";
      if (prefersReducedMotion()) {
        gsap.set(flood, { drawSVG: "100%", strokeWidth: 1600 });
        if (!open) setMounted(false);
        return;
      }
      if (!open) {
        gsap
          .timeline({ onComplete: () => setMounted(false) })
          .to(pieces, { autoAlpha: 0, y: -15, duration: 0.3, ease: "power2.in" }, 0)
          .to(flood, { drawSVG: "0%", strokeWidth: 0, duration: 0.45, ease: "power2.in" }, 0.1);
        return;
      }
      gsap.set(pieces, { autoAlpha: 1, y: 0 });
      const tl = gsap.timeline();
      tl.fromTo(flood, { drawSVG: "0%", strokeWidth: 0 }, { drawSVG: "100%", strokeWidth: 1600, duration: 0.9, ease: "power2.inOut" }, 0);
      const start = 0.45;
      const pop = { scale: 0.4, autoAlpha: 0, duration: 0.7, ease: "back.out(2.5)" };
      tl.from(".contact-logo", { ...pop, scale: 0, duration: 0.65 }, start);
      tl.from(".contact-close", { ...pop, y: 20 }, start + 0.1);
      gsap.utils.toArray<HTMLElement>(".contact-line .letter").forEach((letter, i) => {
        const at = start + 0.15 + i * 0.022;
        tl.fromTo(letter, { autoAlpha: 0, scale: 0.5 }, { autoAlpha: 1, scale: 1.1, rotation: tilt(6), duration: 0.45, ease: "back.out(2)" }, at);
        tl.to(letter, { scale: 1, rotation: 0, duration: 0.6, ease: "power2.out" }, at + 0.45);
      });
      tl.from(".contact-aside", { y: 40, autoAlpha: 0, duration: 0.85, ease: "back.out(1.4)" }, start + 0.3);
      tl.from(".contact-details > div", { y: 24, autoAlpha: 0, duration: 0.7, stagger: 0.1, ease: "back.out(1.5)" }, start + 0.3);
      tl.from(".contact-chip", { ...pop, y: 20, stagger: 0.12 }, start + 0.45);
      tl.from(".contact-art", { scale: 0.8, autoAlpha: 0, rotation: tilt(3), transformOrigin: "50% 100%", duration: 0.75, ease: "back.out(1.8)" }, start + 0.4);
    },
    { scope: root, dependencies: [open, mounted] },
  );

  const { contact } = site;
  return (
    <div ref={root} className={cn("contact", mounted && "is-open")} role="dialog" aria-modal="true" aria-label={site.cta} aria-hidden={!mounted}>
      <svg className="contact-flood" viewBox="0 0 998 901" preserveAspectRatio="xMidYMid slice" fill="none" aria-hidden="true">
        <path
          d="M372 886s507 0 483-120C802 504 20 1042 20 646 20 316 952 584 978 318 1000 90 194 431 111 221 35 27 565 19 565 19"
          stroke="currentColor"
          strokeWidth="1600"
          strokeLinecap="round"
        />
      </svg>

      <div className="contact-bar">
        <div className="contact-logo">
          <Wordmark />
        </div>
        <button ref={closeButton} type="button" className="contact-close" onClick={onClose}>
          <CloseIcon />
          <span>Close</span>
        </button>
      </div>

      <div className="contact-main">
        <div className="contact-lead">
          {contact.lines.map((line) => (
            <p key={line} className="contact-line">
              <Letters text={line} />
            </p>
          ))}
          <p className="contact-aside">{contact.aside}</p>
        </div>
        <div className="contact-details">
          {contact.details.map((detail) => (
            <div key={detail.label}>
              <p>{detail.label}</p>
              <HopLink href={detail.href}>{detail.text}</HopLink>
            </div>
          ))}
        </div>
      </div>

      {contact.chips.map((chip, i) => (
        <a
          key={chip.href}
          className={cn("contact-chip", i === 0 ? "is-left" : "is-right")}
          href={chip.href}
          {...(chip.href.startsWith("http") ? { target: "_blank", rel: "noreferrer" } : {})}
        >
          <span>{chip.label}</span>
        </a>
      ))}
      <div className="contact-art">
        <ContactArt />
      </div>
    </div>
  );
};
