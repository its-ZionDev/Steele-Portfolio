import { defineField, defineType } from "sanity";

export const link = defineType({
  name: "link",
  title: "Link",
  type: "object",
  fields: [
    defineField({
      name: "label",
      title: "Label",
      type: "string",
      description: "The button or link text. Max 50 characters.",
      validation: (rule) => rule.required().max(50),
    }),
    defineField({
      name: "url",
      title: "URL",
      type: "url",
      description: "A web address starting with https://, or an email link starting with mailto:",
      validation: (rule) => rule.required().uri({ scheme: ["https", "mailto"] }),
    }),
  ],
  preview: { select: { title: "label", subtitle: "url" } },
});
