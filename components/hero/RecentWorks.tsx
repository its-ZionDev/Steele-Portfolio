import type { ComponentProps } from "react";
import Image from "next/image";
import Link from "next/link";

import { GrainDefs, WorkArt, workLabelTone } from "@/components/hero/RecentWorkArt";
import { Icon } from "@/components/ui/Icon";
import { SanityImage } from "@/components/ui/SanityImage";
import { cn } from "@/lib/cn";
import { IMAGE_SIZES } from "@/lib/imageSizes";

type SanityImageProps = ComponentProps<typeof SanityImage>;

export type RecentWork = {
  id: string;
  /** Not shown on the card. Used as the tooltip and as the link name for screen readers. */
  title: string;
  /** The category title, shown in the corner of the card. */
  category: string;
  /** The category's stored icon value. It decides which default picture the card gets. */
  categoryIcon?: string | null;
  cover?: {
    image: SanityImageProps["image"];
    alt?: SanityImageProps["alt"];
    decorative?: SanityImageProps["decorative"];
  } | null;
  href?: string;
};

function WorkCard({ work, index }: { work: RecentWork; index: number }) {
  const hasCover = Boolean(work.cover?.image?.asset?._id);
  const className = cn(
    "relative block aspect-(--layout-work-card-ratio) w-full overflow-hidden rounded-md bg-ink-soft desktop:aspect-auto",
    hasCover ? "text-paper" : workLabelTone(work.categoryIcon, index),
    work.href && "motion-safe:transition-transform duration-(--duration-fast) hover:-translate-y-1",
  );

  const inner = (
    <>
      {hasCover ? (
        <>
          <div className="absolute inset-0">
            <SanityImage
              image={work.cover?.image}
              alt={work.cover?.alt}
              decorative={work.cover?.decorative}
              ratio="fill"
              sizes={IMAGE_SIZES.recentWorkSmall}
            />
          </div>
          <span aria-hidden="true" className="absolute inset-0 bg-ink/30" />
        </>
      ) : (
        <WorkArt icon={work.categoryIcon} index={index} />
      )}

      <span className="text-readout-label absolute top-3 right-3 left-3 truncate uppercase">
        {work.category}
      </span>

      {/* A thin light edge, so every card reads like a lit screen */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 rounded-md border-(length:--layout-panel-line) border-paper/15"
      />
    </>
  );

  return work.href ? (
    <Link href={work.href} aria-label={work.title} title={work.title} className={className}>
      {inner}
    </Link>
  ) : (
    <div title={work.title} className={className}>
      {inner}
    </div>
  );
}

/** The first slot when there are no projects yet: the illustration, framed like a real card. */
function ComingSoonCard() {
  return (
    <div className="relative block aspect-(--layout-work-card-ratio) w-full overflow-hidden rounded-md bg-ink-soft text-paper desktop:aspect-auto">
      <Image
        src="/projects-coming-soon.png"
        alt=""
        fill
        sizes={IMAGE_SIZES.recentWorkFull}
        className="object-cover"
      />
      <span aria-hidden="true" className="absolute inset-0 bg-ink/30" />
      <span className="text-readout-label absolute top-3 right-3 left-3 truncate uppercase">
        Coming soon
      </span>
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 rounded-md border-(length:--layout-panel-line) border-paper/15"
      />
    </div>
  );
}

/** An empty slot: a dashed outline with a faint film clapper, showing where the next project will go. */
function GhostCard() {
  return (
    <div className="flex aspect-(--layout-work-card-ratio) w-full items-center justify-center rounded-md border-(length:--layout-panel-tab-line) border-dashed border-paper/20 desktop:aspect-auto">
      <Icon name="clapper" size="lg" className="text-paper/20" />
    </div>
  );
}

/**
  The Recent works cell: a grid of four slots. The latest projects come first, and any slot left over is
  a ghost card. With no projects at all, the first slot holds the coming-soon illustration.
 */
export function RecentWorks({ works }: { works: RecentWork[] }) {
  const items = works.slice(0, 4);
  const empty = items.length === 0;
  const ghostCount = 4 - items.length - (empty ? 1 : 0);

  return (
    <div className="@container flex min-h-0 flex-1 flex-col justify-center">
      {items.length > 0 ? <GrainDefs /> : null}
      <ul className="tablet:grid-cols-4 desktop:grid-cols-2 desktop:min-h-(--layout-works-min-height) desktop:max-h-(--layout-works-max-height) desktop:flex-1 desktop:grid-rows-2 grid grid-cols-2 gap-3">
        {items.map((work, index) => (
          <li key={work.id} className="desktop:flex">
            <WorkCard work={work} index={index} />
          </li>
        ))}
        {empty ? (
          <li className="desktop:flex">
            <ComingSoonCard />
          </li>
        ) : null}
        {Array.from({ length: ghostCount }, (_, i) => (
          <li key={`ghost-${i}`} aria-hidden="true" className="desktop:flex">
            <GhostCard />
          </li>
        ))}
      </ul>
    </div>
  );
}
