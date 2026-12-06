import { defineArrayMember, defineField, defineType } from "sanity";
import { charCounter } from "../../components/CharCounter";

export const faq = defineType({
  name: "faq",
  title: "FAQ",
  type: "document",
  fields: [
    defineField({
      name: "avatar",
      title: "Chat picture",
      type: "imageWithAlt",
      description:
        "Your small round picture, shown in the chat header and beside each of your replies. Use a square picture with your face in the middle, and set the focal point. Tick Decorative, because your name is shown next to it. Hidden when empty, and a plain coral circle is shown instead.",
    }),
    defineField({
      name: "items",
      title: "Questions and answers",
      type: "array",
      description:
        "Up to 12. Visitors tap a question and your answer comes back as a reply. Drag to reorder. The section is hidden when this list is empty.",
      of: [
        defineArrayMember({
          type: "object",
          name: "faqItem",
          fields: [
            defineField({
              name: "question",
              title: "Question",
              type: "string",
              description:
                "Shown as a tappable pill, then as the visitor's message. Max 80 characters.",
              validation: (rule) => rule.required().max(80),
              components: { input: charCounter(80) },
            }),
            defineField({
              name: "answer",
              title: "Answer",
              type: "text",
              rows: 4,
              description: "Your reply, as plain text. Line breaks are kept. Max 250 characters.",
              validation: (rule) => rule.required().max(250),
              components: { input: charCounter(250) },
            }),
          ],
          preview: {
            select: { title: "question", subtitle: "answer" },
            prepare: ({ title, subtitle }) => ({ title: title || "Question", subtitle }),
          },
        }),
      ],
      validation: (rule) => rule.max(12).error("Use at most 12 questions."),
    }),
  ],
  preview: {
    prepare: () => ({ title: "FAQ", subtitle: "Chat questions and answers" }),
  },
});
