import Link from "next/link";
import type { ComponentPropsWithoutRef, ReactNode } from "react";

import { cn } from "@/lib/cn";

const VARIANT = {
  primary: "bg-accent-1 text-on-accent-1 hover:bg-accent-1-hover",
  secondary: "bg-ink text-paper hover:bg-ink-soft",
  outline: "bg-transparent text-text hover:bg-ink hover:text-paper",
} as const;

const SIZE = {
  md: "min-h-(--layout-tap-target) px-6 py-2",
  lg: "min-h-(--layout-tap-target) px-8 py-3",
} as const;

const BASE = [
  "inline-flex items-center justify-center gap-2 rounded-full text-center text-xs uppercase",
  "border-(length:--border-width-base) border-ink",
  "transition-all duration-(--duration-fast) ease-standard hover:shadow-hard-sm",
  "focus-visible:outline-(length:--border-width-thick) focus-visible:outline-offset-(--spacing-1) focus-visible:outline-text",
  "disabled:cursor-not-allowed disabled:border-border disabled:bg-surface-alt disabled:text-text-muted disabled:shadow-none",
].join(" ");

type Common = {
  variant?: keyof typeof VARIANT;
  size?: keyof typeof SIZE;
  className?: string;
  children: ReactNode;
};

type ButtonAsLink = Common & { href: string } & Omit<
    ComponentPropsWithoutRef<"a">,
    "href" | "className" | "children"
  >;

type ButtonAsButton = Common & { href?: undefined } & Omit<
    ComponentPropsWithoutRef<"button">,
    "className" | "children"
  >;

export type ButtonProps = ButtonAsLink | ButtonAsButton;

/** A button, or a link that looks like one when `href` is given. */
export function Button(props: ButtonProps) {
  const { variant = "primary", size = "md", className, children } = props;
  const classes = cn(BASE, VARIANT[variant], SIZE[size], className);

  if (props.href !== undefined) {
    const { href, variant: _v, size: _s, className: _c, children: _ch, ...rest } = props;
    // Internal pages use Next's Link. Anchors, mailto and external addresses use a plain link.
    if (href.startsWith("/") && !href.startsWith("//")) {
      return (
        <Link href={href} className={classes} {...rest}>
          {children}
        </Link>
      );
    }
    const external = href.startsWith("http");
    return (
      <a
        href={href}
        className={classes}
        {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
        {...rest}
      >
        {children}
      </a>
    );
  }

  const { href: _h, variant: _v, size: _s, className: _c, children: _ch, ...rest } = props;
  return (
    <button type="button" className={classes} {...rest}>
      {children}
    </button>
  );
}
