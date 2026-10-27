import { defineField, defineType } from "sanity";
import { charCounter } from "../../components/CharCounter";
import { blockOver, IMAGE, warnOver } from "../../lib/uploadRules";

export const imageWithAlt = defineType({
  name: "imageWithAlt",
  title: "Image",
  type: "object",
  fields: [
    defineField({
      name: "image",
      title: "Image",
      type: "image",
      options: { hotspot: true },
      validation: (rule) => [
        rule.required(),
        rule.custom(blockOver(IMAGE.block, IMAGE.fix)).error(),
        rule.custom(warnOver(IMAGE.warn, IMAGE.fix)).warning(),
      ],
    }),
    defineField({
      name: "decorative",
      title: "Decorative image",
      type: "boolean",
      description: "Tick this only if the image is purely decoration. Then no alt text is needed.",
      initialValue: false,
    }),
    defineField({
      name: "alt",
      title: "Alt text",
      type: "string",
      description:
        "Describes the image for screen readers. Required unless the image is decorative. Max 150 characters.",
      hidden: ({ parent }) => Boolean(parent?.decorative),
      validation: (rule) =>
        rule.max(150).custom((value, context) => {
          const parent = context.parent as { decorative?: boolean } | undefined;
          if (!parent?.decorative && !value) {
            return "Alt text is required unless the image is marked decorative.";
          }
          return true;
        }),
      components: { input: charCounter(150) },
    }),
    defineField({
      name: "caption",
      title: "Caption",
      type: "string",
      description: "Shown only where the page displays captions. Max 150 characters.",
      validation: (rule) => rule.max(150),
      components: { input: charCounter(150) },
    }),
  ],
  preview: {
    select: { media: "image", title: "alt", subtitle: "caption", decorative: "decorative" },
    prepare({ media, title, subtitle, decorative }) {
      return { media, title: decorative ? "Decorative image" : title || "No alt text", subtitle };
    },
  },
});
