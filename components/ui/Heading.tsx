import type { ReactNode } from "react";

import { cn } from "@/lib/cn";

// Visual size is separate from the heading level, so the page outline stays correct
// whatever a heading looks like. Sizes are PROVISIONAL until read from the design.
const SIZE = {
  lg: "text-lg",
  xl: "text-xl",
  "2xl": "text-2xl",
} as const;

type HeadingProps = {
  /** The semantic level (h1 to h6), which decides the page outline. */
  level: 1 | 2 | 3 | 4 | 5 | 6;
  /** How big it looks. */
  size?: keyof typeof SIZE;
  id?: string;
  className?: string;
  children: ReactNode;
};

export function Heading({ level, size = "xl", id, className, children }: HeadingProps) {
  const Tag = `h${level}` as const;
  return (
    <Tag
      id={id}
      className={cn(SIZE[size], "min-w-0 font-bold wrap-break-word text-balance", className)}
    >
      {children}
    </Tag>
  );
}
