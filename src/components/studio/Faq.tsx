import { useRef, useState } from "react";
import { site } from "@/content/site";
import { useRise } from "@/hooks/use-rise";
import { ScrollTrigger } from "@/lib/motion";
import { cn } from "@/lib/utils";
import { PlusIcon } from "./icons";

export const Faq = () => {
  const root = useRef<HTMLElement>(null);
  const [open, setOpen] = useState<number | null>(0);
  useRise(root);

  return (
    <section ref={root} id="faq" className="faq section">
      <h2 className="section-title" data-rise>
        {site.faq.title}
      </h2>
      <ul>
        {site.faq.items.map((item, i) => (
          <li key={item.question} className={cn("faq-item", open === i && "is-open")} data-rise>
            <h3>
              <button type="button" aria-expanded={open === i} aria-controls={`faq-${i}`} onClick={() => setOpen(open === i ? null : i)}>
                <span>{item.question}</span>
                <PlusIcon />
              </button>
            </h3>
            {/* Page height changes, so scroll-based effects below need new positions. */}
            <div id={`faq-${i}`} className="faq-answer" onTransitionEnd={(e) => e.propertyName === "grid-template-rows" && ScrollTrigger.refresh()}>
              <p>{item.answer}</p>
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
};
