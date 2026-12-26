import { defineField, defineType } from "sanity";
import { orderRankField } from "@sanity/orderable-document-list";
import { charCounter } from "../../components/CharCounter";
import { apiVersion } from "../../env";

const MAX_CATEGORIES = 8;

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
      components: { input: charCounter(20) },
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
      components: { input: charCounter(12) },
    }),
    defineField({
      name: "color",
      title: "Color",
      type: "string",
      description:
        "The dot beside this category in Works. It follows the site palette. Grey if empty.",
      options: {
        list: [
          { title: "Gold", value: "gold" },
          { title: "Teal", value: "teal" },
          { title: "Coral", value: "coral" },
          { title: "Grey", value: "grey" },
        ],
        layout: "radio",
        direction: "horizontal",
      },
    }),
    orderRankField({ type: "category" }),
  ],
  validation: (rule) =>
    rule.custom(async (doc, context) => {
      const id = (doc as { _id?: string } | undefined)?._id?.replace(/^drafts\./, "");
      if (!id) return true;
      const others = await context
        .getClient({ apiVersion })
        .fetch<number>(
          'count(*[_type == "category" && !(_id in path("drafts.**")) && _id != $id])',
          { id },
        );
      return others >= MAX_CATEGORIES
        ? `There can be at most ${MAX_CATEGORIES} categories. Delete one before publishing this one.`
        : true;
    }),
  preview: {
    select: { title: "title", subtitle: "icon" },
  },
});
