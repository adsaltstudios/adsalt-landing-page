import { useEffect, useRef, useState } from "react";
import { site } from "@/content/site";
import { cn } from "@/lib/utils";
import { Wordmark } from "./Logo";
import { PillButton, ScribbleButton } from "./ui";

export const Header = ({ onContact }: { onContact: () => void }) => {
  const [menuOpen, setMenuOpen] = useState(false);
  const root = useRef<HTMLElement>(null);
  const close = () => setMenuOpen(false);

  // Keep the logo readable over the blue testimonial board, and out of the footer's way.
  useEffect(() => {
    const update = () => {
      const header = root.current;
      if (!header) return;
      const covers = (selector: string, line: number) => {
        const box = document.querySelector(selector)?.getBoundingClientRect();
        return Boolean(box && box.top <= line && box.bottom >= line);
      };
      const height = header.offsetHeight;
      header.classList.toggle("is-light", covers(".testimonial-board", height * 0.55));
      header.classList.toggle("is-away", covers(".site-footer", height));
    };
    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, []);

  return (
    <header ref={root} className="site-header">
      <nav className="header-links" aria-label="Main">
        {site.nav.map((item) => (
          <ScribbleButton key={item.href} href={item.href}>
            {item.label}
          </ScribbleButton>
        ))}
      </nav>

      <a href="#top" className="header-logo" aria-label={`${site.name}, back to top`} onClick={close}>
        <Wordmark />
      </a>

      <div className="header-side">
        <p className="header-note">{site.headerNote}</p>
        <PillButton onClick={onContact}>{site.cta}</PillButton>
        <button
          type="button"
          className="menu-toggle"
          aria-expanded={menuOpen}
          aria-controls="mobile-menu"
          aria-label={menuOpen ? "Close menu" : "Open menu"}
          onClick={() => setMenuOpen((open) => !open)}
        >
          <svg viewBox="0 0 36 36" fill="none" stroke="currentColor" strokeWidth="4" strokeLinecap="round" aria-hidden="true">
            {menuOpen ? <path d="M9 9l18 18M27 9 9 27" /> : <path d="M6 12h24M6 24h24" />}
          </svg>
        </button>
      </div>

      <nav id="mobile-menu" className={cn("mobile-menu", menuOpen && "is-open")} aria-label="Mobile">
        {site.nav.map((item) => (
          <ScribbleButton key={item.href} href={item.href} onClick={close}>
            {item.label}
          </ScribbleButton>
        ))}
        <PillButton
          onClick={() => {
            close();
            onContact();
          }}
        >
          {site.cta}
        </PillButton>
      </nav>
    </header>
  );
};
