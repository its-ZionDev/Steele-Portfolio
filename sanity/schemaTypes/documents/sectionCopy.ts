import { defineField, defineType } from "sanity";
import { charCounter } from "../../components/CharCounter";

export const sectionCopy = defineType({
  name: "sectionCopy",
  title: "Section copy",
  type: "document",
  fields: [
    defineField({
      name: "aboutLabel",
      title: "About label",
      type: "string",
      description:
        "The small label above the About heading, for example: About. Max 20 characters.",
      validation: (rule) => rule.required().max(20),
      components: { input: charCounter(20) },
    }),
    defineField({
      name: "educationHeading",
      title: "Education heading",
      type: "string",
      description:
        "The heading on the Education clapperboard, for example: Education. Max 30 characters.",
      validation: (rule) => rule.required().max(30),
      components: { input: charCounter(30) },
    }),
    defineField({
      name: "experienceHeading",
      title: "Experience heading",
      type: "string",
      description:
        "The heading on the Experience clapperboard, for example: Experience. Max 30 characters.",
      validation: (rule) => rule.required().max(30),
      components: { input: charCounter(30) },
    }),
  ],
  preview: {
    prepare: () => ({ title: "Section copy", subtitle: "Headings and intro lines" }),
  },
});
