import { Timecode } from "@/components/hero/TimeCode";
import { SanityImage } from "@/components/ui/SanityImage";
import { cn } from "@/lib/cn";
import { IMAGE_SIZES } from "@/lib/imageSizes";
import type { HeaderHeroQueryResult } from "@/sanity.types";

type HeroMedia = NonNullable<HeaderHeroQueryResult["hero"]>["heroMedia"];

type HeroCardProps = {
  media: HeroMedia | undefined;
  className?: string;
};

// One entry per corner of the viewfinder: two bars of each bracket are drawn as two borders.
const BRACKETS = [
  "top-(--layout-bracket-inset) left-(--layout-bracket-inset) border-t-(length:--layout-bracket-thickness) border-l-(length:--layout-bracket-thickness)",
  "top-(--layout-bracket-inset) right-(--layout-bracket-inset) border-t-(length:--layout-bracket-thickness) border-r-(length:--layout-bracket-thickness)",
  "bottom-(--layout-bracket-inset) left-(--layout-bracket-inset) border-b-(length:--layout-bracket-thickness) border-l-(length:--layout-bracket-thickness)",
  "right-(--layout-bracket-inset) bottom-(--layout-bracket-inset) border-r-(length:--layout-bracket-thickness) border-b-(length:--layout-bracket-thickness)",
];

/** A full battery, drawn with currentColor so it follows the text color it is given. */
function Battery({ className }: { className?: string }) {
  return (
    <svg aria-hidden="true" viewBox="0 0 24 12" className={className} fill="none">
      <rect
        x="0.75"
        y="0.75"
        width="20.5"
        height="10.5"
        rx="2"
        stroke="currentColor"
        strokeWidth="1.5"
      />
      <rect x="22" y="4" width="2" height="4" rx="0.5" fill="currentColor" />
      <rect x="3" y="3" width="4" height="6" fill="currentColor" />
      <rect x="8" y="3" width="4" height="6" fill="currentColor" />
      <rect x="13" y="3" width="4" height="6" fill="currentColor" />
    </svg>
  );
}

export function HeroCard({ media, className }: HeroCardProps) {
  const hasImage = Boolean(media?.image?.asset?._id);

  return (
    <div
      className={cn(
        "relative aspect-(--layout-hero-card-ratio) max-h-(--layout-hero-card-max-height) w-full min-w-0 shrink-0 grow overflow-hidden rounded-sm bg-ink-soft text-paper",
        className,
      )}
    >
      <div className="absolute inset-0">
        {hasImage ? (
          <div className="absolute inset-0">
            <SanityImage
              image={media?.image}
              alt={media?.alt}
              decorative={media?.decorative}
              ratio="fill"
              sizes={IMAGE_SIZES.heroCard}
            />
          </div>
        ) : null}
      </div>
      <div aria-hidden="true" className="crt-lines pointer-events-none absolute inset-0" />
      {BRACKETS.map((position) => (
        <span
          key={position}
          aria-hidden="true"
          className={`pointer-events-none absolute size-(--layout-bracket-length) border-paper ${position}`}
        />
      ))}

      <p
        aria-hidden="true"
        className="text-rec absolute top-(--layout-rec-inset) left-(--layout-rec-inset) flex items-center gap-2 uppercase"
      >
        <span className="size-(--layout-rec-dot) rounded-full bg-accent-3" />
        <span>Rec</span>
      </p>

      <Battery className="text-status-available absolute top-(--layout-rec-inset) right-(--layout-rec-inset) h-(--layout-battery-height) w-(--layout-battery-width)" />

      <p className="text-timecode absolute bottom-(--layout-rec-inset) left-(--layout-rec-inset) tabular-nums">
        <Timecode />
      </p>
    </div>
  );
}
