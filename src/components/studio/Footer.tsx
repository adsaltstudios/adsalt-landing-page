import { useRef } from "react";
import { site } from "@/content/site";
import { gsap, prefersReducedMotion, ScrollTrigger, SplitText, useGSAP } from "@/lib/motion";
import { ArrowIcon } from "./icons";
import { FooterMark } from "./Logo";
import { HopLink, PillButton } from "./ui";

export const Footer = ({ onContact }: { onContact: () => void }) => {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      if (prefersReducedMotion()) return;
      SplitText.create(".footer-title", {
        type: "lines",
        mask: "lines",
        autoSplit: true,
        onSplit: ({ lines }) =>
          gsap.from(lines, {
            yPercent: 115,
            autoAlpha: 0,
            duration: 0.8,
            stagger: 0.1,
            ease: "back.out(1.6)",
            scrollTrigger: { trigger: root.current, start: "top 80%" },
          }),
      });

      // The big logo stretches with the scroll and springs into place at the end.
      const mark = ".footer-mark";
      let settled = false;
      const settle = () => {
        if (settled) return;
        settled = true;
        gsap.to(mark, { scaleY: 1, duration: 1.4, ease: "elastic.out(1.2, 0.35)", overwrite: true });
      };
      gsap.set(mark, { scaleY: 0.15 });
      ScrollTrigger.create({
        trigger: root.current,
        start: "top bottom",
        end: "bottom bottom",
        onUpdate: (self) => {
          if (self.progress >= 0.9) return settle();
          settled = false;
          const stretch = self.direction === 1 ? self.progress * 1.15 + Math.min(Math.abs(self.getVelocity()) / 1500, 0.25) : self.progress * 0.95;
          gsap.to(mark, { scaleY: gsap.utils.clamp(0.15, 1.4, 0.15 + stretch), duration: 0.1, overwrite: true });
        },
        onLeave: settle,
      });
    },
    { scope: root },
  );

  const { footer } = site;
  return (
    <footer ref={root} className="site-footer">
      <svg className="footer-doodle" viewBox="0 0 1440 900" preserveAspectRatio="xMidYMid slice" fill="none" stroke="currentColor" strokeWidth="26" strokeLinecap="round" aria-hidden="true">
        <path d="M-40 420c120-60 250-20 280-140S150 60 260 20s120 160 40 250-200 60-160-40" />
        <path d="M120 700c-60-120 20-260 130-220s70 210-40 250S20 860 60 960" />
        <path d="M420 960c-60-160 60-200 160-160s60 160-40 120-60-200 60-260 200-20 160 80" />
        <path d="M700-40c-40 120 60 180 160 140s160-20 140 80-130 90-110-10 140-150 230-80 40 220-60 280-190 20-160-70 160-90 220 10 10 240-110 260" />
        <path d="M1480 120c-120-60-260-40-260 60s120 110 130 10-90-180-190-230" />
        <path d="M1480 640c-140-80-300-40-290 70s150 90 130-20-120-150-230-110" />
        <path d="M760 420c-120-60-260 0-240 90s150 60 120-30-140-140-230-90" />
      </svg>
      <div className="footer-shade" aria-hidden="true" />

      <div className="footer-top">
        <div className="footer-lead">
          <h2 className="footer-title">{footer.title}</h2>
          <PillButton onClick={onContact}>{site.cta}</PillButton>
          <div className="footer-block">
            <p className="footer-label">Email me</p>
            <HopLink href={`mailto:${site.email}`}>{site.email}</HopLink>
          </div>
        </div>
        <div className="footer-columns">
          <div className="footer-row">
            <nav className="footer-block" aria-label="Footer">
              <p className="footer-label">Main menu</p>
              {footer.links.map((link) => (
                <HopLink key={link.href} href={link.href}>
                  {link.label}
                </HopLink>
              ))}
            </nav>
            <ul className="footer-social">
              {footer.external.map((link) => (
                <li key={link.href}>
                  <a href={link.href} {...(link.href.startsWith("http") ? { target: "_blank", rel: "noreferrer" } : {})}>
                    <span className="hop-link">{link.label}</span>
                    <ArrowIcon />
                  </a>
                </li>
              ))}
            </ul>
          </div>
          <div className="footer-row">
            <p>
              {footer.signoff[0]}
              <br />
              {footer.signoff[1]}
            </p>
            <p>
              {footer.place[0]}
              <br />
              {footer.place[1]}
            </p>
          </div>
        </div>
      </div>

      <div className="footer-bottom">
        <p className="footer-legal">
          © {new Date().getFullYear()} {site.name}
        </p>
        <div className="footer-mark">
          <FooterMark />
        </div>
      </div>
    </footer>
  );
};
