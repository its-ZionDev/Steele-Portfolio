import type { ReactNode } from "react";

import { cn } from "@/lib/cn";

const TONE = {
  surface: "bg-surface text-text",
  alt: "bg-surface-alt text-text",
  ink: "bg-ink text-paper",
} as const;

type CardProps = {
  as?: "div" | "article" | "li";
  tone?: keyof typeof TONE;
  /** The hard offset shadow from the design. */
  shadow?: boolean;
  className?: string;
  children: ReactNode;
};

export function Card({
  as: Tag = "div",
  tone = "surface",
  shadow = true,
  className,
  children,
}: CardProps) {
  return (
    <Tag
      className={cn(
        "min-w-0 overflow-hidden rounded-lg border-(length:--border-width-base) border-ink",
        TONE[tone],
        shadow && "shadow-hard-md",
        className,
      )}
    >
      {children}
    </Tag>
  );
}

type CardTitleProps = {
  /** The semantic heading level. It decides the page outline, not the look. */
  level?: 2 | 3 | 4 | 5 | 6;
  className?: string;
  children: ReactNode;
};

/** Card title */
export function CardTitle({ level = 3, className, children }: CardTitleProps) {
  const Tag = `h${level}` as const;
  return (
    <Tag
      className={cn(
        "line-clamp-(--layout-line-clamp-card-title) text-lg font-bold wrap-anywhere",
        className,
      )}
    >
      {children}
    </Tag>
  );
}

type CardDescriptionProps = {
  className?: string;
  children: ReactNode;
};

/** Card description */
export function CardDescription({ className, children }: CardDescriptionProps) {
  return (
    <p
      className={cn(
        "line-clamp-(--layout-line-clamp-card-description) text-base wrap-anywhere",
        className,
      )}
    >
      {children}
    </p>
  );
}
