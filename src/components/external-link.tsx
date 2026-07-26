import { ArrowUpRight } from "lucide-react";
import type { ComponentPropsWithoutRef, ReactNode } from "react";

type ExternalLinkProps = ComponentPropsWithoutRef<"a"> & {
  children: ReactNode;
  showIcon?: boolean;
};

export function ExternalLink({
  children,
  className,
  showIcon = true,
  ...props
}: ExternalLinkProps) {
  return (
    <a
      {...props}
      className={className}
      target="_blank"
      rel="noopener noreferrer"
    >
      {children}
      {showIcon ? <ArrowUpRight aria-hidden="true" size={17} /> : null}
    </a>
  );
}

