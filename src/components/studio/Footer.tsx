import { useRef } from "react";
import { site } from "@/content/site";
import { useRise } from "@/hooks/use-rise";
import { FooterMark } from "./Logo";
import { PillButton, TextLink } from "./ui";

export const Footer = ({ onContact }: { onContact: () => void }) => {
  const root = useRef<HTMLElement>(null);
  useRise(root);

  const { footer } = site;
  return (
    <footer ref={root} className="site-footer">
      <div className="footer-top">
        <div className="footer-lead" data-rise>
          <h2>{footer.title}</h2>
          <PillButton onClick={onContact}>{site.cta}</PillButton>
        </div>
        <nav aria-label="Footer">
          {footer.links.map((link) => (
            <TextLink key={link.href} href={link.href}>
              {link.label}
            </TextLink>
          ))}
        </nav>
        <div className="footer-contact">
          <TextLink href={`mailto:${site.email}`}>{site.email}</TextLink>
          {footer.external.map((link) => (
            <TextLink key={link.href} href={link.href}>
              {link.label}
            </TextLink>
          ))}
        </div>
      </div>
      <div className="footer-mark">
        <FooterMark />
      </div>
      <div className="footer-legal">
        <p>
          © {new Date().getFullYear()} {site.name}
        </p>
        <p>{footer.signoff}</p>
      </div>
    </footer>
  );
};
