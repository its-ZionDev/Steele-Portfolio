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
      description:
        "Which icon to show next to the link in the header and footer. Pick Other link for a website or anything not listed.",
      options: {
        list: [
          { title: "YouTube", value: "youtube" },
          { title: "Instagram", value: "instagram" },
          { title: "X", value: "x" },
          { title: "TikTok", value: "tiktok" },
          { title: "Discord", value: "discord" },
          { title: "Other link", value: "link" },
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
