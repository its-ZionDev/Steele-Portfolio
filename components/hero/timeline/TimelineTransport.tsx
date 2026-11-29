"use client";

import { useSyncExternalStore } from "react";

import { getPlaying, step, subscribePlaying, togglePlaying } from "@/lib/timelineTransport";

/** The play state on the server: the playhead rests, so it is not playing. */
const getServerPlaying = () => false;

/** The tap area of every button. The icon inside is much smaller. */
const BUTTON =
  "flex size-(--layout-timeline-button-hit) items-center justify-center rounded-full text-paper hover:bg-ink-soft focus-visible:outline-(length:--border-width-thin) focus-visible:outline-paper";

const ICON = "size-(--layout-timeline-button-icon)";

const SHAPES = {
  back: (
    <>
      <rect x="4" y="5" width="3" height="14" />
      <path d="M20 5v14L9 12z" />
    </>
  ),
  play: <path d="M8 5v14l11-7z" />,
  pause: (
    <>
      <rect x="6" y="5" width="4" height="14" />
      <rect x="14" y="5" width="4" height="14" />
    </>
  ),
  forward: (
    <>
      <rect x="17" y="5" width="3" height="14" />
      <path d="M4 5v14l11-7z" />
    </>
  ),
} as const;

function Glyph({ name }: { name: keyof typeof SHAPES }) {
  return (
    <svg aria-hidden="true" viewBox="0 0 24 24" fill="currentColor" className={ICON}>
      {SHAPES[name]}
    </svg>
  );
}

export function TimelineTransport() {
  const playing = useSyncExternalStore(subscribePlaying, getPlaying, getServerPlaying);

  return (
    <div role="group" aria-label="Timeline controls" className="flex items-center">
      <button
        type="button"
        aria-label="Previous second"
        className={BUTTON}
        onClick={() => step(-1)}
      >
        <Glyph name="back" />
      </button>

      <button
        type="button"
        aria-label={playing ? "Pause timeline" : "Play timeline"}
        className={BUTTON}
        onClick={togglePlaying}
      >
        <span className="flex size-(--layout-timeline-button-play) items-center justify-center rounded-full bg-accent-1 text-on-accent-1">
          <Glyph name={playing ? "pause" : "play"} />
        </span>
      </button>

      <button type="button" aria-label="Next second" className={BUTTON} onClick={() => step(1)}>
        <Glyph name="forward" />
      </button>
    </div>
  );
}
