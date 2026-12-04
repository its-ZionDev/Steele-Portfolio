import { defineField, defineType } from "sanity";
import { charCounter } from "../../components/CharCounter";
import { historyFields } from "../../lib/historyFields";

export const education = defineType({
  name: "education",
  title: "Education",
  type: "document",
  fields: [
    defineField({
      name: "title",
      title: "Title",
      type: "string",
      description: "For example the degree. Shown on the colored tab. Max 50 characters.",
      validation: (rule) => rule.required().max(50),
      components: { input: charCounter(50) },
    }),
    defineField({
      name: "subtitle",
      title: "Subtitle",
      type: "string",
      description:
        "For example a minor. Shown on the dark strip under the title. Max 50 characters. Hidden when empty.",
      validation: (rule) => rule.max(50),
      components: { input: charCounter(50) },
    }),
    ...historyFields(2022),
  ],
  preview: {
    select: { title: "title", subtitle: "subtitle", start: "startYear", end: "endYear" },
    prepare: ({ title, subtitle, start, end }) => ({
      title: title || "Education",
      subtitle: [subtitle, `${start ?? "?"} to ${end ?? "now"}`].filter(Boolean).join(" · "),
    }),
  },
});
