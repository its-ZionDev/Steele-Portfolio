export const FONT_VARIABLE = "--font-exo";

export const tokens = {
  // Only this group is overridden at runtime by the Sanity theme document.
  color: {
    bg: "#e8e3d6",
    surface: "#e8e3d6",
    "surface-alt": "#e8e3d6",
    text: "#1a1a1a",
    "text-muted": "#8f8576",
    "accent-1": "#c7a35a",
    "accent-2": "#2c5f5d",
    "accent-3": "#c96b4b",
    border: "#8f8576",
  },

  status: {
    available: "#6ed484",
  },

  // Derived tones: how the site builds extra colors from the palette, so they follow every palette change.
  // These are mix percentages, tuned by eye against the design.
  derive: {
    inkSoft: 10, // % paper mixed into ink: the FAQ panel
    inkLine: 16, // % paper mixed into ink: the FAQ border
    accentTint: 28, // % accent mixed into the page background: light tints such as the light teal
    accentHover: 14, // % ink mixed into an accent: hover state
  },

  font: {
    family: `var(${FONT_VARIABLE}), ui-sans-serif, system-ui, sans-serif`,
    weight: { regular: "400", medium: "500", semibold: "600", bold: "700", extrabold: "800" },
  },

  // Each entry is a complete text style: size, line height, and optionally weight and tracking.
  // xs, sm, base and the two hero styles come from the tablet design.
  // lg, xl and 2xl are PROVISIONAL until the section heading sizes are read from the design.
  text: {
    xs: { size: "0.75rem", lineHeight: "1.45", weight: "bold", tracking: "0.05em" },
    sm: { size: "0.875rem", lineHeight: "1.45", weight: "medium" },
    base: { size: "1rem", lineHeight: "1.45", weight: "medium" },
    lg: { size: "clamp(1.25rem, 1.1rem + 0.6vw, 1.5rem)", lineHeight: "1.4" },
    xl: { size: "clamp(1.75rem, 1.4rem + 1.4vw, 2.5rem)", lineHeight: "1.2" },
    "2xl": { size: "clamp(2.5rem, 1.8rem + 3vw, 4.5rem)", lineHeight: "1.05" },
    // Hero sizes: the max is the tablet size, the min and the vw are PROVISIONAL for mobile.
    "hero-greeting": {
      size: "clamp(3rem, 11.2vw, 5.375rem)",
      lineHeight: "1",
      weight: "extrabold",
      tracking: "-0.03em",
    },
    "hero-name": {
      size: "clamp(4.5rem, 18vw, 8.625rem)",
      lineHeight: "1",
      weight: "extrabold",
      tracking: "-0.03em",
    },
  },

  spacing: {
    0: "0",
    1: "0.25rem",
    2: "0.5rem",
    3: "0.75rem",
    4: "1rem",
    5: "1.25rem",
    6: "1.5rem",
    8: "2rem",
    10: "2.5rem",
    12: "3rem",
    16: "4rem",
    20: "5rem",
    24: "6rem",
    32: "8rem",
  },

  radius: {
    sm: "0.5rem",
    md: "1rem",
    lg: "1.5rem",
    xl: "2.5rem",
    full: "9999px",
  },

  borderWidth: { thin: "1px", base: "2px", thick: "3px" },

  // Hard (no blur) shadows. PROVISIONAL colors; the derived ink tone arrives in unit 0.11.
  shadow: {
    "hard-sm": "0.25rem 0.25rem 0 0 var(--color-ink)",
    "hard-md": "0.5rem 0.5rem 0 0 var(--color-ink)",
  },

  // mobile is below tablet. tablet = 768px, desktop = 1280px.
  breakpoint: { tablet: "48rem", desktop: "80rem" },

  layout: {
    containerMax: "75rem",
    sectionPaddingY: "clamp(4rem, 3rem + 5vw, 8rem)",
    gutter: "clamp(1rem, 0.5rem + 2.5vw, 2.5rem)",
    coverRatio: "4 / 3",
    tapTarget: "2.75rem",
    iconSm: "1rem",
    iconMd: "1.5rem",
    iconLg: "2.5rem",
    lineClampCardTitle: "2",
    lineClampCardDescription: "3",
  },

  zIndex: { base: "0", raised: "10", header: "20", overlay: "40", modal: "50" },

  motion: {
    duration: { fast: "150ms", base: "300ms", slow: "600ms" },
    ease: {
      standard: "cubic-bezier(0.2, 0, 0, 1)",
      out: "cubic-bezier(0, 0, 0.2, 1)",
    },
  },
} as const;
