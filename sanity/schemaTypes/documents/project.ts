import { orderRankField } from "@sanity/orderable-document-list";
import { defineArrayMember, defineField, defineType } from "sanity";

import { charCounter } from "../../components/CharCounter";
import { SlugLockInput } from "../../components/SlugLockInput";

export const project = defineType({
  name: "project",
  title: "Project",
  type: "document",
  fields: [
    defineField({
      name: "title",
      title: "Title",
      type: "string",
      description: "Shown on the card and at the top of the project page. Max 35 characters.",
      validation: (rule) => rule.required().max(35),
      components: { input: charCounter(35) },
    }),
    defineField({
      name: "slug",
      title: "Page address",
      type: "slug",
      description:
        "Press Generate to make it from the title. It locks once the project is published, so shared links keep working.",
      options: { source: "title", maxLength: 60 },
      components: { input: SlugLockInput },
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "previousSlugs",
      title: "Old addresses",
      type: "array",
      of: [defineArrayMember({ type: "string" })],
      description:
        "Filled in automatically when a published address changes, so old links can be redirected.",
      readOnly: true,
      hidden: ({ value }) => !value?.length,
    }),
    defineField({
      name: "category",
      title: "Category",
      type: "reference",
      to: [{ type: "category" }],
      description: "Decides which Works filter shows this project, and the tag on its card.",
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "date",
      title: "Date",
      type: "date",
      description: "Shown on the card. Works is grouped by the year of this date.",
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "summary",
      title: "Summary",
      type: "text",
      rows: 3,
      description:
        "Shown on the opened card and under the title on the project page. Max 500 characters.",
      validation: (rule) => rule.required().max(500),
      components: { input: charCounter(500) },
    }),
    defineField({
      name: "cover",
      title: "Cover picture",
      type: "imageWithAlt",
      description:
        "Cropped to 16:10, so set the focal point. Without one, the card shows a drawing in the palette colors.",
    }),
    defineField({
      name: "credits",
      title: "Credits",
      type: "array",
      description: "Who did what, for the project page. Up to 8.",
      of: [
        defineArrayMember({
          type: "object",
          name: "credit",
          fields: [
            defineField({
              name: "role",
              title: "Role",
              type: "string",
              description: "For example: Mixing. Max 30 characters.",
              validation: (rule) => rule.required().max(30),
              components: { input: charCounter(30) },
            }),
            defineField({
              name: "name",
              title: "Name",
              type: "string",
              description: "Who did it. Max 40 characters.",
              validation: (rule) => rule.required().max(40),
              components: { input: charCounter(40) },
            }),
          ],
          preview: { select: { title: "name", subtitle: "role" } },
        }),
      ],
      validation: (rule) => rule.max(8),
    }),
    defineField({
      name: "tools",
      title: "Tools used",
      type: "array",
      description: "Up to 8, each max 24 characters.",
      of: [defineArrayMember({ type: "string", validation: (rule) => rule.max(24) })],
      validation: (rule) => rule.max(8),
    }),
    defineField({
      name: "status",
      title: "Status",
      type: "string",
      description: "Optional. Mostly useful for novels.",
      options: {
        list: [
          { title: "Ongoing", value: "ongoing" },
          { title: "Complete", value: "complete" },
        ],
      },
    }),
    defineField({
      name: "links",
      title: "Links",
      type: "array",
      description: "Buttons on the project page, such as Listen or Buy. Up to 5.",
      of: [defineArrayMember({ type: "link" })],
      validation: (rule) => rule.max(5),
    }),
    defineField({
      name: "featured",
      title: "Featured",
      type: "boolean",
      description: "Not shown yet. Later the hero timeline can link to featured projects.",
      initialValue: false,
    }),
    defineField({ name: "seo", title: "Search and sharing", type: "seo" }),
    orderRankField({ type: "project" }),
  ],
  preview: {
    select: { title: "title", category: "category.title", date: "date", media: "cover.image" },
    prepare: ({ title, category, date, media }) => ({
      title: title || "Project",
      subtitle: [category, date].filter(Boolean).join(" · "),
      media,
    }),
  },
});
