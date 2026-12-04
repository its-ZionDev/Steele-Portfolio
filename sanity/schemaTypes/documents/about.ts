import { defineArrayMember, defineField, defineType } from "sanity";
import { charCounter } from "../../components/CharCounter";
import { blockCharCounter, paragraphCharCounter } from "../../components/BlockCharCounter";
import { highlightBlock, highlightLineRules } from "../../lib/highlightField";
import { paragraphLengths, plainText } from "../../lib/portableText";

const PARAGRAPH_MAX = 400;

export const about = defineType({
  name: "about",
  title: "About",
  type: "document",
  fields: [
    defineField({
      name: "headingRich",
      title: "Heading",
      type: "array",
      description:
        "The section heading, for example: More About Me... To color words, select them and press Gold, Teal or Coral in the toolbar. Press the same button again to remove the color. One line, max 40 characters.",
      of: [highlightBlock()],
      validation: highlightLineRules(40, "Write the heading."),
      components: { input: blockCharCounter(40) },
    }),
    defineField({
      name: "photo",
      title: "Photo",
      type: "imageWithAlt",
      description:
        "Your photo, shown in the curved frame next to the text. Use a portrait picture and set the focal point, because the frame crops it. Hidden when empty.",
    }),
    defineField({
      name: "body",
      title: "About text",
      type: "array",
      description:
        "1 to 3 paragraphs, each max 400 characters. You can use bold, italic and links (https or email only).",
      of: [
        defineArrayMember({
          type: "block",
          styles: [{ title: "Normal", value: "normal" }],
          lists: [],
          marks: {
            decorators: [
              { title: "Bold", value: "strong" },
              { title: "Italic", value: "em" },
            ],
            annotations: [
              {
                name: "link",
                type: "object",
                title: "Link",
                fields: [
                  defineField({
                    name: "href",
                    title: "Link address",
                    type: "url",
                    validation: (rule) => rule.required().uri({ scheme: ["https", "mailto"] }),
                  }),
                ],
              },
            ],
          },
        }),
      ],
      validation: (rule) => [
        rule.required().min(1).max(3).error("Use 1 to 3 paragraphs."),
        rule.custom((value) => {
          const lengths = paragraphLengths(value);
          const index = lengths.findIndex((length) => length > PARAGRAPH_MAX);
          if (index === -1) return true;
          return `Paragraph ${index + 1} is ${lengths[index]} characters. The limit is ${PARAGRAPH_MAX}.`;
        }),
      ],
      components: { input: paragraphCharCounter(PARAGRAPH_MAX) },
    }),
    defineField({
      name: "role",
      title: "Role",
      type: "string",
      description: "Quick fact, for example: Multimedia Editor. Max 40 characters.",
      validation: (rule) => rule.required().max(40),
      components: { input: charCounter(40) },
    }),
    defineField({
      name: "showAge",
      title: "Show my age",
      type: "boolean",
      description:
        "Shows your age as a quick fact. The age is worked out by the site from a birth date kept outside Studio, so it never goes stale.",
      initialValue: true,
    }),
    defineField({
      name: "offHours",
      title: "Off hours",
      type: "string",
      description:
        "Quick fact, for example: Piano and Stories. Max 40 characters. Hidden when empty.",
      validation: (rule) => rule.max(40),
      components: { input: charCounter(40) },
    }),
    // Still named skillChips from an earlier design: each item is a filmstrip frame. Renaming it needs a migration.
    defineField({
      name: "skillChips",
      title: "Filmstrip frames",
      type: "array",
      description:
        "Up to 8 frames for the filmstrip. Each has a title and a short line that appear under the strip when the frame is selected. A frame without a picture shows a drawn placeholder in the palette colors.",
      of: [
        defineArrayMember({
          type: "object",
          name: "skillChip",
          fields: [
            defineField({
              name: "label",
              title: "Frame title",
              type: "string",
              description: "Shown under the strip when this frame is selected. Max 30 characters.",
              validation: (rule) => rule.required().max(30),
              components: { input: charCounter(30) },
            }),
            defineField({
              name: "description",
              title: "Short line",
              type: "string",
              description:
                "One short line about this frame, shown under the title. Max 100 characters. Hidden when empty.",
              validation: (rule) => rule.max(100),
              components: { input: charCounter(100) },
            }),
            defineField({
              name: "image",
              title: "Picture (optional)",
              type: "imageWithAlt",
              description:
                "A landscape picture (about 4:3) works best, and the focal point matters because the frame is cropped. Leave empty to show a drawn placeholder.",
            }),
            defineField({
              name: "category",
              title: "Category (optional)",
              type: "reference",
              to: [{ type: "category" }],
              description:
                "Pick a category to make this frame link to the matching Works filter. That category then cannot be deleted while a frame uses it.",
            }),
          ],
          preview: {
            select: { title: "label", subtitle: "description", media: "image.image" },
            prepare: ({ title, subtitle, media }) => ({
              title: title || "Frame",
              subtitle,
              media,
            }),
          },
        }),
      ],
      validation: (rule) => rule.max(8),
    }),
  ],
  preview: {
    select: { heading: "headingRich", subtitle: "role" },
    prepare: ({ heading, subtitle }) => ({ title: plainText(heading) || "About", subtitle }),
  },
});
