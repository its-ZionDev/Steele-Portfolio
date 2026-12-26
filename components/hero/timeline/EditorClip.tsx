import type { ReactNode } from "react";

import { Icon } from "@/components/ui/Icon";
import { cn } from "@/lib/cn";

/** How many film squares each edge draws. More than any lane needs, so the clip cuts the extra ones. */
const SPROCKET_COUNT = 90;

type Shot = { number: number; look: string };

const FRAMES: (Shot & { cut: Shot; phoneHidden?: boolean })[] = [
  {
    number: 12,
    look: "bg-accent-2 text-on-accent-2",
    cut: { number: 31, look: "bg-accent-3 text-on-accent-3" },
  },
  {
    number: 13,
    look: "bg-accent-1 text-on-accent-1",
    cut: { number: 47, look: "bg-accent-2 text-on-accent-2" },
  },
  {
    number: 14,
    look: "bg-accent-3 text-on-accent-3",
    cut: { number: 52, look: "bg-paper text-ink" },
  },
  {
    number: 15,
    look: "bg-paper text-ink",
    phoneHidden: true,
    cut: { number: 68, look: "bg-accent-1 text-on-accent-1" },
  },
];

/** One edge of the film strip: a row of small squares. */
function Sprockets() {
  return (
    <span
      aria-hidden="true"
      className="flex h-(--layout-timeline-sprocket-strip) shrink-0 items-center overflow-hidden"
    >
      {Array.from({ length: SPROCKET_COUNT }, (_, i) => (
        <span key={i} className="flex w-(--layout-timeline-sprocket-pitch) shrink-0 justify-center">
          <span className="size-(--layout-timeline-sprocket-size) bg-ink-line" />
        </span>
      ))}
    </span>
  );
}

type EditorClipProps = {
  /** The role tag label from the hero document. */
  title: string;
  link?: ReactNode;
};

export function EditorClip({ title, link }: EditorClipProps) {
  return (
    <div
      data-editor-clip
      data-state="off"
      className="editor-clip clip-span flex flex-col overflow-hidden rounded-(--layout-timeline-clip-radius) bg-ink-soft text-paper"
    >
      <Sprockets />

      <div className="flex min-h-0 flex-1 gap-(--layout-timeline-frame-gap) px-(--layout-timeline-frame-gap)">
        <span className="flex min-w-0 shrink items-center gap-(--layout-timeline-clip-title-gap) overflow-hidden rounded-sm bg-ink px-(--layout-timeline-editor-panel-pad)">
          <span
            aria-hidden="true"
            className="editor-play relative flex size-(--layout-timeline-play-size) shrink-0 items-center justify-center rounded-full bg-accent-1 text-on-accent-1"
          >
            <Icon name="play" size="auto" className="editor-play-icon size-1/2 fill-current" />
            <Icon
              name="pause"
              size="auto"
              className="editor-pause-icon absolute size-1/2 fill-current stroke-none"
            />
          </span>
          <span className="text-timeline-clip text-trim whitespace-nowrap uppercase">{title}</span>
        </span>

        <div
          aria-hidden="true"
          className="flex min-w-0 flex-1 gap-(--layout-timeline-frame-gap) overflow-hidden"
        >
          {FRAMES.map((frame, index) => (
            <span
              key={frame.number}
              data-frame={index}
              className={cn(
                "relative min-w-(--layout-timeline-frame-min) flex-1 items-end overflow-hidden rounded-sm p-1",
                frame.phoneHidden ? "hidden tablet:flex" : "flex",
                frame.look,
              )}
            >
              <span className="text-timeline-label">{frame.number}</span>
              <span
                className={cn(
                  "frame-cut absolute inset-y-0 right-0 flex w-1/2 items-end border-l-(length:--layout-timeline-cut-gap) border-ink-soft p-1",
                  frame.cut.look,
                )}
              >
                <span className="text-timeline-label">{frame.cut.number}</span>
              </span>
            </span>
          ))}
        </div>
      </div>

      <Sprockets />
      {link}
    </div>
  );
}
