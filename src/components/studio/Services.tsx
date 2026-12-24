import { useRef } from "react";
import { site } from "@/content/site";
import { useRise } from "@/hooks/use-rise";
import { gsap, prefersReducedMotion, useGSAP } from "@/lib/motion";

/** Five services, set large. A thin line draws itself above each one. */
export const Services = () => {
  const root = useRef<HTMLElement>(null);
  useRise(root);

  useGSAP(
    () => {
      if (prefersReducedMotion()) return;
      gsap.utils.toArray<HTMLElement>(".service-line").forEach((line) =>
        gsap.from(line, { scaleX: 0, duration: 1.4, ease: "power3.inOut", scrollTrigger: { trigger: line, start: "top 90%", once: true } }),
      );
    },
    { scope: root },
  );

  return (
    <section ref={root} id="services" className="services section">
      <h2 className="section-title" data-rise>
        {site.services.title}
      </h2>
      <ul>
        {site.services.items.map((item) => (
          <li key={item.name} className="service">
            <span className="service-line" aria-hidden="true" />
            <h3 className="service-name" data-rise>
              {item.name}
            </h3>
            <p className="service-note" data-rise>
              {item.note}
            </p>
          </li>
        ))}
      </ul>
    </section>
  );
};
