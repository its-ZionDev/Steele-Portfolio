import type { ReactNode } from "react";

import { cn } from "@/lib/cn";

const TONE = {
  neutral: "bg-surface text-text",
  "accent-1": "bg-accent-1 text-on-accent-1",
  "accent-2": "bg-accent-2 text-on-accent-2",
  "accent-3": "bg-accent-3 text-on-accent-3",
} as const;

const SELECTED = "bg-ink text-paper";

const BASE = [
  "inline-flex items-center gap-2 rounded-full text-xs",
  "border-(length:--border-width-base) border-ink px-3 py-1",
].join(" ");

const INTERACTIVE = [
  "min-h-(--layout-tap-target) px-4",
  "transition-all duration-(--duration-fast) ease-standard hover:shadow-hard-sm",
  "focus-visible:outline-(length:--border-width-thick) focus-visible:outline-offset-(--spacing-1) focus-visible:outline-text",
].join(" ");

type ChipProps = {
  tone?: keyof typeof TONE;
  /** Filter chips: pass true or false to make the chip a toggle button. */
  selected?: boolean;
  /** Makes the chip a link, for example a role tag that jumps to Works. */
  href?: string;
  className?: string;
  children: ReactNode;
};

/** A small label. A plain tag by default, a link with `href`, a toggle button with `selected`. */
export function Chip({ tone = "neutral", selected, href, className, children }: ChipProps) {
  const color = selected ? SELECTED : TONE[tone];

  if (href !== undefined) {
    return (
      <a href={href} className={cn(BASE, INTERACTIVE, color, className)}>
        {children}
      </a>
    );
  }

  if (selected !== undefined) {
    return (
      <button
        type="button"
        aria-pressed={selected}
        className={cn(BASE, INTERACTIVE, color, className)}
      >
        {children}
      </button>
    );
  }

  return <span className={cn(BASE, color, className)}>{children}</span>;
}
