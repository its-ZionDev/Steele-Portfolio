import type { ReactNode } from "react";

import { cn } from "@/lib/cn";

type PanelCellProps = {
  id: string;
  title: string;
  className?: string;
  centered?: boolean;
  children: ReactNode;
  fill?: boolean;
};

/** One titled cell of the panel: a title row with a gold underline, then the content. */
function PanelCell({ id, title, className, centered, fill, children }: PanelCellProps) {
  return (
    <section
      aria-labelledby={id}
      className={cn("flex min-w-0 flex-col border-ink-line", className)}
    >
      <div className="flex h-(--layout-panel-head-height) shrink-0 items-end border-b-(length:--layout-panel-line) border-ink-line px-(--layout-panel-pad)">
        <h2
          id={id}
          className="-mb-(--layout-panel-line) inline-flex h-full items-center border-b-(length:--layout-panel-tab-line) border-accent-1 text-xs text-paper uppercase"
        >
          {title}
        </h2>
      </div>
      <div
        className={cn(
          "flex-1 p-(--layout-panel-pad)",
          centered && "flex flex-col justify-center",
          fill && "flex flex-col",
        )}
      >
        {children}
      </div>
    </section>
  );
}

type HeroPanelProps = {
  monitor: ReactNode;
  transcript: ReactNode;
  works: ReactNode;
};

export function HeroPanel({ monitor, transcript, works }: HeroPanelProps) {
  return (
    <div className="tablet:grid-cols-(--layout-panel-cols-tablet) desktop:grid-cols-(--layout-panel-cols-desktop) grid grid-cols-1 overflow-hidden rounded-md border-(length:--layout-panel-line) border-ink-line bg-ink-soft text-paper">
      <PanelCell
        id="panel-monitor"
        title="Monitor"
        fill
        className="tablet:border-b-0 tablet:border-r-(length:--layout-panel-line) border-b-(length:--layout-panel-line)"
      >
        {monitor}
      </PanelCell>

      <PanelCell id="panel-transcript" title="Transcript">
        {transcript}
      </PanelCell>

      <PanelCell
        id="panel-works"
        title="Recent works"
        centered
        className="tablet:col-span-2 desktop:col-span-1 desktop:border-t-0 desktop:border-l-(length:--layout-panel-line) border-t-(length:--layout-panel-line)"
      >
        {works}
      </PanelCell>
    </div>
  );
}
