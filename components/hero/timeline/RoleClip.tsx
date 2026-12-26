import type { CSSProperties, ReactNode } from "react";

import { makeBars } from "@/components/hero/timeline/bars";
import { type Track } from "@/components/hero/timeline/clips";
import { EditorClip } from "@/components/hero/timeline/EditorClip";
import { makeKeys } from "@/components/hero/timeline/keys";
import { cn } from "@/lib/cn";

/** The four tracks that carry a role clip. V1 is the name clip. */
export type RoleTrack = Extract<Track, "V3" | "V2" | "A1" | "A2">;

/** How many bars the Voice Actor waveform draws. More than any lane needs, so the clip cuts the extra ones. */
const BAR_COUNT = 140;

/** How many white keys the keyboard draws. More than any lane needs, so the clip cuts the extra ones. */
const WHITE_KEY_COUNT = 42;

/**
 * The spell-check squiggle
 */
const SQUIGGLE_WIDTH = 600;
const SQUIGGLE_STEP = 4;
const SQUIGGLE = `M0 3 Q2 0 ${SQUIGGLE_STEP} 3${Array.from(
  { length: SQUIGGLE_WIDTH / SQUIGGLE_STEP - 1 },
  (_, i) => ` T${(i + 2) * SQUIGGLE_STEP} 3`,
).join("")}`;

const VOICE_BARS = makeBars(23, BAR_COUNT);
const KEYS = makeKeys(31, WHITE_KEY_COUNT);

/** Fill and text color of each clip. The Editor clip draws its own look. */
const LOOK: Record<Exclude<RoleTrack, "V2">, string> = {
  V3: "bg-accent-1 text-on-accent-1",
  A1: "bg-accent-2 text-paper",
  A2: "bg-paper text-ink",
};

type RoleClipProps = {
  track: RoleTrack;
  /** The role tag label from the hero document. An empty label draws nothing. */
  title: string;
  /** The link to the role's Works filter. It sits inside the clip, so only the clip reacts. */
  link?: ReactNode;
};

export function RoleClip({ track, title, link }: RoleClipProps) {
  const label = title.trim();
  if (!label) return null;
  if (track === "V2") return <EditorClip title={label} link={link} />;

  return (
    <div
      className={cn(
        "clip-span flex items-center gap-(--layout-timeline-clip-title-gap) overflow-hidden rounded-(--layout-timeline-clip-radius) px-(--clip-pad)",
        LOOK[track],
      )}
    >
      {track === "V3" ? (
        <span
          aria-hidden="true"
          className="text-timeline-badge flex size-(--layout-timeline-badge) shrink-0 items-center justify-center rounded-(--layout-timeline-badge-radius) bg-ink text-accent-1"
        >
          Aa
        </span>
      ) : null}

      {track === "V3" ? (
        <span data-squiggle className="relative min-w-0">
          <span className="text-timeline-clip text-trim block whitespace-nowrap uppercase">
            {label}
          </span>
          <svg
            aria-hidden="true"
            viewBox={`0 0 ${SQUIGGLE_WIDTH} 6`}
            preserveAspectRatio="xMinYMid slice"
            className="squiggle absolute inset-x-0 top-full mt-(--layout-timeline-squiggle-gap) h-(--layout-timeline-squiggle-height) w-full text-accent-3"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d={SQUIGGLE} />
          </svg>
        </span>
      ) : (
        <span className="text-timeline-clip text-trim relative min-w-0 whitespace-nowrap uppercase">
          {label}
        </span>
      )}

      {track === "V3" ? (
        <span
          aria-hidden="true"
          className="text-timeline-tag ml-auto hidden shrink-0 uppercase tablet:block"
        >
          Title
        </span>
      ) : null}

      {track === "A1" ? (
        <span
          aria-hidden="true"
          data-keys
          className="clip-bleed-end relative mb-(--layout-timeline-keys-lift) h-2/3 min-w-0 flex-1 self-end overflow-hidden"
        >
          <span className="flex h-full gap-(--layout-timeline-key-gap)">
            {KEYS.whites.map((key) => (
              <span
                key={key.index}
                data-key={key.press ? "" : undefined}
                className={cn(
                  "h-full w-(--layout-timeline-key-width) shrink-0 rounded-b-sm",
                  key.press
                    ? cn(
                        "key-react",
                        key.press === "accent-1" ? "press-accent-1" : "press-accent-3",
                      )
                    : "bg-paper",
                )}
              />
            ))}
          </span>
          {KEYS.blacks.map((key) => (
            <span
              key={key.after}
              className="key-black rounded-b-sm bg-ink"
              style={{ "--k": key.after + 1 } as CSSProperties}
            />
          ))}
        </span>
      ) : null}

      {track === "A2" ? (
        <span
          aria-hidden="true"
          data-wave={track}
          className="flex h-3/4 min-w-0 flex-1 items-center overflow-hidden"
        >
          {VOICE_BARS.map((height, i) => (
            <span
              key={i}
              data-bar-slot
              className="flex h-full w-(--layout-timeline-bar-pitch) shrink-0 items-center justify-center"
            >
              <span
                data-rest-height={height}
                className="bar-react w-(--layout-timeline-bar-width) rounded-full bg-current"
                style={{ "--h": `${height}%` } as CSSProperties}
              />
            </span>
          ))}
        </span>
      ) : null}
      {link}
    </div>
  );
}
