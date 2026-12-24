import { useEffect, useRef, useState } from "react";
import { site } from "@/content/site";
import { gsap, prefersReducedMotion, useGSAP } from "@/lib/motion";
import { cn } from "@/lib/utils";
import { CloseIcon } from "./icons";
import { Wordmark } from "./Logo";
import { TextLink } from "./ui";

/** Full-screen "let's talk" panel. A brush stroke floods the screen, then the words settle in. */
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
      const pieces = ".contact-logo, .contact-close, .contact-main";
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
      // Opacity only: a hidden Close button could not take keyboard focus.
      tl.from(".contact-logo, .contact-close, .contact-lead > *, .contact-details > div", { opacity: 0, y: 24, duration: 0.8, stagger: 0.07, ease: "power3.out" }, 0.5);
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
          <p className="contact-title">{contact.title}</p>
          <p className="contact-aside">{contact.aside}</p>
        </div>
        <div className="contact-details">
          {contact.details.map((detail) => (
            <div key={detail.label}>
              <p>{detail.label}</p>
              <TextLink href={detail.href}>{detail.text}</TextLink>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
