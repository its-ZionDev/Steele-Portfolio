export const FONT_VARIABLE = "--font-exo";

export const tokens = {
  // Only this group is overridden at runtime by the Sanity theme document.
  color: {
    bg: "#f6f1e7", // PROVISIONAL
    surface: "#fffaf0", // PROVISIONAL
    "surface-alt": "#ece4d3", // PROVISIONAL
    text: "#1f1b16", // PROVISIONAL
    "text-muted": "#6b6358", // PROVISIONAL
    "accent-1": "#e0a526", // gold, PROVISIONAL
    "accent-2": "#2a9d8f", // teal, PROVISIONAL
    "accent-3": "#e76f51", // coral, PROVISIONAL
    border: "#d9cfba", // PROVISIONAL
  },

  font: {
    family: `var(${FONT_VARIABLE}), ui-sans-serif, system-ui, sans-serif`,
    weight: { regular: "400", medium: "500", semibold: "600", bold: "700" },
  },

  // PROVISIONAL fluid scale. Replace with the sizes from the tablet design.
  text: {
    xs: { size: "clamp(0.75rem, 0.72rem + 0.15vw, 0.8125rem)", lineHeight: "1.4" },
    sm: { size: "clamp(0.875rem, 0.85rem + 0.15vw, 0.9375rem)", lineHeight: "1.5" },
    base: { size: "clamp(1rem, 0.95rem + 0.25vw, 1.125rem)", lineHeight: "1.6" },
    lg: { size: "clamp(1.25rem, 1.1rem + 0.6vw, 1.5rem)", lineHeight: "1.4" },
    xl: { size: "clamp(1.75rem, 1.4rem + 1.4vw, 2.5rem)", lineHeight: "1.2" },
    "2xl": { size: "clamp(2.5rem, 1.8rem + 3vw, 4.5rem)", lineHeight: "1.05" },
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
    "hard-sm": "0.25rem 0.25rem 0 0 var(--color-text)",
    "hard-md": "0.5rem 0.5rem 0 0 var(--color-text)",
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
