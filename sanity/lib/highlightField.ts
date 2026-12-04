import { defineArrayMember, type ArrayRule } from "sanity";

import { CoralMark, GoldMark, TealMark } from "../components/HighlightMarks";
import { plainLength } from "./portableText";

/** One paragraph of text where words can be colored Gold, Teal or Coral. Used by the Hero intro and the About heading. */
export function highlightBlock() {
  return defineArrayMember({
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
  });
}

/** The validation for such a field: one paragraph, not empty, and not longer than `max` characters. */
export function highlightLineRules(max: number, emptyMessage: string) {
  return (rule: ArrayRule<unknown[]>) => [
    rule.max(1).error("Use one paragraph only. Remove the extra line."),
    rule.custom((value) => {
      const length = plainLength(value);
      if (length === 0) return emptyMessage;
      if (length > max) return `The text is ${length} characters. The limit is ${max}.`;
      return true;
    }),
  ];
}
