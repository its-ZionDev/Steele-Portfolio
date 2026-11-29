import type { CSSProperties } from "react";

import { cn } from "@/lib/cn";
import { pad } from "@/lib/timecode";
import { tokens } from "@/styles/tokens";

const SECONDS = Number(tokens.layout.timelineSeconds);
const TICKS_PER_SECOND = Number(tokens.layout.timelineTicksPerSecond);
const STEPS = SECONDS * TICKS_PER_SECOND;

const MARKERS = [
  { after: 13, color: "bg-accent-1" },
  { after: 31, color: "bg-accent-3" },
  { after: 43, color: "bg-accent-2" },
];

export function Ruler() {
  return (
    <div
      aria-hidden="true"
      className="timeline-fade relative mb-(--layout-timeline-ruler-gap) h-(--layout-timeline-ruler-height) text-text-muted"
    >
      {Array.from({ length: STEPS + 1 }, (_, tick) => {
        const labelled = tick % TICKS_PER_SECOND === 0;
        const second = tick / TICKS_PER_SECOND;
        const position = { "--at": tick / STEPS } as CSSProperties;
        return (
          <span key={tick}>
            <span
              className={cn(
                "tick-x bottom-0 border-l-(length:--layout-timeline-tick-width) border-text-muted",
                labelled ? "h-(--layout-timeline-tick-long)" : "h-(--layout-timeline-tick-short)",
              )}
              style={position}
            />
            {labelled ? (
              <span
                className={cn(
                  "at-x text-timeline-label top-0 -translate-x-1/2 whitespace-nowrap",
                  second % 2 === 1 && "hidden tablet:block",
                )}
                style={position}
              >
                00:{pad(second)}
              </span>
            ) : null}
          </span>
        );
      })}

      {MARKERS.map((marker) => {
        const position = { "--at": (marker.after + 0.5) / STEPS } as CSSProperties;
        return (
          <span key={marker.after}>
            <span className={cn("marker-pin tablet:hidden", marker.color)} style={position} />
            <span
              className={cn(
                "at-x marker-flag marker-fit bottom-0 hidden h-(--layout-timeline-marker-height) -translate-x-1/2 tablet:block",
                marker.color,
              )}
              style={position}
            />
          </span>
        );
      })}
    </div>
  );
}
