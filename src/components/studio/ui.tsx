import type { ReactNode } from "react";
import { cn } from "@/lib/utils";
import { ArrowIcon } from "./icons";

const external = (href: string) => (/^https?:/.test(href) ? { target: "_blank", rel: "noreferrer" } : {});

interface ButtonProps {
  href?: string;
  onClick?: () => void;
  className?: string;
  children: ReactNode;
}

/** The main action. A link when it has an href, otherwise a real button. */
export const PillButton = ({ href, onClick, className, children }: ButtonProps) => {
  const inner = (
    <>
      <span>{children}</span>
      <ArrowIcon />
    </>
  );
  return href ? (
    <a href={href} onClick={onClick} className={cn("pill-button", className)} {...external(href)}>
      {inner}
    </a>
  ) : (
    <button type="button" onClick={onClick} className={cn("pill-button", className)}>
      {inner}
    </button>
  );
};

/** Plain text link with an underline that draws in on hover. */
export const TextLink = ({ href, onClick, className, children }: ButtonProps & { href: string }) => (
  <a href={href} onClick={onClick} className={cn("text-link", className)} {...external(href)}>
    {children}
  </a>
);
