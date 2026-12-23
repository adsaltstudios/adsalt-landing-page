import { useRef, type CSSProperties } from "react";
import { site } from "@/content/site";
import { gsap, prefersReducedMotion, useGSAP } from "@/lib/motion";
import { ServiceIcon } from "./ServiceIcon";
import { SectionHeader } from "./ui";

// Where each row meets the line, as a share of the drawing (wide, then phone).
const STOPS = [
  { x: 76.6, y: 7.6, mx: 63, my: 7 },
  { x: 30.4, y: 21.8, mx: 36, my: 21 },
  { x: 53, y: 35.9, mx: 64, my: 35.5 },
  { x: 90.4, y: 50, mx: 38, my: 50 },
  { x: 40.2, y: 64.1, mx: 62, my: 64 },
  { x: 73.5, y: 78.2, mx: 38, my: 78 },
  { x: 26.6, y: 92.2, mx: 60, my: 91.5 },
];

const WIDE =
  "M1601 24C1430 42 1310 90 1222 200 1140 304 1130 402 1192 410c68 8 78-88 6-136C1070 188 866 240 722 304 600 360 500 420 492 482c-10 80 92 90 192 104 106 16 148 104 172 198 26 104 126 132 226 126 112-6 212-42 300 22 58 42 82 100 80 162-2 116-122 156-242 192-130 38-240 114-370 54-104-48-196-30-202 62-6 98 92 134 202 142 152 10 328 16 340 170 10 118-150 126-310 126-200 0-462-24-496-140-30-108 114-154 134-8 16 120-36 246-88 322-78 112-218 150-415 150";
const COMPACT =
  "M470 14C390 44 262 60 256 118c-6 90-104 98-110 206-6 122 112 128 114 228 2 112-104 106-106 226-2 114 96 106 98 218 2 120-98 102-98 218 0 104 90 96 90 206 0 80-120 116-300 130";

const Path = ({ compact }: { compact?: boolean }) => (
  <svg
    className={compact ? "services-path is-compact" : "services-path"}
    viewBox={compact ? "0 0 407 1556" : "0 0 1616 2187"}
    fill="none"
    stroke="currentColor"
    strokeWidth={compact ? 18 : 16}
    strokeLinecap="round"
    aria-hidden="true"
  >
    <path d={compact ? COMPACT : WIDE} opacity="0.25" />
    <path className="services-ink" d={compact ? COMPACT : WIDE} />
  </svg>
);

/** The hole the line comes out of, or disappears into. */
const Port = ({ end }: { end?: boolean }) => (
  <svg className={end ? "service-port is-end" : "service-port is-start"} viewBox="0 0 33 38" aria-hidden="true">
    <g transform={end ? "matrix(-1 0 0 1 33 0)" : undefined}>
      <ellipse cx="20.5" cy="34.5" rx="12.5" ry="3.5" fill="var(--ink)" />
      <ellipse cx="16" cy="18.6" rx="12.4" ry="17.6" fill="var(--ink)" />
      <ellipse cx="12.8" cy="18" rx="12" ry="17.3" fill="var(--brand)" stroke="var(--ink)" />
    </g>
  </svg>
);

export const Services = () => {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      if (prefersReducedMotion()) return;
      const tl = gsap.timeline({
        scrollTrigger: { trigger: ".services-body", start: "top 70%", end: "bottom 70%", scrub: 1.2, invalidateOnRefresh: true },
      });
      tl.from(".services-ink", { drawSVG: "0%", duration: 1, ease: "none" }, 0);

      const rows = gsap.utils.toArray<HTMLElement>(".service");
      rows.forEach((row, i) => {
        const at = Math.max(0, i / (rows.length - 1) - 0.04);
        const pop = { duration: 0.14, ease: "back.out(3.5)" };
        tl.from(row.querySelector(".service-icon"), { width: 0, scale: 0, autoAlpha: 0, ...pop }, at);
        tl.from(row.querySelector(".service-note"), { scale: 0, rotation: 5, autoAlpha: 0, ...pop }, at + 0.02);
      });
    },
    { scope: root },
  );

  return (
    <section ref={root} id="services" className="services">
      <SectionHeader label={site.services.label} title={site.services.title} />
      <div className="services-body">
        <Path />
        <Path compact />
        <Port />
        <Port end />
        <ul className="services-list">
          {site.services.items.map((item, i) => {
            const { x, y, mx, my } = STOPS[i];
            const spot = { "--x": `${x}%`, "--y": `${y}%`, "--mx": `${mx}%`, "--my": `${my}%` } as CSSProperties;
            return (
              <li key={item.icon} className="service" style={spot}>
                <span className="service-word">{item.before}</span>
                <span className="service-icon">
                  <ServiceIcon name={item.icon} />
                </span>
                <span className="service-after">
                  <span className="service-word">{item.after}</span>
                  <span className="service-note">{item.note}</span>
                </span>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
};
