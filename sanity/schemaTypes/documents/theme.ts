import { defineArrayMember, defineField, defineType, type CustomValidator } from "sanity";

import { charCounter } from "../../components/CharCounter";
import { ColorInput } from "../../components/ColorInput";
import { DEFAULT_PALETTE, PALETTE, STARTER_PRESETS, type PaletteField } from "../../lib/palette";
import { ACCENT_MIN, TEXT_MIN, contrastRatio } from "../../lib/contrast";
import { PaletteStatus } from "../../components/PaletteStatus";

const HEX = /^#[0-9a-fA-F]{6}$/;

type Check = { against: PaletteField; min: number; what: string };

const CHECKS: Partial<Record<PaletteField, Check[]>> = {
  text: [
    { against: "bg", min: TEXT_MIN, what: "Text on the page background" },
    { against: "surface", min: TEXT_MIN, what: "Text on surfaces" },
  ],
  textMuted: [{ against: "bg", min: TEXT_MIN, what: "Muted text on the page background" }],
  accent1: [{ against: "bg", min: ACCENT_MIN, what: "Accent 1 on the page background" }],
  accent2: [{ against: "bg", min: ACCENT_MIN, what: "Accent 2 on the page background" }],
  accent3: [{ against: "bg", min: ACCENT_MIN, what: "Accent 3 on the page background" }],
};

/** A warning (never an error) when two colors in the same palette are hard to tell apart. */
function contrastWarning({ against, min, what }: Check): CustomValidator {
  return (value, context) => {
    const palette = context.parent as Record<string, unknown> | undefined;
    const other = palette?.[against];
    if (typeof value !== "string" || !HEX.test(value)) return true;
    if (typeof other !== "string" || !HEX.test(other)) return true;
    const ratio = contrastRatio(value, other);
    return ratio >= min
      ? true
      : `${what} has a contrast of ${ratio.toFixed(1)} : 1. Aim for at least ${min} : 1 so it stays readable.`;
  };
}

function colorField(entry: (typeof PALETTE)[number], withInitial: boolean) {
  return defineField({
    name: entry.field,
    title: entry.title,
    type: "string",
    description: `${entry.help} A six-digit hex color, for example #1f1b16.`,
    initialValue: withInitial ? DEFAULT_PALETTE[entry.field] : undefined,
    components: { input: ColorInput },
    validation: (rule) => [
      rule
        .required()
        .regex(HEX, { name: "hex color" })
        .error("Use a six-digit hex color such as #1f1b16."),
      ...(CHECKS[entry.field] ?? []).map((check) => rule.custom(contrastWarning(check)).warning()),
    ],
  });
}

export const theme = defineType({
  name: "theme",
  title: "Theme (colors)",
  type: "document",
  fields: [
    defineField({
      name: "paletteStatus",
      title: "Palette in use",
      type: "string",
      description:
        "Where the colors below came from. Use the ⋯ menu at the top right to pick a saved palette, save the current colors into one, or reset to the default.",
      readOnly: true,
      components: { input: PaletteStatus },
    }),
    ...PALETTE.map((entry) => colorField(entry, true)),
    defineField({
      name: "presets",
      title: "Saved palettes",
      type: "array",
      description: "Two palettes you can edit and rename. They start with the proposed colors.",
      options: { sortable: false, disableActions: ["add", "remove"] },
      initialValue: STARTER_PRESETS,
      validation: (rule) => rule.required().length(2),
      of: [
        defineArrayMember({
          type: "object",
          name: "palettePreset",
          fields: [
            defineField({
              name: "name",
              title: "Name",
              type: "string",
              description: "Max 20 characters.",
              validation: (rule) => rule.required().max(20),
              components: { input: charCounter(20) },
            }),
            ...PALETTE.map((entry) => colorField(entry, false)),
          ],
          preview: { select: { title: "name", subtitle: "bg" } },
        }),
      ],
    }),
  ],
  preview: { prepare: () => ({ title: "Theme (colors)" }) },
});
