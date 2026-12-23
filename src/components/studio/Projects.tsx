import { useId, useRef } from "react";
import { site } from "@/content/site";
import type { Project } from "@/content/types";
import { gsap, prefersReducedMotion, SplitText, useGSAP } from "@/lib/motion";
import { ArrowIcon } from "./icons";
import { PillButton, SectionHeader, Sticker } from "./ui";

const BRUSH =
  "M25 154S150-28 236 40C351 133-86 535 63 618 173 680 467-70 646 40 889 190-74 862 151 984c186 100 376-531 514-433S416 926 501 984s202-190 202-190";

const ProjectCard = ({ project }: { project: Project }) => {
  const root = useRef<HTMLAnchorElement>(null);
  const maskId = useId();

  // On hover a color stroke scrubs across, and the second picture follows it in.
  useGSAP(
    () => {
      const card = root.current;
      if (!card || !window.matchMedia("(hover: hover)").matches || prefersReducedMotion()) return;
      const strokes = card.querySelectorAll(".project-brush path");
      gsap.set(strokes, { drawSVG: "100% 100%", strokeWidth: 0 });
      gsap.set(".project-brush", { autoAlpha: 1 });
      const tl = gsap
        .timeline({ paused: true, defaults: { ease: "power1.inOut" } })
        .to(strokes[0], { drawSVG: "0% 100%", strokeWidth: 1200, duration: 0.95 }, 0)
        .to(strokes[1], { drawSVG: "0% 100%", strokeWidth: 1200, duration: 1.05 }, 0.35)
        .to(".project-arrow svg", { rotation: -45, transformOrigin: "50% 50%", duration: 0.28, ease: "power2.out" }, 0)
        .to(".project-arrow svg", { rotation: 0, duration: 0.65, ease: "elastic.out(1.15, 0.35)" }, 0.28);
      const enter = () => tl.timeScale(1).play();
      const leave = () => tl.timeScale(1.3).reverse();
      card.addEventListener("mouseenter", enter);
      card.addEventListener("mouseleave", leave);
      return () => {
        card.removeEventListener("mouseenter", enter);
        card.removeEventListener("mouseleave", leave);
      };
    },
    { scope: root },
  );

  return (
    <a ref={root} className="project-card" href={project.href} target="_blank" rel="noreferrer">
      <span className="project-frame">
        <img src={project.image} alt="" decoding="async" />
        <svg className="project-brush" viewBox="0 0 728 1020" preserveAspectRatio="xMidYMid slice" fill="none" aria-hidden="true" style={{ visibility: "hidden" }}>
          <defs>
            <mask id={maskId} maskUnits="userSpaceOnUse" x="-200" y="-200" width="1128" height="1420">
              <path d={BRUSH} stroke="#fff" strokeLinecap="round" strokeLinejoin="round" />
            </mask>
          </defs>
          <path d={BRUSH} stroke={project.brush} strokeLinecap="round" strokeLinejoin="round" />
          <image href={project.hoverImage} width="728" height="1020" preserveAspectRatio="xMidYMid slice" mask={`url(#${maskId})`} />
        </svg>
      </span>
      <span className="project-meta">
        <span className="project-badge">
          <img src={project.badge} alt="" decoding="async" />
        </span>
        <span className="project-words">
          <span className="project-name">{project.name}</span>
          <span className="project-kind">{project.kind}</span>
        </span>
        <span className="project-arrow">
          <ArrowIcon />
        </span>
      </span>
    </a>
  );
};

export const Projects = () => {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      if (prefersReducedMotion()) return;

      // Cards open up from a small tilted window.
      gsap.utils.toArray<HTMLElement>(".project-reveal").forEach((wrap, i) => {
        const side = i % 2 === 0 ? -1 : 1;
        gsap
          .timeline({
            defaults: { duration: 1.25, ease: "power3.out" },
            scrollTrigger: { trigger: wrap, start: "top 85%", toggleActions: "play none none reverse" },
          })
          .fromTo(wrap, { clipPath: "inset(42.5% 42.5% 42.5% 42.5% round 36px)" }, { clipPath: "inset(0% 0% 0% 0% round 0px)" }, 0)
          .from(wrap.children, { scale: 1.45, rotationX: 25, rotationY: 16 * side, rotation: 4 * side, transformPerspective: 800 }, 0);
      });

      SplitText.create(".projects-end-copy", {
        type: "lines",
        mask: "lines",
        autoSplit: true,
        onSplit: ({ lines }) => {
          const lineTime = lines.length * 0.12 + 0.5;
          const tl = gsap.timeline({ scrollTrigger: { trigger: ".projects-end", start: "top 80%" } });
          tl.timeScale(0.75);
          tl.from(lines, { yPercent: 115, autoAlpha: 0, duration: 0.85, stagger: 0.12, ease: "back.out(1.4)" }, 0);
          gsap.utils.toArray<HTMLElement>(".projects-end .sticker").forEach((sticker, i, all) => {
            const at = 0.2 + (i / all.length) * lineTime * 0.7;
            tl.from(sticker, { autoAlpha: 0, scale: 0.4, y: 20, duration: 0.55, ease: "back.out(2.5)" }, at);
          });
          tl.from(".projects-end .pill-button", { autoAlpha: 0, scale: 0.4, y: 20, duration: 0.55, ease: "back.out(2.5)" }, lineTime + 0.15);
          return tl;
        },
      });
    },
    { scope: root },
  );

  const { label, title, items, end } = site.projects;
  return (
    <section ref={root} id="work" className="projects">
      <SectionHeader label={label} title={title} />
      <div className="project-grid">
        {items.map((project) => (
          <div key={project.name} className="project-reveal">
            <ProjectCard project={project} />
          </div>
        ))}
      </div>
      <div className="projects-end">
        <div className="projects-end-inner">
          <p className="projects-end-copy">{end.text}</p>
          {end.stickers.map((text) => (
            <Sticker key={text}>{text}</Sticker>
          ))}
          <PillButton href={end.href}>{end.cta}</PillButton>
        </div>
      </div>
    </section>
  );
};
