type Span = { text?: string };
type Block = { children?: Span[] };

/** The number of characters in a rich text value, ignoring the formatting. */
export function plainLength(value: unknown): number {
  if (!Array.isArray(value)) return 0;
  return (value as Block[]).reduce(
    (total, block) =>
      total + (block.children ?? []).reduce((sum, span) => sum + (span.text?.length ?? 0), 0),
    0,
  );
}
