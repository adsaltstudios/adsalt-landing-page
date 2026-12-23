import { forwardRef, useRef, type ReactNode } from "react";
import { gsap, prefersReducedMotion, tilt, useGSAP } from "@/lib/motion";
import { cn } from "@/lib/utils";
import { ArrowIcon } from "./icons";

const canHover = () =>
  window.matchMedia("(hover: hover)").matches && !prefersReducedMotion();

interface LinkOrButtonProps {
  href?: string;
  onClick?: () => void;
  className?: string;
  children: ReactNode;
}

const isExternal = (href: string) => /^https?:/.test(href);

/** Renders a link when there is an href, otherwise a real button. */
const LinkOrButton = forwardRef<HTMLElement, LinkOrButtonProps>(
  ({ href, onClick, className, children }, ref) =>
    href ? (
      <a
        ref={ref as React.Ref<HTMLAnchorElement>}
        href={href}
        onClick={onClick}
        className={className}
        {...(isExternal(href) ? { target: "_blank", rel: "noreferrer" } : {})}
      >
        {children}
      </a>
    ) : (
      <button ref={ref as React.Ref<HTMLButtonElement>} type="button" onClick={onClick} className={className}>
        {children}
      </button>
    ),
);
LinkOrButton.displayName = "LinkOrButton";

interface ActionProps {
  href?: string;
  onClick?: () => void;
  className?: string;
  children: ReactNode;
}

/** Dark pill with a round arrow. Leans toward the cursor and floods with color on hover. */
export const PillButton = ({ className, children, ...props }: ActionProps) => {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const el = root.current;
      if (!el || !canHover()) return;
      const flood = el.querySelector(".pill-flood");
      const arrow = el.querySelector(".pill-arrow");
      const inner = el.querySelectorAll(".pill-label, .pill-arrow");
      let nudge: gsap.core.Timeline | undefined;

      const enter = () => {
        gsap.to(flood, { scale: 10, duration: 0.55, ease: "power2.out", overwrite: "auto" });
        nudge?.kill();
        nudge = gsap
          .timeline({ repeat: -1, repeatDelay: 0.2 })
          .to(arrow, { rotation: -25, duration: 0.22, ease: "power2.out" })
          .to(arrow, { rotation: 0, duration: 0.4, ease: "back.out(2.5)" });
      };
      const move = (e: MouseEvent) => {
        const box = el.getBoundingClientRect();
        const dx = e.clientX - (box.left - Number(gsap.getProperty(el, "x")) + box.width / 2);
        const dy = e.clientY - (box.top - Number(gsap.getProperty(el, "y")) + box.height / 2);
        gsap.to(el, { x: dx * 0.35, y: dy * 0.35, duration: 0.3, ease: "power2.out", overwrite: "auto" });
        gsap.to(inner, { x: dx * 0.15, y: dy * 0.15, duration: 0.3, ease: "power2.out", overwrite: "auto" });
      };
      const leave = () => {
        nudge?.kill();
        gsap.to(arrow, { rotation: 0, duration: 0.35, ease: "power2.out" });
        gsap.to([el, ...inner], { x: 0, y: 0, duration: 0.8, ease: "elastic.out(1.1, 0.4)", overwrite: "auto" });
        gsap.to(flood, { scale: 1, duration: 0.45, ease: "power2.out", overwrite: "auto" });
      };

      el.addEventListener("mouseenter", enter);
      el.addEventListener("mousemove", move);
      el.addEventListener("mouseleave", leave);
      return () => {
        nudge?.kill();
        el.removeEventListener("mouseenter", enter);
        el.removeEventListener("mousemove", move);
        el.removeEventListener("mouseleave", leave);
      };
    },
    { scope: root },
  );

  return (
    <LinkOrButton ref={root} className={cn("pill-button", className)} {...props}>
      <span className="pill-label">{children}</span>
      <span className="pill-arrow">
        <ArrowIcon />
      </span>
      <span className="pill-flood" aria-hidden="true" />
    </LinkOrButton>
  );
};

/** Light nav pill that gets scribbled in on hover. */
export const ScribbleButton = ({ className, children, ...props }: ActionProps) => {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const el = root.current;
      if (!el || !canHover()) return;
      const path = el.querySelector("path");
      gsap.set(path, { drawSVG: "0%", strokeWidth: 0 });
      const tl = gsap
        .timeline({ paused: true })
        .to(path, { drawSVG: "100%", strokeWidth: 26, duration: 0.5, ease: "power1.inOut" });
      const enter = () => tl.timeScale(1).play();
      const leave = () => tl.timeScale(1.4).reverse();
      el.addEventListener("mouseenter", enter);
      el.addEventListener("mouseleave", leave);
      return () => {
        el.removeEventListener("mouseenter", enter);
        el.removeEventListener("mouseleave", leave);
      };
    },
    { scope: root },
  );

  return (
    <LinkOrButton ref={root} className={cn("scribble-button", className)} {...props}>
      <span className="scribble-label">{children}</span>
      <svg className="scribble" viewBox="0 0 76 36" preserveAspectRatio="none" fill="none" aria-hidden="true">
        <path
          d="M-2 24C6 8 14 0 17 6s-11 20-4 23S30-6 40 2 26 27 35 33 58-4 66 5s-9 25 0 24 12-8 12-8"
          stroke="currentColor"
          strokeWidth="0"
          strokeLinecap="round"
        />
      </svg>
    </LinkOrButton>
  );
};

/** Tilted label that looks stuck onto the headline. */
export const Sticker = ({ className, children }: { className?: string; children: ReactNode }) => (
  <span className={cn("sticker", className)}>
    <span className="sticker-text">{children}</span>
  </span>
);

/** Splits text into letters without hurting screen readers. */
export const Letters = ({ text, className }: { text: string; className?: string }) => (
  <>
    <span className="sr-only">{text}</span>
    <span aria-hidden="true" className={className}>
      {text.split(" ").map((word, w, words) => (
        <span key={w}>
          <span className="word">
            {[...word].map((char, c) => (
              <span key={c} className="letter">
                {char}
              </span>
            ))}
          </span>
          {w < words.length - 1 && " "}
        </span>
      ))}
    </span>
  </>
);

/** Text link whose letters hop one after another on hover. */
export const HopLink = ({ href, className, children }: { href: string; className?: string; children: string }) => {
  const root = useRef<HTMLAnchorElement>(null);

  useGSAP(
    () => {
      const el = root.current;
      if (!el || !canHover()) return;
      const letters = el.querySelectorAll(".letter");
      const enter = () =>
        letters.forEach((letter, i) =>
          gsap
            .timeline({ delay: i * 0.035, defaults: { overwrite: "auto" } })
            .to(letter, { scale: 1.14, rotation: tilt(7), duration: 0.38, ease: "back.out(1.8)" })
            .to(letter, { scale: 1, rotation: 0, duration: 0.5, ease: "power2.out" }),
        );
      el.addEventListener("mouseenter", enter);
      return () => el.removeEventListener("mouseenter", enter);
    },
    { scope: root },
  );

  return (
    <a
      ref={root}
      href={href}
      className={cn("hop-link", className)}
      {...(isExternal(href) ? { target: "_blank", rel: "noreferrer" } : {})}
    >
      <Letters text={children} />
    </a>
  );
};

/** Small label on the left, oversized headline in the middle. */
export const SectionHeader = ({ label, title, narrow }: { label: string; title: string; narrow?: boolean }) => (
  <div className="section-header">
    <p className="eyebrow">{label}</p>
    <h2 className={cn("section-title", narrow && "is-narrow")}>{title}</h2>
  </div>
);
