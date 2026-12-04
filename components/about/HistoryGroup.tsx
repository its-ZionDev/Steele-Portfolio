import { stegaClean } from "next-sanity";

import { cn } from "@/lib/cn";

type HistoryEntry = {
  key: string;
  title: string;
  subtitle?: string | null;
  startYear?: number | null;
  endYear?: number | null;
  description?: string | null;
};

// Education is coral with a gold bar, Experience is gold with a coral bar, as in the design.
const TONE = {
  coral: {
    stripes: "",
    marker: "bg-accent-3",
    tab: "bg-accent-3 text-on-accent-3",
    bar: "bg-accent-1",
  },
  gold: {
    stripes: "stripe-gold",
    marker: "bg-accent-1",
    tab: "bg-accent-1 text-on-accent-1",
    bar: "bg-accent-3",
  },
} as const;

// The same side padding for the title tab and the subtitle strip, so their text starts at the same edge.
const TEXT_EDGE = "px-3";

// The card's outline: a small corner at the top left and bottom left, a big one at the top right.
const HEAD = [
  "flex items-start justify-between gap-4 py-3 pr-5 pl-6",
  "rounded-tl-sm rounded-tr-xl rounded-bl-sm",
  "border-(length:--border-width-base) border-ink",
].join(" ");

function EntryHead({
  entry,
  subtitle,
  tone,
  expandable,
}: {
  entry: HistoryEntry;
  subtitle: string | null;
  tone: keyof typeof TONE;
  expandable: boolean;
}) {
  return (
    <>
      <span className="block min-w-0">
        <span className="flex items-stretch">
          <span className={cn("min-w-0 py-2", TEXT_EDGE, TONE[tone].tab)}>
            <span className="text-history-title line-clamp-(--layout-line-clamp-card-title) wrap-break-word">
              {entry.title}
            </span>
          </span>
          <span className="flex shrink-0 items-center rounded-tr-md bg-accent-2 px-4 text-sm text-on-accent-2">
            {entry.endYear ? (
              <>
                <span className="sr-only">Until </span>
                {entry.endYear}
              </>
            ) : (
              "Now"
            )}
          </span>
        </span>
        {subtitle ? (
          <span
            className={cn(
              "block w-fit max-w-full bg-ink py-1 text-sm wrap-break-word text-paper",
              TEXT_EDGE,
            )}
          >
            {subtitle}
          </span>
        ) : null}
      </span>

      {expandable ? (
        <span
          aria-hidden
          className="grid size-(--layout-history-chevron) shrink-0 place-items-center rounded-full border-(length:--border-width-thick) border-ink"
        >
          <svg
            viewBox="0 0 12 10"
            className="w-3 fill-accent-3 duration-(--duration-slide) ease-smooth motion-safe:transition-transform group-open:rotate-180"
          >
            <path d="M0 0H12L6 10Z" />
          </svg>
        </span>
      ) : null}
    </>
  );
}

/** One clapperboard heading with its film rail and cards. The first card starts open. Hidden when there are no entries. */
export function HistoryGroup({
  heading,
  tone,
  entries,
}: {
  heading: string;
  tone: keyof typeof TONE;
  entries: HistoryEntry[];
}) {
  if (entries.length === 0) return null;
  const colors = TONE[tone];

  return (
    <div>
      <div className="overflow-hidden rounded-bar bg-ink text-paper">
        <div aria-hidden className={cn("clapper-stripes", colors.stripes)} />
        <div className="p-(--layout-about-board-pad)">
          <h3 className="text-about-label uppercase">{heading}</h3>
        </div>
      </div>

      <div className="relative mt-8">
        <span
          aria-hidden
          className="absolute inset-y-0 left-0 flex w-(--layout-history-rail-width) justify-center rounded-full bg-ink py-3"
        >
          <span className="sprocket-col h-full" />
        </span>

        <ul className="flex flex-col gap-10 pt-5 pb-8">
          {entries.map((entry, index) => {
            const subtitle =
              entry.subtitle && stegaClean(entry.subtitle).trim() ? entry.subtitle : null;
            const description =
              entry.description && stegaClean(entry.description).trim() ? entry.description : null;

            return (
              <li key={entry.key} className="relative pl-(--layout-history-card-inset)">
                <span aria-hidden className="entry-connector bg-ink" />
                <span
                  aria-hidden
                  className={cn(
                    "entry-marker border-(length:--border-width-base) border-ink",
                    colors.marker,
                  )}
                />

                {description ? (
                  <details open={index === 0} className="group entry-slide">
                    <summary className={cn(HEAD, "summary-reset focus-ring")}>
                      <EntryHead entry={entry} subtitle={subtitle} tone={tone} expandable />
                    </summary>
                    <div className="ml-(--layout-history-panel-inset) rounded-b-lg bg-ink px-5 pt-5 pb-8 text-paper">
                      {/* Decorative: the colored part is only for looks */}
                      <div aria-hidden className="flex items-center gap-4 text-sm tabular-nums">
                        <span className="text-paper/50">{entry.startYear}</span>
                        <span className="entry-bar-slot relative h-(--layout-history-bar) flex-1 rounded-full bg-paper/10">
                          <span className={cn("clip-span rounded-full", colors.bar)} />
                        </span>
                        <span className="text-paper/50">{entry.endYear ?? "Now"}</span>
                      </div>
                      <p className="text-history-text mt-4 wrap-break-word">{description}</p>
                    </div>
                  </details>
                ) : (
                  <div className={HEAD}>
                    <EntryHead entry={entry} subtitle={subtitle} tone={tone} expandable={false} />
                  </div>
                )}
              </li>
            );
          })}
        </ul>
      </div>
    </div>
  );
}
