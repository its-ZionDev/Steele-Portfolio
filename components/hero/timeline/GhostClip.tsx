import { cn } from "@/lib/cn";

/** Which place the filler takes: left of the real clip, right of it, or exactly the real clip's place. */
const SIDE_CLASS = {
  before: "clip-before",
  after: "clip-after",
  fill: "clip-span",
} as const;

type GhostClipProps = {
  /** The place the filler takes. "fill" stands in for a real clip that is missing. */
  side: keyof typeof SIDE_CLASS;
  /** An optional filename shown in the corner. */
  name?: string;
};

/**
 * A dark filler clip beside a real one, always one gap away from it. Decoration only.
 * Where it sits comes from the --from and --span of the track row it is in.
 */
export function GhostClip({ side, name }: GhostClipProps) {
  return (
    <div
      aria-hidden="true"
      className={cn(
        SIDE_CLASS[side],
        "overflow-hidden rounded-(--layout-timeline-clip-radius) bg-ink-soft p-2",
      )}
    >
      {name ? (
        <span className="text-timeline-meta text-ghost-name whitespace-nowrap">{name}</span>
      ) : null}
    </div>
  );
}
