import { Card } from "@sanity/ui";
import type { ReactNode } from "react";

type Tone = "caution" | "positive" | "critical";

function mark(tone: Tone) {
  return function HighlightMark(props: { children?: ReactNode }) {
    return (
      <Card as="span" display="inline-block" tone={tone} radius={1} paddingX={1}>
        {props.children}
      </Card>
    );
  };
}

export const GoldMark = mark("caution");
export const TealMark = mark("positive");
export const CoralMark = mark("critical");
