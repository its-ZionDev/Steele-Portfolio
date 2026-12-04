import { defineField } from "sanity";

import { charCounter } from "../components/CharCounter";

const YEAR_MIN = 1950;
const YEAR_MAX = 2100;

/** The end year is optional (blank means ongoing), but it cannot be before the start year. */
function endNotBeforeStart(value: unknown, document: unknown): true | string {
  const start = (document as { startYear?: unknown } | undefined)?.startYear;
  if (typeof value !== "number" || typeof start !== "number") return true;
  return value < start ? "The end year cannot be before the start year." : true;
}

/** The years and description that Education and Experience entries share. `exampleYear` is shown in the help text. */
export function historyFields(exampleYear: number) {
  return [
    defineField({
      name: "startYear",
      title: "Start year",
      type: "number",
      description: `Four digits, for example ${exampleYear}.`,
      validation: (rule) => rule.required().integer().min(YEAR_MIN).max(YEAR_MAX),
    }),
    defineField({
      name: "endYear",
      title: "End year",
      type: "number",
      description:
        "Four digits. Leave empty if this is still going on, and it will be listed first and marked as ongoing.",
      validation: (rule) => [
        rule.integer().min(YEAR_MIN).max(YEAR_MAX),
        rule.custom((value, context) => endNotBeforeStart(value, context.document)),
      ],
    }),
    defineField({
      name: "description",
      title: "Description",
      type: "text",
      rows: 4,
      description: "Shown when the card is opened. Max 200 characters. Hidden when empty.",
      validation: (rule) => rule.max(200),
      components: { input: charCounter(200) },
    }),
  ];
}
