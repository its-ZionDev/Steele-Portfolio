import { stegaClean } from "next-sanity";
import Link from "next/link";

import { SanityImage } from "@/components/ui/SanityImage";
import { WorkArt } from "@/components/ui/RecentWorkArt";
import { IMAGE_SIZES } from "@/lib/imageSizes";
import { categoryDot, formatProjectDate } from "@/lib/works";
import type { WorksQueryResult } from "@/sanity.types";

export type WorkProject = WorksQueryResult["projects"][number];

/** One project on the timeline: a native details element, so several can be open at once. */
type Props = {
  project: WorkProject;
  index: number;
  madeWithLabel?: string | null;
  readMoreLabel?: string | null;
};

export function WorkRow({ project, index, madeWithLabel, readMoreLabel }: Props) {
  const { title, slug, date, summary, category, cover, credits, tools, status, links } = project;

  return (
    <div className="relative pl-8 desktop:static desktop:pl-0">
      <details className="group peer entry-slide work-row">
        <summary className="summary-reset focus-ring flex cursor-pointer items-center gap-4 rounded-md p-4 desktop:group-open:text-paper">
          <span
            aria-hidden="true"
            className={`hidden size-2 shrink-0 rotate-45 desktop:block ${categoryDot(stegaClean(category?.color))}`}
          />
          <span className="flex min-w-0 flex-1 flex-col gap-1">
            <span className="line-clamp-(--layout-line-clamp-card-title) text-lg wrap-break-word">
              {title}
            </span>
            <span className="flex min-w-0 items-center gap-2 text-sm text-text-muted">
              <span
                aria-hidden="true"
                className={`size-2 shrink-0 rounded-full ${categoryDot(stegaClean(category?.color))}`}
              />
              <span className="truncate">{category?.title}</span>
              <span aria-hidden="true">—</span>
              <span className="shrink-0">{date ? formatProjectDate(stegaClean(date)) : null}</span>
            </span>
          </span>
          <span
            aria-hidden="true"
            className="relative flex desktop:hidden size-(--layout-tap-target) shrink-0 items-center justify-center rounded-full border border-border group-open:border-accent-3 group-open:bg-accent-3 group-open:text-ink"
          >
            <span className="absolute h-(--border-width-base) w-4 rounded-full bg-current" />
            <span className="absolute h-4 w-(--border-width-base) rounded-full bg-current group-open:hidden" />
          </span>
        </summary>
        {/* On desktop this leaves the flow and becomes the panel on the right of the list */}
        <div className="desktop:absolute desktop:inset-y-0 desktop:right-0 desktop:w-7/12 desktop:pl-8">
          <div className="flex flex-col gap-5 px-4 pb-6 desktop:sticky desktop:top-4 desktop:rounded-lg desktop:border desktop:border-ink desktop:bg-(--layout-work-card) desktop:p-6 desktop:shadow-hard-teal">
            <div className="flex flex-col gap-6 tablet:flex-row tablet:items-start desktop:flex-col">
              <div className="work-frame relative aspect-(--layout-work-cover-ratio) w-full shrink-0 overflow-hidden group-open:animate-work-in tablet:w-1/2 desktop:w-full">
                {cover?.image?.asset ? (
                  <SanityImage
                    image={cover.image}
                    alt={cover.alt}
                    decorative={cover.decorative}
                    ratio="fill"
                    sizes={IMAGE_SIZES.workCover}
                  />
                ) : (
                  <WorkArt icon={stegaClean(category?.icon)} index={index} />
                )}
              </div>
              <div className="text-trim min-w-0 flex-1 group-open:animate-work-in-late">
                <p
                  aria-hidden="true"
                  className="hidden pb-3 text-xl font-semibold wrap-break-word desktop:block"
                >
                  {title}
                </p>
                <p className="pb-1 line-clamp-(--layout-line-clamp-work-summary) wrap-break-word tablet:line-clamp-(--layout-line-clamp-work-side) desktop:line-clamp-(--layout-line-clamp-work-summary) ">
                  {summary}
                </p>
              </div>
            </div>

            {/* The tools as a signal chain: one line, with a diamond at each stop like the timeline */}
            {tools?.length ? (
              <div className="flex flex-col gap-2 group-open:animate-work-in-late tablet:flex-row tablet:items-center tablet:gap-3">
                <span className="shrink-0 text-xs font-bold text-text-muted uppercase">
                  {madeWithLabel || "Made with"}
                </span>
                <ul
                  aria-label="Tools used"
                  className="flex min-w-0 flex-1 flex-col gap-2 tablet:flex-row tablet:items-center tablet:gap-0"
                >
                  {tools.map((tool) => (
                    <li key={tool} className="flex min-w-0 items-center gap-2">
                      <span aria-hidden="true" className="w-4 shrink-0 border-t border-accent-1" />
                      <span aria-hidden="true" className="size-2 shrink-0 rotate-45 bg-accent-1" />
                      <span className="truncate pr-2">{tool}</span>
                    </li>
                  ))}
                  <li
                    aria-hidden="true"
                    className="hidden flex-1 border-t border-accent-1 tablet:block"
                  />
                </ul>
              </div>
            ) : null}

            <div className="flex flex-wrap items-end gap-4 border-t border-(--layout-work-line) pt-4 group-open:animate-work-in-late">
              {credits?.length || status ? (
                <dl className="grid min-w-0 grow basis-full grid-cols-2 gap-x-6 gap-y-3 tablet:basis-1/2 tablet:grid-cols-3">
                  {credits?.map((credit) => (
                    <div key={credit._key} className="min-w-0 wrap-break-word">
                      <dt className="text-xs text-text-muted uppercase">{credit.role}</dt>
                      <dd>{credit.name}</dd>
                    </div>
                  ))}
                  {status ? (
                    <div>
                      <dt className="text-xs text-text-muted uppercase">Status</dt>
                      <dd>{stegaClean(status) === "ongoing" ? "Ongoing" : "Complete"}</dd>
                    </div>
                  ) : null}
                </dl>
              ) : null}
              <div className="ml-auto flex max-w-full min-w-0 flex-wrap items-center justify-end gap-4">
                {links?.map((link) => (
                  <a
                    key={link._key}
                    href={stegaClean(link.url) ?? undefined}
                    target="_blank"
                    rel="noreferrer"
                    className="focus-ring max-w-full truncate underline"
                  >
                    {link.label}
                  </a>
                ))}
                <Link
                  href={`/works/${stegaClean(slug)}`}
                  prefetch={false}
                  className="focus-ring inline-flex min-h-(--layout-tap-target) items-center rounded-full bg-ink px-6 text-paper"
                >
                  {readMoreLabel || "Read more"}
                  <span className="sr-only">: {title}</span>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </details>
      <span
        aria-hidden="true"
        className="absolute right-0 bottom-0 left-8 border-b border-(--layout-work-line) peer-open:hidden desktop:hidden"
      />
      <span
        aria-hidden="true"
        className="absolute inset-y-0 left-2 border-l border-border desktop:hidden"
      />
      <span
        aria-hidden="true"
        className="absolute top-8 left-1 size-2 rotate-45 bg-text peer-open:bg-accent-3 desktop:hidden"
      />
    </div>
  );
}
