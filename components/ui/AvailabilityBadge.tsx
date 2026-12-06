import { cn } from "@/lib/cn";

const DOT = {
  available: "bg-status-available",
  busy: "bg-status-busy",
  booked: "bg-status-booked",
} as const;

export type AvailabilityStatus = keyof typeof DOT;

/** The status dot on its own, with its pulse. Used by the badge and by the FAQ chat avatar. */
export function StatusDot({
  status,
  className,
}: {
  status: AvailabilityStatus;
  className?: string;
}) {
  return (
    <span
      aria-hidden="true"
      className={cn("relative block size-(--layout-badge-dot) shrink-0", className)}
    >
      <span
        className={cn(
          "absolute inset-0 animate-status-pulse rounded-full motion-reduce:hidden",
          DOT[status],
        )}
      />
      <span className={cn("absolute inset-0 rounded-full", DOT[status])} />
    </span>
  );
}

type AvailabilityBadgeProps = {
  /** available (green), busy = working on something (yellow), booked = fully booked (red). */
  status: AvailabilityStatus;
  /** The text that goes with the status, from siteSettings. */
  text: string;
  /** ink (the default) is a dark pill. bar has no fill of its own, so it takes the color of the bar it sits on. */
  tone?: "ink" | "bar";
  className?: string;
};

export function AvailabilityBadge({
  status,
  text,
  tone = "ink",
  className,
}: AvailabilityBadgeProps) {
  return (
    <span
      className={cn(
        "inline-flex min-h-(--layout-badge-height) max-w-full items-center gap-2 rounded-full",
        "px-3 py-3 text-badge text-paper",
        tone === "ink" && "bg-ink",
        className,
      )}
    >
      <StatusDot status={status} className="translate-y-(--layout-badge-dot-shift)" />
      <span className="-my-1 min-w-0 truncate py-1 text-trim">{text}</span>
    </span>
  );
}
