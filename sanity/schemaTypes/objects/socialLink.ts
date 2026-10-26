import { defineField, defineType } from "sanity";

export const socialLink = defineType({
  name: "socialLink",
  title: "Social link",
  type: "object",
  fields: [
    defineField({
      name: "platform",
      title: "Icon",
      type: "string",
      description: "Which icon to show in the footer.",
      options: {
        list: [
          { title: "Video (play button)", value: "video" },
          { title: "Music (note)", value: "music" },
          { title: "Writing (pen)", value: "writing" },
          { title: "Generic link", value: "link" },
        ],
        layout: "radio",
      },
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "url",
      title: "URL",
      type: "url",
      description: "A web address starting with https://",
      validation: (rule) => rule.required().uri({ scheme: ["https"] }),
    }),
  ],
  preview: { select: { title: "platform", subtitle: "url" } },
});
