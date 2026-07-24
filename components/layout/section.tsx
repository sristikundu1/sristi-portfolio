import type { HTMLAttributes, ReactNode } from "react";
import { cn } from "@/utils/cn";
import { Container } from "./container";

type SectionProps = HTMLAttributes<HTMLElement> & {
  eyebrow?: string;
  title?: string;
  intro?: string;
  children: ReactNode;
};

export function Section({
  eyebrow,
  title,
  intro,
  children,
  className,
  ...props
}: SectionProps) {
  return (
    <section className={cn("section", className)} {...props}>
      <Container>
        {(eyebrow || title || intro) && (
          <header className="section-heading">
            {eyebrow && <p className="eyebrow">{eyebrow}</p>}
            {title && <h2>{title}</h2>}
            {intro && <p>{intro}</p>}
          </header>
        )}
        {children}
      </Container>
    </section>
  );
}
