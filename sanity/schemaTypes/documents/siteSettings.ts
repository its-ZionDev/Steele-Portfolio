import { defineField, defineType } from "sanity";
import { charCounter } from "../../components/CharCounter";
import { CV, onlyPdf, warnOver } from "../../lib/uploadRules";

export const siteSettings = defineType({
  name: "siteSettings",
  title: "Site settings",
  type: "document",
  fields: [
    defineField({
      name: "siteName",
      title: "Site name",
      type: "string",
      description:
        "Shown in the header and footer, and as the name after the hero greeting. Max 40 characters.",
      validation: (rule) => rule.required().max(40),
      components: { input: charCounter(40) },
    }),
    defineField({
      name: "tagline",
      title: "Tagline",
      type: "string",
      description: "Optional short line under the name in the header. Max 60 characters.",
      validation: (rule) => rule.max(60),
      components: { input: charCounter(60) },
    }),
    defineField({
      name: "logo",
      title: "Logo",
      type: "imageWithAlt",
      description:
        "The round logo in the header. A square image works best, because it is cropped to a circle. Leave empty to show a plain colored circle.",
    }),
    defineField({
      name: "availabilityStatus",
      title: "Availability status",
      type: "string",
      description:
        "Sets the badge in the header and footer: green for available, yellow for working on something, red for fully booked.",
      options: {
        list: [
          { title: "Available for work", value: "available" },
          { title: "Working on something", value: "busy" },
          { title: "Fully booked", value: "booked" },
        ],
        layout: "radio",
      },
      initialValue: "available",
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "availableText",
      title: "Badge text when available",
      type: "string",
      description:
        "Shown with the green dot, for example: Open for new projects. Max 40 characters.",
      validation: (rule) => rule.required().max(40),
      components: { input: charCounter(40) },
    }),
    defineField({
      name: "busyText",
      title: "Badge text when working on something",
      type: "string",
      description:
        "Shown with the yellow dot, for example: Working on a project. Max 40 characters.",
      validation: (rule) => rule.required().max(40),
      components: { input: charCounter(40) },
    }),
    defineField({
      name: "bookedText",
      title: "Badge text when fully booked",
      type: "string",
      description: "Shown with the red dot, for example: Fully booked. Max 40 characters.",
      validation: (rule) => rule.required().max(40),
      components: { input: charCounter(40) },
    }),
    defineField({
      name: "contactEmail",
      title: "Contact email",
      type: "string",
      description:
        "Shown in the footer, used as the fallback email link, and receives contact form messages.",
      validation: (rule) =>
        rule
          .required()
          .max(254)
          .regex(/^[^\s@]+@[^\s@]+\.[^\s@]+$/, {
            name: "email",
            invert: false,
          }),
    }),
    defineField({
      name: "socialLinks",
      title: "Footer icon links",
      type: "array",
      of: [{ type: "socialLink" }],
      description: "Up to 6 icon links, shown in the footer.",
      validation: (rule) => rule.max(6),
    }),
    defineField({
      name: "cvFile",
      title: "CV file",
      type: "file",
      options: { accept: "application/pdf" },
      description: "PDF only. The Download CV button is hidden when this is empty.",
      validation: (rule) => [
        rule.custom(onlyPdf()).error(),
        rule.custom(warnOver(CV.warn, CV.fix)).warning(),
      ],
    }),
    defineField({
      name: "copyrightLine",
      title: "Copyright line",
      type: "string",
      description: "The site adds the © sign and the current year in front. Max 80 characters.",
      initialValue: "Steele · All rights reserved.",
      validation: (rule) => rule.required().max(80),
      components: { input: charCounter(80) },
    }),
    defineField({
      name: "seo",
      title: "Site-wide search and sharing defaults",
      type: "seo",
    }),
  ],
  preview: {
    select: { title: "siteName", subtitle: "tagline" },
    prepare: ({ title, subtitle }) => ({ title: title || "Site settings", subtitle }),
  },
});
