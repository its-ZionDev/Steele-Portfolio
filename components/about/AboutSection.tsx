import { stegaClean } from "next-sanity";

import { AboutBody } from "@/components/about/AboutBody";
import { AboutFacts } from "@/components/about/AboutFacts";
import { Filmstrip } from "@/components/about/Filmstrip";
import { HistoryGroup } from "@/components/about/HistoryGroup";
import { Heading } from "@/components/ui/Heading";
import { HighlightedText } from "@/components/ui/HighlightedText";
import { SanityImage } from "@/components/ui/SanityImage";
import { Section } from "@/components/ui/Section";
import { getAge } from "@/lib/age";
import { cn } from "@/lib/cn";
import { IMAGE_SIZES } from "@/lib/imageSizes";
import type { AboutQueryResult } from "@/sanity.types";

// The heading's colored words use the palette text colors, so they follow every palette change.
const HEADING_TONES = new Map([
  ["highlightGold", "text-accent-1"],
  ["highlightTeal", "text-accent-2"],
  ["highlightCoral", "text-accent-3"],
]);

/** Three short lines bursting out of the photo frame's top left corner. */
function Rays({ className }: { className?: string }) {
  return (
    <svg
      aria-hidden
      viewBox="0 0 56 56"
      fill="none"
      stroke="currentColor"
      strokeWidth={3}
      strokeLinecap="round"
      className={className}
    >
      <line x1="36" y1="36" x2="10" y2="10" />
      <line x1="50" y1="34" x2="50" y2="8" />
      <line x1="34" y1="50" x2="6" y2="50" />
    </svg>
  );
}

/** Speed lines beside the Download CV button: one long line between two short ones. Drawn for the left side, mirrored for the right. */
function SpeedLines({ flip }: { flip?: boolean }) {
  return (
    <svg
      aria-hidden
      viewBox="0 0 88 41"
      fill="none"
      stroke="currentColor"
      strokeWidth={5}
      strokeLinecap="round"
      className={cn(
        "h-(--layout-about-cv-lines-height) w-(--layout-about-cv-lines-width) shrink-0 text-ink",
        flip && "-scale-x-100",
      )}
    >
      <line x1="47" y1="3" x2="85.5" y2="3" />
      <line x1="2.5" y1="20.5" x2="85.5" y2="20.5" />
      <line x1="47" y1="38" x2="85.5" y2="38" />
    </svg>
  );
}

/** The whole About section: facts card, photo and text, filmstrip, the CV button, and Education and Experience. */
export function AboutSection({ data }: { data: AboutQueryResult | null }) {
  const about = data?.about;
  if (!about) return null;

  const cvUrl = data?.cvUrl ? stegaClean(data.cvUrl) : null;
  const hasPhoto = Boolean(about.photo?.image?.asset?._id);

  // Experience shows the organization on the colored tab and the role on the strip, as in the design
  const education = (data?.education ?? []).map((entry) => ({
    key: entry._id,
    title: entry.title ?? "",
    subtitle: entry.subtitle,
    startYear: entry.startYear,
    endYear: entry.endYear,
    description: entry.description,
  }));
  const experience = (data?.experience ?? []).map((entry) => ({
    key: entry._id,
    title: entry.organization ?? "",
    subtitle: entry.role,
    startYear: entry.startYear,
    endYear: entry.endYear,
    description: entry.description,
  }));

  return (
    <Section id="about" labelledBy="about-heading" className="overflow-x-clip bg-paper">
      <div className="flex flex-col gap-12 tablet:gap-16">
        <AboutFacts
          label={data?.copy?.aboutLabel}
          role={about.role}
          age={about.showAge ? getAge() : null}
          offHours={about.offHours}
        />

        <div className="flex flex-col items-center gap-8 tablet:my-8 tablet:flow-root desktop:my-12 desktop:flex desktop:flex-row desktop:items-start desktop:gap-12">
          {hasPhoto ? (
            <div className="relative w-full max-w-(--layout-about-photo-max) tablet:float-left tablet:mr-8 tablet:mb-4 tablet:w-(--layout-about-photo-width) desktop:float-none desktop:mr-0 desktop:mb-0 desktop:shrink-0 desktop:self-stretch">
              {/* Sets the frame's normal height from its shape. The frame grows past it when the text is taller. */}
              <div
                aria-hidden
                className="aspect-(--layout-about-photo-ratio-phone) tablet:aspect-(--layout-about-photo-ratio)"
              />
              <Rays className="rays-pos size-(--layout-about-rays) text-ink" />
              <div className="photo-arch absolute inset-0 overflow-hidden border-(length:--border-width-thick) border-accent-2 bg-surface-alt transition-shadow duration-(--duration-fast) ease-standard hover:shadow-hard-coral">
                <div className="absolute inset-0">
                  <SanityImage
                    image={about.photo?.image}
                    alt={about.photo?.alt}
                    decorative={about.photo?.decorative}
                    ratio="fill"
                    sizes={IMAGE_SIZES.aboutPhoto}
                  />
                </div>
              </div>
            </div>
          ) : null}

          <div className="w-full min-w-0 tablet:w-auto desktop:flex-1">
            <Heading level={2} size="lg" id="about-heading" className="mb-4">
              <HighlightedText blocks={about.headingRich} tones={HEADING_TONES} />
            </Heading>
            {about.body ? <AboutBody blocks={about.body} /> : null}
          </div>
        </div>

        <Filmstrip chips={about.skillChips ?? []} />

        {cvUrl ? (
          <div className="flex items-center tablet:mt-8 justify-center gap-(--layout-about-cv-gap)">
            <SpeedLines />
            <a
              href={cvUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="text-about-cv inline-flex h-(--layout-about-cv-height) min-w-(--layout-about-cv-width) items-center justify-center rounded-(--layout-about-cv-radius) border-(length:--border-width-base) border-ink bg-accent-3 px-6 text-paper uppercase transition-all duration-(--duration-fast) ease-standard hover:bg-accent-3-hover hover:shadow-hard-sm focus-ring"
            >
              <span className="text-trim">Download CV</span>
              <span className="sr-only"> (PDF, opens in a new tab)</span>
            </a>
            <SpeedLines flip />
          </div>
        ) : null}

        {education.length > 0 || experience.length > 0 ? (
          <div className="flex flex-col gap-12 tablet:mt-8 desktop:grid desktop:mt-12 desktop:grid-cols-2 desktop:items-start desktop:gap-16">
            <HistoryGroup
              tone="coral"
              heading={data?.copy?.educationHeading || "Education"}
              entries={education}
            />
            <HistoryGroup
              tone="gold"
              heading={data?.copy?.experienceHeading || "Experience"}
              entries={experience}
            />
          </div>
        ) : null}
      </div>
    </Section>
  );
}
