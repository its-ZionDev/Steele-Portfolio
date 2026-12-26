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

/**
 * Everything the About section needs. The age is not here: it is worked out on the server by
 * lib/age.ts. The CV link comes from site settings and is empty when no file is uploaded.
 * The image projection is repeated for each image because typegen needs plain strings.
 */
export const aboutQuery = defineQuery(`
  {
    "about": *[_id == "about"][0]{
      headingRich,
      body,
      role,
      showAge,
      offHours,
      photo{
        alt,
        decorative,
        "image": image{
          asset->{ _id, metadata{ lqip, dimensions{ width, height } } },
          hotspot,
          crop
        }
      },
      "skillChips": skillChips[]{
        _key,
        label,
        description,
        "category": category->{ title, "slug": slug.current, icon },
        "image": image{
          alt,
          decorative,
          "image": image{
            asset->{ _id, metadata{ lqip, dimensions{ width, height } } },
            hotspot,
            crop
          }
        }
      }
    },
    "copy": *[_id == "sectionCopy"][0]{ aboutLabel, educationHeading, experienceHeading },
    "education": *[_type == "education"]
      | order(coalesce(endYear, 9999) desc, startYear desc){
        _id,
        title,
        subtitle,
        startYear,
        endYear,
        description
      },
    "experience": *[_type == "experience"]
      | order(coalesce(endYear, 9999) desc, startYear desc){
        _id,
        organization,
        role,
        startYear,
        endYear,
        description
      },
    "cvUrl": *[_id == "siteSettings"][0].cvFile.asset->url
  }
`);

/** Everything the FAQ section needs. The status line under the name reuses the availability texts from site settings. */
export const faqQuery = defineQuery(`
  {
    "faq": *[_id == "faq"][0]{
      "items": items[]{ _key, question, answer, "voiceUrl": voiceNote.asset->url },
      avatar{
        alt,
        decorative,
        "image": image{
          asset->{ _id, metadata{ lqip, dimensions{ width, height } } },
          hotspot,
          crop
        }
      }
    },
    "copy": *[_id == "sectionCopy"][0]{ faqLabel, faqHeading, faqHeadingAccent, faqListLabel, faqPrompt },
    "settings": *[_id == "siteSettings"][0]{
      siteName,
      availabilityStatus,
      availableText,
      busyText,
      bookedText
    }
  }
`);

/**
 * The Works section. Projects come in drag order, then by date. Lean on purpose: no body, credits or
 * tools, and no blur preview on covers, to keep the inline page data small. Only categories that have
 * a project get a filter chip.
 */
export const worksQuery = defineQuery(`
  {
    "copy": *[_id == "sectionCopy"][0]{ worksHeading, worksIntro, worksMadeWithLabel, worksReadMoreLabel, worksComingSoon },
    "categories": *[_type == "category" && count(*[_type == "project" && references(^._id)]) > 0]
      | order(orderRank asc){ _id, title, "slug": slug.current, color },
    "projects": *[_type == "project" && defined(slug.current)] | order(orderRank asc, date asc){
      _id,
      title,
      "slug": slug.current,
      date,
      summary,
      // Only what the card shows. The full lists belong to the project page.
      "credits": credits[0...3]{ _key, role, name },
      "tools": tools[0...4],
      status,
      "links": links[0...2]{ _key, label, url },
      "category": category->{ title, "slug": slug.current, color, icon },
      "cover": cover{
        alt,
        decorative,
        "image": image{ asset->{ _id, metadata{ dimensions{ width, height } } }, hotspot, crop }
      }
    }
  }
`);
