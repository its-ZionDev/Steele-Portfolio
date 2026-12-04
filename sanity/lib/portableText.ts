type Span = { text?: string };
type Block = { children?: Span[] };

/** The number of characters in each paragraph of a rich text value, ignoring the formatting. */
export function paragraphLengths(value: unknown): number[] {
  if (!Array.isArray(value)) return [];
  return (value as Block[]).map((block) =>
    (block.children ?? []).reduce((sum, span) => sum + (span.text?.length ?? 0), 0),
  );
}

/** The number of characters in a rich text value, ignoring the formatting. */
export function plainLength(value: unknown): number {
  return paragraphLengths(value).reduce((total, length) => total + length, 0);
}

/** The text of a rich text value without the formatting, for list previews. */
export function plainText(value: unknown): string {
  if (!Array.isArray(value)) return "";
  return (value as Block[])
    .map((block) => (block.children ?? []).map((span) => span.text ?? "").join(""))
    .join(" ")
    .trim();
}
