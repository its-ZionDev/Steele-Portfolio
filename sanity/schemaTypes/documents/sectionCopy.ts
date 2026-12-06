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
    defineField({
      name: "faqLabel",
      title: "FAQ label",
      type: "string",
      description: "The small label above the FAQ heading, for example: FAQ. Max 20 characters.",
      validation: (rule) => rule.required().max(20),
      components: { input: charCounter(20) },
    }),
    defineField({
      name: "faqHeading",
      title: "FAQ heading",
      type: "string",
      description:
        "The first part of the FAQ heading, shown in coral, for example: You Ask, Max 40 characters.",
      validation: (rule) => rule.required().max(40),
      components: { input: charCounter(40) },
    }),
    defineField({
      name: "faqHeadingAccent",
      title: "FAQ heading, cream part",
      type: "string",
      description:
        "Optional. The last words of the FAQ heading, shown in cream after the coral part, for example: I Answer. Max 30 characters.",
      validation: (rule) => rule.max(30),
      components: { input: charCounter(30) },
    }),
    defineField({
      name: "faqListLabel",
      title: "FAQ list label",
      type: "string",
      description:
        "The small label above the list of questions, for example: Suggested questions. Max 30 characters.",
      validation: (rule) => rule.required().max(30),
      components: { input: charCounter(30) },
    }),
    defineField({
      name: "faqPrompt",
      title: "FAQ prompt line",
      type: "string",
      description:
        "The line under the chat that invites visitors to pick a question, for example: Pick one of the most frequently asked questions. Max 60 characters.",
      validation: (rule) => rule.required().max(60),
      components: { input: charCounter(60) },
    }),
  ],
  preview: {
    prepare: () => ({ title: "Section copy", subtitle: "Headings and intro lines" }),
  },
});
