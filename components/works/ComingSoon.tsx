/** Shown in Works until the first project is published. Palette colors only, so it follows the theme. */
export function ComingSoon({ text }: { text?: string | null }) {
  return (
    <div className="flex flex-col items-center gap-4 py-8 text-center">
      <svg
        aria-hidden="true"
        focusable="false"
        viewBox="0 0 240 160"
        className="w-3/4 tablet:w-1/3"
      >
        <ellipse cx="120" cy="144" rx="92" ry="7" className="fill-ink/10" />

        {/* Clapperboard: the slate, then the raised stick */}
        <rect x="68" y="72" width="108" height="70" rx="8" className="fill-ink" />
        <rect x="68" y="72" width="108" height="16" className="fill-accent-3" />
        <path
          d="M82 104H162M82 118H140"
          className="stroke-paper/40"
          strokeWidth="4"
          strokeLinecap="round"
        />
        <g transform="rotate(-14 72 70)">
          <rect x="68" y="54" width="108" height="16" rx="3" className="fill-ink" />
          <path
            d="M82 54h14l-10 16H72ZM110 54h14l-10 16h-14ZM138 54h14l-10 16h-14Z"
            className="fill-paper"
          />
        </g>
        <circle cx="74" cy="72" r="4" className="fill-accent-1" />

        {/* A music note on the left, a speech bubble on the right */}
        <path d="M40 98V62l22-6v34" className="fill-none stroke-accent-2" strokeWidth="4" />
        <circle cx="34" cy="98" r="8" className="fill-accent-2" />
        <circle cx="56" cy="90" r="8" className="fill-accent-2" />
        <rect x="184" y="44" width="42" height="30" rx="12" className="fill-accent-1" />
        <path d="M194 72l-4 13 16-12Z" className="fill-accent-1" />
        <path
          d="M196 59h0M205 59h0M214 59h0"
          className="stroke-ink"
          strokeWidth="5"
          strokeLinecap="round"
        />

        <path
          d="M190 14v18M181 23h18"
          className="stroke-accent-3"
          strokeWidth="3"
          strokeLinecap="round"
        />
        <circle cx="96" cy="28" r="3" className="fill-accent-2" />
      </svg>
      <p className="text-lg text-ink">{text || "Projects coming soon"}</p>
    </div>
  );
}
