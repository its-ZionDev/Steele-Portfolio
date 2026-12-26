import { tokens } from "@/styles/tokens";

const { roomy, tablet, desktop } = tokens.breakpoint;

/**
 * The `sizes` strings for next/image, built from the breakpoint tokens so they can never drift from the CSS.
 * Server components only: this file reads the tokens object. The pixel widths are the rendered widths.
 */
export const IMAGE_SIZES = {
  heroCard: `(min-width: ${tablet}) 300px, (min-width: ${roomy}) 262px, 100vw`,
  recentWorkSmall: `(min-width: ${desktop}) 160px, (min-width: ${tablet}) 25vw`,
  recentWorkFull: `(min-width: ${desktop}) 160px, (min-width: ${tablet}) 25vw, 50vw`,
  ticketMedia: `(min-width: ${desktop}) 56rem, (min-width: ${tablet}) 70vw, 100vw`,
  aboutPhoto: `(min-width: ${desktop}) 480px, (min-width: ${tablet}) 46vw, 280px`,
  aboutFrame: `(min-width: ${desktop}) 272px, (min-width: ${tablet}) 192px, 144px`,
  faqAvatar: "40px",
  workCover: `(min-width: ${tablet}) 320px, 100vw`,
} as const;
