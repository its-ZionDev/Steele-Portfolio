import { stegaClean } from "next-sanity";

import { HeroCard } from "@/components/hero/HeroCard";
import type { HeaderHeroQueryResult } from "@/sanity.types";

type HeroMedia = NonNullable<HeaderHeroQueryResult["hero"]>["heroMedia"];

const STATS = [
  { label: "F-stop", value: "ƒ/2.8" },
  { label: "Shutter", value: "1/48" },
  { label: "ISO", value: "800" },
  { label: "WB", value: "5600K" },
];

type MonitorProps = {
  media: HeroMedia | undefined;
  /** Steele's email from Site settings, shown under the strip where the design has a file name. */
  email?: string | null;
};

/**
The monitor cell: the viewfinder, a strip of camera settings, and Steele's email as a link.
 */
export function Monitor({ media, email }: MonitorProps) {
  const address = stegaClean(email ?? "").trim();

  return (
    <div className="@container flex grow flex-col justify-center gap-3 roomy:max-tablet:flex-row roomy:max-tablet:justify-start roomy:max-tablet:gap-4">
      <HeroCard
        media={media}
        className="roomy:max-tablet:w-(--layout-monitor-frame) roomy:max-tablet:shrink-0 roomy:max-tablet:grow-0 roomy:max-tablet:self-start"
      />

      <div className="flex flex-col gap-3 roomy:max-tablet:min-w-0 roomy:max-tablet:flex-1">
        <dl
          aria-hidden="true"
          className="grid grid-cols-(--layout-readout-cols) divide-x-(length:--layout-panel-line) divide-ink-line overflow-hidden rounded-sm border-(length:--layout-panel-line) border-ink-line roomy:max-tablet:flex-1 roomy:max-tablet:grid-cols-2 roomy:max-tablet:grid-rows-2 roomy:max-tablet:gap-(--layout-panel-line) roomy:max-tablet:divide-x-0 roomy:max-tablet:bg-ink-line"
        >
          {STATS.map((stat) => (
            <div
              key={stat.label}
              className="flex flex-col items-center gap-1 px-1 py-2 roomy:max-tablet:justify-center roomy:max-tablet:bg-ink-soft"
            >
              <dt className="text-readout-label whitespace-nowrap text-paper/60 uppercase">
                {stat.label}
              </dt>
              <dd className="text-readout-value text-paper">{stat.value}</dd>
            </div>
          ))}
        </dl>

        {address ? (
          <a
            href={`mailto:${address}`}
            title={address}
            className="text-readout-file hover:text-accent-1 block truncate px-3 text-paper/60 transition-colors duration-(--duration-fast) focus-ring-paper"
          >
            {address}
          </a>
        ) : null}
      </div>
    </div>
  );
}
