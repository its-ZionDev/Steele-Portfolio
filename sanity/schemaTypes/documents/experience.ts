import { defineField, defineType } from "sanity";
import { charCounter } from "../../components/CharCounter";
import { historyFields } from "../../lib/historyFields";

export const experience = defineType({
  name: "experience",
  title: "Experience",
  type: "document",
  fields: [
    defineField({
      name: "organization",
      title: "Organization",
      type: "string",
      description: "Where you worked, or the project. Shown on the colored tab. Max 50 characters.",
      validation: (rule) => rule.required().max(50),
      components: { input: charCounter(50) },
    }),
    defineField({
      name: "role",
      title: "Role",
      type: "string",
      description:
        "Your position, for example: Camera Operator. Shown on the dark strip under the title. Max 50 characters.",
      validation: (rule) => rule.required().max(50),
      components: { input: charCounter(50) },
    }),
    ...historyFields(2024),
  ],
  preview: {
    select: { title: "organization", subtitle: "role", start: "startYear", end: "endYear" },
    prepare: ({ title, subtitle, start, end }) => ({
      title: title || "Experience",
      subtitle: [subtitle, `${start ?? "?"} to ${end ?? "now"}`].filter(Boolean).join(" · "),
    }),
  },
});
