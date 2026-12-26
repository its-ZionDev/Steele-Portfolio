import { FILLERS, GHOSTS, type Track } from "@/components/hero/timeline/clips";
import { GhostClip } from "@/components/hero/timeline/GhostClip";
import { NameClip } from "@/components/hero/timeline/NameClip";
import { RoleClip, type RoleTrack } from "@/components/hero/timeline/RoleClip";
import { Ruler } from "@/components/hero/timeline/Ruler";
import { TimelinePlayhead } from "@/components/hero/timeline/TimelinePlayhead";
import { TimelineTransport } from "@/components/hero/timeline/TimelineTransport";
import { cn } from "@/lib/cn";
import { tokens } from "@/styles/tokens";

/**
 * The five tracks of the hero timeline, top to bottom. Each row height is a token.
 * Each row also carries its slot classes, which set where the clips on it sit.
 */
const TRACKS: { id: Track; row: string; slot: string }[] = [
  { id: "V3", row: "h-(--layout-timeline-row-v3)", slot: "slot-v3" },
  {
    id: "V2",
    row: "h-(--layout-timeline-row-v2)",
    slot: "slot-editor-phone tablet:slot-editor-tablet desktop:slot-editor-desktop",
  },
  { id: "V1", row: "h-(--layout-timeline-row-v1)", slot: "slot-v1" },
  { id: "A1", row: "h-(--layout-timeline-row-a1)", slot: "slot-a1" },
  { id: "A2", row: "h-(--layout-timeline-row-a2)", slot: "slot-a2" },
];

/** Which role tag feeds which track, by its position in the hero's role tags. */
const ROLE_INDEX: Record<RoleTrack, number> = { V3: 0, V2: 1, A1: 2, A2: 3 };

type TimelineStageProps = {
  /** The text before the name, from the hero document. Required in Studio. */
  greeting: string;
  /** The site name from the site settings. Required in Studio. */
  name: string;
  /** The role tag labels from the hero document, in order. A missing or empty one leaves its track with a filler clip in its place. */
  roles?: { title: string; slug?: string | null }[];
};

export function TimelineStage({ greeting, name, roles = [] }: TimelineStageProps) {
  return (
    <div className="clip-pad-phone flex min-w-0 flex-col gap-(--layout-timeline-row-gap) tablet:clip-pad-tablet">
      <div className="flex min-w-0 tablet:gap-(--layout-timeline-gutter)">
        <div
          aria-hidden="true"
          className="timeline-header-offset hidden w-(--layout-timeline-header-width) shrink-0 flex-col gap-(--layout-timeline-row-gap) tablet:flex"
        >
          {TRACKS.map((track) => (
            <div
              key={track.id}
              className={cn(
                "flex flex-col items-center justify-center gap-1 rounded-sm bg-ink-soft text-timeline-meta text-text-muted",
                track.row,
              )}
            >
              <span>{track.id}</span>
              <span className="size-(--layout-timeline-track-dot) rounded-full border-(length:--border-width-thin) border-current" />
            </div>
          ))}
        </div>

        <div className="flex min-w-0 flex-1 flex-col max-tablet:px-(--layout-timeline-pill-overhang)">
          <div className="relative flex flex-col gap-(--layout-timeline-row-gap)">
            <Ruler />

            <div className="timeline-fade flex flex-col gap-(--layout-timeline-row-gap)">
              {TRACKS.map((track) => {
                const id = track.id;
                const after = GHOSTS[id].after;
                const role = id === "V1" ? undefined : roles[ROLE_INDEX[id]];
                const roleTitle = role?.title.trim();

                return (
                  <div key={id} className={cn("relative", track.row, track.slot)}>
                    <GhostClip side="before" />
                    {after ? <GhostClip side="after" name={after} /> : null}
                    {id === "V1" ? (
                      <NameClip greeting={greeting} name={name} />
                    ) : roleTitle ? (
                      <RoleClip
                        track={id}
                        title={roleTitle}
                        link={
                          role?.slug ? (
                            <a
                              href={`#works-${role.slug}`}
                              aria-label={`See ${roleTitle} work`}
                              className={cn(
                                "focus-ring-paper absolute inset-0 rounded-(--layout-timeline-clip-radius)",
                                id === "A2" ? "hover:bg-ink/10" : "hover:bg-paper/15",
                              )}
                            />
                          ) : null
                        }
                      />
                    ) : (
                      <GhostClip side="fill" name={FILLERS[id]} />
                    )}
                  </div>
                );
              })}
            </div>

            <TimelinePlayhead />
          </div>
        </div>
      </div>

      <div className="flex items-center rounded-(--layout-timeline-clip-radius) border-(length:--border-width-thin) border-ink-line bg-ink-soft px-3 py-2 text-timeline-meta text-text-muted">
        <span aria-hidden="true" className="text-trim flex-1">
          {tokens.layout.timecodeFps} FPS
        </span>
        <div className="flex shrink-0 rounded-full border-(length:--border-width-thin) border-ink-line bg-ink">
          <TimelineTransport />
        </div>
        <span aria-hidden="true" className="text-trim flex-1 text-right">
          {TRACKS.length} TRACKS
        </span>
      </div>
    </div>
  );
}
