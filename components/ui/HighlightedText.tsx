import { Fragment } from "react";
import { stegaClean } from "next-sanity";

import { cn } from "@/lib/cn";

type Blocks =
  { children?: { _key: string; text?: string; marks?: string[] }[] }[] | null | undefined;

type HighlightedTextProps = {
  blocks: Blocks;
  /** The class for each color from Studio (highlightGold, highlightTeal, highlightCoral). */
  tones: ReadonlyMap<string, string>;
  /** The element drawn around a colored stretch. */
  as?: "span" | "mark";
  /** Classes every colored stretch gets, besides its color. */
  className?: string;
};

/** The first paragraph of a rich text value, with the colored stretches the editor chose. Where the colors look different, each caller passes its own `tones`. */
export function HighlightedText({
  blocks,
  tones,
  as: Tag = "span",
  className,
}: HighlightedTextProps) {
  const spans = blocks?.[0]?.children ?? [];

  return (
    <>
      {spans.map((span) => {
        const tone = (span.marks ?? []).map((mark) => tones.get(stegaClean(mark))).find(Boolean);
        return tone ? (
          <Tag key={span._key} className={cn(className, tone)}>
            {span.text}
          </Tag>
        ) : (
          <Fragment key={span._key}>{span.text}</Fragment>
        );
      })}
    </>
  );
}
