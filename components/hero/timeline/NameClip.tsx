import { stegaClean } from "next-sanity";

type NameClipProps = {
  /** The text before the name, as typed in Studio (for example Hey, I'm). */
  greeting: string;
  /** The site name from the site settings. */
  name: string;
};

const segmenter = new Intl.Segmenter("en", { granularity: "grapheme" });

/** Splits text into its visible characters, so each one can move on its own. */
function characters(text: string): string[] {
  return Array.from(segmenter.segment(text), (part) => part.segment);
}

export function NameClip({ greeting, name }: NameClipProps) {
  if (!name) return null;

  const clean = stegaClean(name);

  return (
    <h1
      data-name-clip
      className="clip-span flex flex-col justify-center gap-(--layout-timeline-name-gap) overflow-hidden rounded-(--layout-timeline-clip-radius) bg-accent-3 p-(--clip-pad) text-paper"
    >
      {greeting ? (
        <span
          data-greeting
          className="name-greeting text-timeline-greeting block self-start font-medium text-greeting-soft"
        >
          {greeting}
        </span>
      ) : null}
      <span className="sr-only">{clean}.</span>
      <span
        aria-hidden="true"
        className="text-timeline-name text-trim ml-(--layout-timeline-text-shift) block whitespace-nowrap"
      >
        {characters(`${clean}.`).map((char, index) => {
          const shown = char === " " ? "\u00A0" : char;
          return (
            <span key={index} data-letter data-c={shown} className="name-letter">
              {shown}
            </span>
          );
        })}
      </span>
    </h1>
  );
}
