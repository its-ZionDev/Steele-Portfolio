import { defineArrayMember, defineField, defineType } from "sanity";
import { charCounter } from "../../components/CharCounter";
import { blockCharCounter } from "../../components/BlockCharCounter";
import { CoralMark, GoldMark, TealMark } from "../../components/HighlightMarks";
import { plainLength } from "../../lib/portableText";

export const hero = defineType({
  name: "hero",
  title: "Hero",
  type: "document",
  fieldsets: [
    {
      name: "transcript",
      title: "Transcript panel",
      description:
        "The text next to the monitor. The first transcript line is the Intro field above.",
      options: { collapsible: true, collapsed: false },
    },
  ],
  fields: [
    defineField({
      name: "greeting",
      title: "Greeting",
      type: "string",
      description:
        "The text before your name, for example: Hey I'm. The name itself comes from Site settings. Max 20 characters.",
      validation: (rule) => rule.required().max(20),
      components: { input: charCounter(20) },
    }),
    defineField({
      name: "roleLine",
      title: "Role line",
      type: "string",
      description: "The line under your name, for example: Multimedia Editor. Max 40 characters.",
      validation: (rule) => rule.required().max(40),
      components: { input: charCounter(40) },
    }),
    defineField({
      name: "roleTags",
      title: "Role tags",
      type: "array",
      description:
        "Up to 4 tags such as Composer or Editor. The order decides the look of each clip on the hero timeline: the first is a text clip with a handwriting line, the second a film strip, the third a piano roll and the fourth a sound wave. A tag with a category scrolls to Works with that filter applied.",
      of: [
        defineArrayMember({
          type: "object",
          name: "roleTag",
          fields: [
            defineField({
              name: "label",
              title: "Label",
              type: "string",
              description: "Max 20 characters.",
              validation: (rule) => rule.required().max(20),
              components: { input: charCounter(20) },
            }),
            defineField({
              name: "category",
              title: "Category (optional)",
              type: "reference",
              to: [{ type: "category" }],
              description:
                "Pick a category to make this tag link to the matching Works filter. That category then cannot be deleted while a tag uses it.",
            }),
          ],
          preview: {
            select: { title: "label", subtitle: "category.title" },
            prepare: ({ title, subtitle }) => ({
              title: title || "Role tag",
              subtitle: subtitle ? `Links to: ${subtitle}` : "No link",
            }),
          },
        }),
      ],
      validation: (rule) => rule.max(4),
    }),
    defineField({
      name: "heroMedia",
      title: "Hero photo or GIF",
      type: "imageWithAlt",
      description:
        "The picture shown in the REC frame next to your intro. A photo or an animated GIF. It fills the frame, so use a portrait shape (about 15:16) and set the focal point. Required.",
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "speakerName",
      title: "Speaker name",
      type: "string",
      fieldset: "transcript",
      description:
        "Your full name, shown above the transcript. The round badge shows its initials. Max 20 characters.",
      validation: (rule) => rule.required().max(20),
      components: { input: charCounter(20) },
    }),
    defineField({
      name: "speakerAvatar",
      title: "Speaker photo (optional)",
      type: "imageWithAlt",
      fieldset: "transcript",
      description:
        "A small round photo next to your name. Use a square picture and set the focal point. When empty, your initials are shown.",
    }),
    defineField({
      name: "introRich",
      title: "First transcript line",
      type: "array",
      fieldset: "transcript",
      description:
        "Your intro. To highlight words, select them and press Gold, Teal or Coral in the toolbar. Press the same button again to remove a highlight. One paragraph, max 125 characters.",
      of: [
        defineArrayMember({
          type: "block",
          styles: [{ title: "Normal", value: "normal" }],
          lists: [],
          marks: {
            decorators: [
              { title: "Gold", value: "highlightGold", component: GoldMark },
              { title: "Teal", value: "highlightTeal", component: TealMark },
              { title: "Coral", value: "highlightCoral", component: CoralMark },
            ],
            annotations: [],
          },
        }),
      ],
      validation: (rule) => [
        rule.max(1).error("Use one paragraph only. Remove the extra line."),
        rule.custom((value) => {
          const length = plainLength(value);
          if (length === 0) return "Write the first transcript line.";
          if (length > 125) return `The text is ${length} characters. The limit is 125.`;
          return true;
        }),
      ],
      components: { input: blockCharCounter(125) },
    }),
    defineField({
      name: "statement",
      title: "Second transcript line",
      type: "string",
      fieldset: "transcript",
      description:
        "A short second line, shown below the intro with a blinking cursor. Max 45 characters. Hidden when empty.",
      validation: (rule) => rule.max(45),
      components: { input: charCounter(45) },
    }),
    defineField({
      name: "thirdLine",
      title: "Third transcript line",
      type: "string",
      fieldset: "transcript",
      description:
        "An optional third line below the second one. The blinking cursor moves to the last line that is filled in. Max 45 characters. Hidden when empty.",
      validation: (rule) => rule.max(45),
      components: { input: charCounter(45) },
    }),
    defineField({
      name: "replyTime",
      title: "Replies",
      type: "string",
      fieldset: "transcript",
      description: "Shown under the label REPLIES, for example: Within a day. Max 14 characters.",
      validation: (rule) => rule.max(14),
      components: { input: charCounter(14) },
    }),
    defineField({
      name: "turnaround",
      title: "Turnaround",
      type: "string",
      fieldset: "transcript",
      description:
        "Shown under the label TURNAROUND, for example: 1 to 2 weeks. Max 14 characters.",
      validation: (rule) => rule.max(14),
      components: { input: charCounter(14) },
    }),
    defineField({
      name: "tools",
      title: "Tools",
      type: "string",
      fieldset: "transcript",
      description: "Shown under the label TOOLS, for example: Premiere. Max 14 characters.",
      validation: (rule) => rule.max(14),
      components: { input: charCounter(14) },
    }),
    defineField({
      name: "tickets",
      title: "Tickets",
      type: "array",
      description:
        "The ticket card under the hero panel. 1 to 4 tickets. They cycle automatically and visitors can click the numbers. The order here is the numbering. Each ticket needs a heading, a short text and a picture or GIF.",
      of: [
        defineArrayMember({
          type: "object",
          name: "ticket",
          fields: [
            defineField({
              name: "heading",
              title: "Heading",
              type: "string",
              description: "Shown in coral above the text. Max 60 characters.",
              validation: (rule) => rule.required().max(60),
              components: { input: charCounter(60) },
            }),
            defineField({
              name: "body",
              title: "Text",
              type: "text",
              rows: 4,
              description: "Short text under the heading. Max 150 characters.",
              validation: (rule) => rule.required().max(150),
              components: { input: charCounter(150) },
            }),
            defineField({
              name: "media",
              title: "Picture or GIF",
              type: "imageWithAlt",
              description:
                "Shown above the heading. A photo or an animated GIF. Set the focal point, because the shape adapts to the screen. Required.",
              validation: (rule) => rule.required(),
            }),
          ],
          preview: {
            select: { title: "heading", subtitle: "body", media: "media.image" },
            prepare: ({ title, subtitle, media }) => ({
              title: title || "Ticket",
              subtitle,
              media,
            }),
          },
        }),
      ],
      validation: (rule) => rule.required().min(1).max(4),
    }),
  ],
  preview: {
    select: { title: "greeting", subtitle: "roleLine" },
    prepare: ({ title, subtitle }) => ({ title: title || "Hero", subtitle }),
  },
});
