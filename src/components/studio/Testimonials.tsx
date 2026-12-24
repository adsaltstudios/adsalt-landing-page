import { useRef, useState } from "react";
import { site } from "@/content/site";
import { useRise } from "@/hooks/use-rise";
import { cn } from "@/lib/utils";
import { ArrowIcon } from "./icons";

/** One quote at a time, set large. Nothing moves until someone asks for the next one. */
export const Testimonials = () => {
  const root = useRef<HTMLElement>(null);
  const [current, setCurrent] = useState(0);
  useRise(root);

  const { title, items } = site.testimonials;
  const step = (by: number) => setCurrent((i) => (i + by + items.length) % items.length);

  return (
    <section ref={root} id="results" className="testimonials">
      <div className="section">
        <h2 className="section-title" data-rise>
          {title}
        </h2>
        <div className="quotes" aria-live="polite" data-rise>
          {items.map((item, i) => (
            <figure key={item.quote} className={cn("quote", i === current && "is-current")} aria-hidden={i !== current}>
              <blockquote>“{item.quote}”</blockquote>
              <figcaption>
                <strong>{item.name}</strong>
                <span>{item.role}</span>
              </figcaption>
            </figure>
          ))}
        </div>
        <div className="quote-controls">
          <button type="button" className="round-button is-back" onClick={() => step(-1)} aria-label="Previous quote">
            <ArrowIcon />
          </button>
          <button type="button" className="round-button" onClick={() => step(1)} aria-label="Next quote">
            <ArrowIcon />
          </button>
          <p>
            {current + 1} of {items.length}
          </p>
        </div>
      </div>
    </section>
  );
};
