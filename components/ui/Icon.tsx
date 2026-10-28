import type { ReactNode } from "react";

import { cn } from "@/lib/cn";

/** Stroke width in viewBox units (the grid is 24), so lines scale with the icon. */
const STROKE = 1.75;

const SHAPES = {
  // Category icons (the ten the schema offers)
  music: (
    <>
      <path d="M9 18V5l11-2v13" />
      <circle cx="6" cy="18" r="3" />
      <circle cx="17" cy="16" r="3" />
    </>
  ),
  microphone: (
    <>
      <rect x="9" y="3" width="6" height="11" rx="3" />
      <path d="M5 11a7 7 0 0 0 14 0" />
      <path d="M12 18v3" />
      <path d="M9 21h6" />
    </>
  ),
  headphones: (
    <>
      <path d="M4 15v-3a8 8 0 0 1 16 0v3" />
      <rect x="3" y="14" width="4" height="7" rx="1.5" />
      <rect x="17" y="14" width="4" height="7" rx="1.5" />
    </>
  ),
  book: (
    <>
      <path d="M4 16.5V4a2 2 0 0 1 2-2h13a1 1 0 0 1 1 1v14.5a1 1 0 0 1-1 1H5.75a1.75 1.75 0 0 0 0 3.5H20" />
      <path d="M8.5 6.5H16" />
      <path d="M8.5 9H13" />
    </>
  ),
  pen: (
    <>
      <path d="M17 3.5L19.5 6l-8 8c-2 2-4.2 3.7-6.5 4v-1.5c1-2 3.5-4.8 6-7.3z" />
      <path d="M8.8 11.2l2.7 2.7" />
      <path d="M19 6.2v3.5l-4.5 4.5" />
      <path d="M17.6 2.9l2.2 2.2" />
      <path d="M3.5 18.8C2.5 19.5 2.3 20.8 3.3 21.3c1.6.7 3.4-.3 4.8-1.6 1.4-1.3 2.8-2 4.2-1.6 1.2.4 1.1 1.7-.2 2-.8.2-1.3.4-1 .8.4.5 2.6.6 6.4-.7" />
    </>
  ),
  cube: (
    <>
      <path d="M12 3l8 4.5v9L12 21l-8-4.5v-9z" />
      <path d="M4 7.5l8 4.5 8-4.5M12 12v9" />
      <g fill="currentColor" stroke="none">
        <circle cx="12" cy="3" r="2" />
        <circle cx="20" cy="7.5" r="2" />
        <circle cx="20" cy="16.5" r="2" />
        <circle cx="12" cy="21" r="2" />
        <circle cx="4" cy="16.5" r="2" />
        <circle cx="4" cy="7.5" r="2" />
        <circle cx="12" cy="12" r="2" />
      </g>
    </>
  ),
  image: (
    <>
      <rect x="3.5" y="3.5" width="17" height="17" rx="3.5" />
      <circle cx="9" cy="9" r="2.25" />
      <path d="M3.9 17.7l4-4a2 2 0 0 1 2.6-.2l.6.4a2.6 2.6 0 0 0 3.1-.2l2.3-1.9a2 2 0 0 1 2.7.1l1.5 1.5" />
    </>
  ),
  video: (
    <>
      <rect x="3" y="6" width="13" height="12" rx="2" />
      <path d="M16 10.5l5-3v9l-5-3z" />
    </>
  ),
  clapper: (
    <>
      <rect x="3" y="10" width="18" height="11" rx="2" />
      <path d="M3 10V6.5a1 1 0 0 1 1-1h16a1 1 0 0 1 1 1V10" />
      <path d="M7 10l3-4.5M12.5 10l3-4.5M18 10l2.5-4" />
    </>
  ),
  star: (
    <path d="M11.31 4.43Q12 3 12.69 4.43L14.21 7.56Q14.76 8.7 16.02 8.87L19.47 9.35Q21.04 9.56 19.9 10.66L17.38 13.07Q16.47 13.95 16.69 15.2L17.31 18.63Q17.59 20.19 16.19 19.44L13.12 17.8Q12 17.2 10.88 17.8L7.81 19.44Q6.41 20.19 6.69 18.63L7.31 15.2Q7.53 13.95 6.62 13.07L4.1 10.66Q2.96 9.56 4.53 9.35L7.98 8.87Q9.24 8.7 9.79 7.56Z" />
  ),

  // Footer and interface icons
  play: <path d="M7 6.4Q7 4 8.95 5.2L18.05 10.8Q20 12 18.05 13.2L8.95 18.8Q7 20 7 17.6Z" />,
  link: (
    <>
      <path d="M10 14a4 4 0 0 0 5.7 0l3-3a4 4 0 0 0-5.7-5.7l-1 1" />
      <path d="M14 10a4 4 0 0 0-5.7 0l-3 3a4 4 0 0 0 5.7 5.7l1-1" />
    </>
  ),
  mail: (
    <>
      <rect x="3" y="5" width="18" height="14" rx="4.5" />
      <path d="M8 10.25l3.3 2.1a1.4 1.4 0 0 0 1.4 0L16 10.25" />
    </>
  ),
  copy: (
    <>
      <path d="M14 3H11a3 3 0 0 0-3 3v8a3 3 0 0 0 3 3h6a3 3 0 0 0 3-3V9z" />
      <path d="M14 3v3a3 3 0 0 0 3 3h3" />
      <path d="M8 7H7a3 3 0 0 0-3 3v8a3 3 0 0 0 3 3h6a3 3 0 0 0 3-3v-1" />
    </>
  ),
  "arrow-up": (
    <>
      <circle cx="12" cy="12" r="9" />
      <path d="M12 16.5V8" />
      <path d="M8.25 11.75L12 8l3.75 3.75" />
    </>
  ),
  "chevron-down": <path d="M6 9l6 6 6-6" />,
  check: <path d="M5 13l4.5 4.5C11.5 12.5 14.5 9 19 7" />,
} satisfies Record<string, ReactNode>;

export type IconName = keyof typeof SHAPES;

/** The icon values a category can have, exactly as the Studio schema stores them. */
const CATEGORY_ICONS = [
  "music",
  "microphone",
  "headphones",
  "book",
  "pen",
  "cube",
  "image",
  "video",
  "clapper",
  "star",
] as const;

/** Icon for a category's stored value. Anything unknown falls back to the star. */
export function categoryIconName(value: string | null | undefined): IconName {
  return (CATEGORY_ICONS as readonly string[]).includes(value ?? "") ? (value as IconName) : "star";
}

/** Footer icon for a social link's platform value. */
export function platformIconName(value: string | null | undefined): IconName {
  switch (value) {
    case "video":
      return "play";
    case "music":
      return "music";
    case "writing":
      return "pen";
    default:
      return "link";
  }
}

const SIZE = {
  sm: "size-(--layout-icon-sm)",
  md: "size-(--layout-icon-md)",
  lg: "size-(--layout-icon-lg)",
} as const;

type IconProps = {
  name: IconName;
  size?: keyof typeof SIZE;
  /** Gives the icon a spoken name. Leave out when it sits next to text that already says it. */
  label?: string;
  className?: string;
};

/** Inline SVG icon. It takes the current text color, so the palette recolors it. */
export function Icon({ name, size = "md", label, className }: IconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={STROKE}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={cn("shrink-0", SIZE[size], className)}
      {...(label ? { role: "img", "aria-label": label } : { "aria-hidden": true })}
      focusable="false"
    >
      {SHAPES[name]}
    </svg>
  );
}
