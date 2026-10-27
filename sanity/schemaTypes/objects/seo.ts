import { defineField, defineType } from "sanity";
import { charCounter } from "../../components/CharCounter";
import { blockOver, IMAGE, warnOver } from "../../lib/uploadRules";

export const seo = defineType({
  name: "seo",
  title: "Search and sharing",
  type: "object",
  fields: [
    defineField({
      name: "seoTitle",
      title: "Search title",
      type: "string",
      description: "Overrides the page title in search results. Max 80 characters.",
      validation: (rule) => rule.max(80),
      components: { input: charCounter(80) },
    }),
    defineField({
      name: "seoDescription",
      title: "Search description",
      type: "text",
      rows: 3,
      description: "Overrides the summary in search results. Max 200 characters.",
      validation: (rule) => rule.max(200),
      components: { input: charCounter(200) },
    }),
    defineField({
      name: "shareImage",
      title: "Share image",
      type: "image",
      description: "The picture shown when the page is shared. Falls back to the cover image.",
      validation: (rule) => [
        rule.custom(blockOver(IMAGE.block, IMAGE.fix)).error(),
        rule.custom(warnOver(IMAGE.warn, IMAGE.fix)).warning(),
      ],
    }),
    defineField({
      name: "noIndex",
      title: "Hide from search engines",
      type: "boolean",
      description: "Tick this while a project is unfinished.",
      initialValue: false,
    }),
  ],
});
