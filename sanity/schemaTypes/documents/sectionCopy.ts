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
    defineField({
      name: "worksHeading",
      title: "Works heading",
      type: "string",
      description: "The heading of the Works section, for example: Works. Max 40 characters.",
      validation: (rule) => rule.required().max(40),
      components: { input: charCounter(40) },
    }),
    defineField({
      name: "worksIntro",
      title: "Works intro",
      type: "string",
      description: "Optional line under the Works heading. Hidden when empty. Max 120 characters.",
      validation: (rule) => rule.max(120),
      components: { input: charCounter(120) },
    }),
    defineField({
      name: "worksMadeWithLabel",
      title: "Works tools label",
      type: "string",
      description:
        "The words before the tools on an opened project, for example: Made with. Max 20 characters.",
      validation: (rule) => rule.required().max(20),
      components: { input: charCounter(20) },
    }),
    defineField({
      name: "worksReadMoreLabel",
      title: "Works project button",
      type: "string",
      description:
        "The button that opens a project page, for example: Read more. Max 20 characters.",
      validation: (rule) => rule.required().max(20),
      components: { input: charCounter(20) },
    }),
    defineField({
      name: "worksComingSoon",
      title: "Works empty message",
      type: "string",
      description: "Shown under the drawing while there are no projects. Max 40 characters.",
      validation: (rule) => rule.required().max(40),
      components: { input: charCounter(40) },
    }),
  ],
  preview: {
    prepare: () => ({ title: "Section copy", subtitle: "Headings and intro lines" }),
  },
});
