import { defineQuery } from "next-sanity";

/** The one site settings document (fixed ID, see sanity/singletons.ts). */
export const siteSettingsQuery = defineQuery(`
  *[_id == "siteSettings"][0]{
    siteName,
    tagline,
    isAvailable,
    availableText,
    unavailableText
  }
`);

/** The nine palette colors, from the theme document (fixed ID "theme"). */
export const themeQuery = defineQuery(`
  *[_id == "theme"][0]{
    bg,
    surface,
    surfaceAlt,
    text,
    textMuted,
    accent1,
    accent2,
    accent3,
    border
  }
`);
