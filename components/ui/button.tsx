import Link from "next/link";
import type { AnchorHTMLAttributes, ReactNode } from "react";
import { ArrowUpRight } from "lucide-react";
import { cn } from "@/utils/cn";

type ButtonLinkProps = AnchorHTMLAttributes<HTMLAnchorElement> & {
  href: string;
  children: ReactNode;
  variant?: "primary" | "secondary" | "quiet";
  external?: boolean;
  showArrow?: boolean;
};

export function ButtonLink({
  href,
  children,
  variant = "primary",
  external,
  showArrow = true,
  className,
  ...props
}: ButtonLinkProps) {
  const classes = cn("button", `button-${variant}`, className);
  const content = (
    <>
      <span>{children}</span>
      {showArrow && <ArrowUpRight aria-hidden="true" size={17} strokeWidth={1.8} />}
    </>
  );

  if (external) {
    return (
      <a className={classes} href={href} target="_blank" rel="noreferrer" {...props}>
        {content}
      </a>
    );
  }

  return (
    <Link className={classes} href={href} {...props}>
      {content}
    </Link>
  );
}
