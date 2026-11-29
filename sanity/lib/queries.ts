import { defineQuery } from "next-sanity";

/** The one site settings document (fixed ID, see sanity/singletons.ts). */
export const siteSettingsQuery = defineQuery(`
  *[_id == "siteSettings"][0]{
    siteName,
    tagline,
    availabilityStatus,
    availableText,
    busyText,
    bookedText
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

/**
 * Everything the header and hero need, in one request. The header shows the first three social links;
 * the footer will read all of them with its own query. The image projection is repeated for each image
 * because Sanity's type generator needs every query written out as a plain string.
 */
export const headerHeroQuery = defineQuery(`
  {
    "settings": *[_id == "siteSettings"][0]{
      siteName,
      tagline,
      contactEmail,
      "logo": logo{
        alt,
        decorative,
        "image": image{
          asset->{ _id, metadata{ lqip, dimensions{ width, height } } },
          hotspot,
          crop
        }
      },
      "socialLinks": socialLinks[0...3]{ _key, platform, url },
      availabilityStatus,
      availableText,
      busyText,
      bookedText
    },
    "hero": *[_id == "hero"][0]{
      greeting,
      introRich,
      speakerName,
      statement,
      thirdLine,
      speakerAvatar{
        alt,
        decorative,
        "image": image{
          asset->{ _id, metadata{ lqip, dimensions{ width, height } } },
          hotspot,
          crop
        }
      },
      replyTime,
      turnaround,
      tools,
      "roleTags": roleTags[]{
        _key,
        label,
        "category": category->{ title, "slug": slug.current }
      },
      "tickets": tickets[]{
        _key,
        heading,
        body,
        "media": media{
          alt,
          decorative,
          "image": image{
            asset->{ _id, metadata{ lqip, dimensions{ width, height } } },
            hotspot,
            crop
          }
        }
      },
      heroMedia{
        alt,
        decorative,
        "image": image{
          asset->{ _id, metadata{ lqip, dimensions{ width, height } } },
          hotspot,
          crop
        }
      }
    }
  }
`);
