import { Fragment, type ReactNode } from "react";
import { stegaClean } from "next-sanity";

import { SanityImage } from "@/components/ui/SanityImage";
import type { HeaderHeroQueryResult } from "@/sanity.types";

type SpeakerAvatar = NonNullable<HeaderHeroQueryResult["hero"]>["speakerAvatar"];
type IntroRich = NonNullable<HeaderHeroQueryResult["hero"]>["introRich"];

type TranscriptProps = {
  speakerName?: string | null;
  speakerAvatar?: SpeakerAvatar;
  introRich?: IntroRich;
  statement?: string | null;
  thirdLine?: string | null;
  replyTime?: string | null;
  turnaround?: string | null;
  tools?: string | null;
};

/** The first letters of up to two words of the name, for the round badge when there is no photo. */
function initials(name: string): string {
  return name
    .trim()
    .split(/\s+/)
    .slice(0, 2)
    .map((word) => Array.from(word)[0] ?? "")
    .join("")
    .toUpperCase();
}

/** The round badge next to the speaker name: the photo from Studio, or the initials when there is none. */
function Avatar({ avatar, name }: { avatar?: SpeakerAvatar; name: string }) {
  const hasImage = Boolean(avatar?.image?.asset?._id);

  return (
    <div className="relative flex size-(--layout-avatar-size) shrink-0 items-center justify-center overflow-hidden rounded-full bg-accent-1 text-xs text-ink">
      {hasImage ? (
        <div className="absolute inset-0">
          <SanityImage
            image={avatar?.image}
            alt={avatar?.alt}
            decorative={avatar?.decorative}
            ratio="fill"
            sizes="40px"
          />
        </div>
      ) : (
        <span aria-hidden="true">{initials(name)}</span>
      )}
    </div>
  );
}

// How each highlight color looks. Gold is the original look, teal and coral come from the same palette.
const HIGHLIGHTS = new Map([
  ["highlightGold", "border-accent-1 bg-accent-1/25"],
  ["highlightTeal", "border-accent-2 bg-accent-2/45"],
  ["highlightCoral", "border-accent-3 bg-accent-3/30"],
]);

const MARK_BASE =
  "rounded-sm border-b-(length:--layout-panel-tab-line) box-decoration-clone px-1 text-paper";

/** The rich intro: plain stretches of text, and highlighted stretches in the color the editor chose. */
function RichIntro({ blocks }: { blocks: NonNullable<IntroRich> }) {
  // The schema allows one paragraph, so only the first block is shown.
  const spans = blocks[0]?.children ?? [];

  return (
    <>
      {spans.map((span) => {
        const tone = (span.marks ?? [])
          .map((mark) => HIGHLIGHTS.get(stegaClean(mark)))
          .find(Boolean);
        return tone ? (
          <mark key={span._key} className={`${MARK_BASE} ${tone}`}>
            {span.text}
          </mark>
        ) : (
          <Fragment key={span._key}>{span.text}</Fragment>
        );
      })}
    </>
  );
}

/** One line of transcript text. The blinking cursor sits at the end of the last line. */
function Line({ children, cursor }: { children: ReactNode; cursor: boolean }) {
  return (
    <p className="text-transcript-line text-paper">
      {children}
      {cursor ? (
        <span
          aria-hidden="true"
          className="blinking-cursor ml-1 inline-block h-(--layout-cursor-height) w-(--layout-cursor-width) bg-paper align-middle"
        />
      ) : null}
    </p>
  );
}

/**
  One row of the transcript: a small timestamp on the left, a solid vertical line, then the content.
  A dashed line closes every row except the last.
 */
function Row({
  stamp,
  divider,
  children,
}: {
  stamp?: string;
  divider: boolean;
  children: ReactNode;
}) {
  return (
    <div className="flex">
      <div
        aria-hidden="true"
        className="text-transcript-stamp w-(--layout-transcript-stamp) shrink-0 border-r-(length:--layout-panel-line) border-ink-line pt-5 pr-2 text-paper/50 tabular-nums tablet:pt-4 desktop:pt-5"
      >
        {stamp}
      </div>
      <div className="relative min-w-0 flex-1 py-4 pl-3 tablet:py-3 desktop:py-4">
        {children}
        {divider ? (
          <span aria-hidden="true" className="divider-dashed absolute inset-x-0 bottom-0" />
        ) : null}
      </div>
    </div>
  );
}

/**
 * The transcript cell: who is speaking, up to three timed lines of text, three short details and a
 * button to the contact section. Every optional part hides when empty.
 */
export function Transcript({
  speakerName,
  speakerAvatar,
  introRich,
  statement,
  thirdLine,
  replyTime,
  turnaround,
  tools,
}: TranscriptProps) {
  const name = stegaClean(speakerName ?? "").trim();
  const details = [
    { label: "Replies", value: replyTime },
    { label: "Turnaround", value: turnaround },
    { label: "Tools", value: tools },
  ].filter((detail) => detail.value?.trim());

  // The cursor blinks after the last text line that is filled in.
  const cursorOn = thirdLine?.trim() ? "third" : statement?.trim() ? "statement" : "intro";
  const richIntro =
    introRich && introRich[0]?.children?.some((span) => span.text?.trim()) ? introRich : null;
  const rows: { key: string; stamp?: string; node: ReactNode }[] = [];
  if (richIntro) {
    rows.push({
      key: "intro",
      stamp: "00:03",
      node: (
        <Line cursor={cursorOn === "intro"}>
          <RichIntro blocks={richIntro} />
        </Line>
      ),
    });
  }
  if (statement) {
    rows.push({
      key: "statement",
      stamp: "00:11",
      node: <Line cursor={cursorOn === "statement"}>{statement}</Line>,
    });
  }
  if (thirdLine) {
    rows.push({
      key: "third",
      stamp: "00:14",
      node: <Line cursor={cursorOn === "third"}>{thirdLine}</Line>,
    });
  }
  if (details.length > 0) {
    rows.push({
      key: "details",
      stamp: "00:16",
      node: (
        <dl className="flex flex-wrap gap-x-10 gap-y-5">
          {details.map((detail) => (
            <div key={detail.label} className="flex min-w-0 flex-col gap-1">
              <dt className="text-readout-label text-paper/60 uppercase">{detail.label}</dt>
              <dd className="text-transcript-detail detail-teal">{detail.value}</dd>
            </div>
          ))}
        </dl>
      ),
    });
  }
  // The contact section arrives in Phase 9. Until then the link has nothing to scroll to.
  rows.push({
    key: "cta",
    node: (
      <a
        href="#contact"
        className="text-xs flex min-h-(--layout-tap-target) w-full items-center justify-center rounded-md bg-accent-1 px-6 text-ink uppercase focus-ring-paper tablet:inline-flex tablet:w-auto"
      >
        <span className="text-trim">Get in touch</span>
      </a>
    ),
  });

  return (
    <div className="flex flex-col gap-2">
      {name ? (
        <div className="flex items-center gap-3">
          <Avatar avatar={speakerAvatar} name={name} />
          <p className="text-speaker-name min-w-0 text-paper">{speakerName}</p>
        </div>
      ) : null}

      <div>
        {rows.map((row, index) => (
          <Row key={row.key} stamp={row.stamp} divider={index < rows.length - 1}>
            {row.node}
          </Row>
        ))}
      </div>
    </div>
  );
}
