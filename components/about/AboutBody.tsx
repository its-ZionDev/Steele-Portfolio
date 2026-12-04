import { Fragment, type ReactNode } from "react";
import { stegaClean } from "next-sanity";

import type { AboutQueryResult } from "@/sanity.types";

type Body = NonNullable<NonNullable<AboutQueryResult["about"]>["body"]>;
type Block = Body[number];
type SpanData = NonNullable<Block["children"]>[number];

const SAFE_LINK = /^(https:|mailto:)/;

function renderSpan(span: SpanData, markDefs: Block["markDefs"]): ReactNode {
  let node: ReactNode = span.text;

  for (const raw of span.marks ?? []) {
    const mark = stegaClean(raw);
    if (mark === "strong") {
      node = <strong className="font-bold">{node}</strong>;
    } else if (mark === "em") {
      node = <em>{node}</em>;
    } else {
      const definition = markDefs?.find((def) => def._key === mark);
      const href = definition?.href ? stegaClean(definition.href) : "";
      if (SAFE_LINK.test(href)) {
        const external = href.startsWith("https:");
        node = (
          <a
            href={href}
            className="underline focus-ring"
            {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
          >
            {node}
          </a>
        );
      }
    }
  }

  return <Fragment key={span._key}>{node}</Fragment>;
}

/** The About paragraphs. Empty paragraphs are skipped. */
export function AboutBody({ blocks }: { blocks: Body }) {
  const paragraphs = blocks.filter((block) => block.children?.some((span) => span.text?.trim()));

  return (
    <div className="space-y-4">
      {paragraphs.map((block) => (
        <p key={block._key}>{block.children?.map((span) => renderSpan(span, block.markDefs))}</p>
      ))}
    </div>
  );
}
