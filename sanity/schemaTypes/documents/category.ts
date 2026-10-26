import { defineField, defineType } from "sanity";
import { orderRankField } from "@sanity/orderable-document-list";

export const category = defineType({
  name: "category",
  title: "Category",
  type: "document",
  fields: [
    defineField({
      name: "title",
      title: "Title",
      type: "string",
      description: "The filter label and the tag on project cards. Max 20 characters.",
      validation: (rule) => rule.required().max(20),
    }),
    defineField({
      name: "slug",
      title: "Slug",
      type: "slug",
      description: "Generated from the title. Used in links.",
      options: { source: "title", maxLength: 40 },
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "icon",
      title: "Icon",
      type: "string",
      description: "Shown on the contact form stamp and wherever the category appears.",
      options: {
        list: [
          { title: "Music note", value: "music" },
          { title: "Microphone", value: "microphone" },
          { title: "Headphones", value: "headphones" },
          { title: "Book", value: "book" },
          { title: "Pen", value: "pen" },
          { title: "Cube", value: "cube" },
          { title: "Image", value: "image" },
          { title: "Video camera", value: "video" },
          { title: "Film clapper", value: "clapper" },
          { title: "Star (fallback)", value: "star" },
        ],
      },
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "stampLabel",
      title: "Stamp label",
      type: "string",
      description:
        "Short text on the contact form stamp. Falls back to the title. Max 12 characters.",
      validation: (rule) => rule.max(12),
    }),
    orderRankField({ type: "category" }),
  ],
  preview: {
    select: { title: "title", subtitle: "icon" },
  },
});
