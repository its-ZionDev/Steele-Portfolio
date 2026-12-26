import { defineArrayMember, defineField, defineType } from "sanity";
import { charCounter } from "../../components/CharCounter";
import { AUDIO, blockOver, onlyAudio, warnOver } from "../../lib/uploadRules";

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
            defineField({
              name: "voiceNote",
              title: "Voice note (optional)",
              type: "file",
              options: { accept: ".mp3,.m4a,.aac,audio/mpeg,audio/mp4,audio/aac" },
              description:
                "A short spoken reply that plays above your written answer. MP3 or AAC only, ideally under a minute. Hidden when empty.",
              validation: (rule) => [
                rule.custom(onlyAudio()).error(),
                rule.custom(blockOver(AUDIO.block, AUDIO.fix)).error(),
                rule.custom(warnOver(AUDIO.warn, AUDIO.fix)).warning(),
              ],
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
