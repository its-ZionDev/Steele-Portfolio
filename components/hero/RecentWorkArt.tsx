import type { ComponentType } from "react";

// The default pictures for Recent works cards that have no cover image. Flat scenes drawn with palette
// colors only (ink and paper layered at different strengths for the dark and light tones), so they
// follow every palette change. Each scene fills the card and is cropped to its shape

/** Music: a vinyl record with a tonearm on coral. */
function Music() {
  return (
    <>
      <rect width="100" height="100" className="fill-accent-3" />
      <circle cx="50" cy="50" r="28" className="fill-ink/90" />
      <circle cx="50" cy="50" r="22" className="fill-none stroke-paper/15" strokeWidth="1" />
      <circle cx="50" cy="50" r="17" className="fill-none stroke-paper/15" strokeWidth="1" />
      <circle cx="50" cy="50" r="12" className="fill-none stroke-paper/15" strokeWidth="1" />
      <path d="M50 50V22A28 28 0 0 1 73.7 35.1Z" className="fill-paper/10" />
      <circle cx="50" cy="50" r="8" className="fill-accent-1" />
      <circle cx="50" cy="50" r="1.6" className="fill-ink" />
      <path
        d="M88 12L66 34"
        className="fill-none stroke-paper"
        strokeWidth="2.5"
        strokeLinecap="round"
      />
      <circle cx="88" cy="12" r="4.5" className="fill-paper" />
      <rect
        x="62.5"
        y="31.75"
        width="7"
        height="4.5"
        rx="1"
        transform="rotate(-45 66 34)"
        className="fill-paper"
      />
    </>
  );
}

/** Voice: a speech bubble with a waveform inside, and two small bubbles trailing off. */
const WAVE = [6, 12, 20, 28, 20, 12, 6].map((h, i) => ({ x: 28.75 + i * 6.5, h }));

function Voice() {
  return (
    <>
      <rect width="100" height="100" className="fill-accent-2" />
      <rect y="84" width="100" height="16" className="fill-ink/25" />
      <rect x="22" y="32" width="56" height="38" rx="14" className="fill-paper" />
      <path d="M34 69L30 84L46 69Z" className="fill-paper" />
      {WAVE.map((bar) => (
        <rect
          key={bar.x}
          x={bar.x}
          y={51 - bar.h / 2}
          width="3.5"
          height={bar.h}
          rx="1.75"
          className="fill-accent-2"
        />
      ))}
      <circle cx="84" cy="74" r="5" className="fill-paper/40" />
      <circle cx="91" cy="62" r="2.5" className="fill-paper/40" />
    </>
  );
}

/** Novel: a night hillside with a small cabin and one lit window. */
const STARS = [
  [14, 28],
  [30, 24],
  [46, 34],
  [62, 26],
  [90, 40],
];

function Novel() {
  return (
    <>
      <rect width="100" height="100" className="fill-accent-2" />
      <rect width="100" height="100" className="fill-ink/55" />
      {STARS.map(([x, y]) => (
        <circle key={`${x}-${y}`} cx={x} cy={y} r="0.9" className="fill-paper/70" />
      ))}
      <circle cx="76" cy="30" r="7" className="fill-paper/90" />
      <path d="M0 66C20 52 40 50 60 58S88 62 100 54V100H0Z" className="fill-ink/45" />
      <path d="M0 78C24 66 46 68 66 76S90 78 100 72V100H0Z" className="fill-ink/65" />
      <path d="M0 90C22 82 48 84 72 90S92 90 100 86V100H0Z" className="fill-ink/85" />
    </>
  );
}

/** 3D: a wireframe globe with an orbiting planet, on dark. */
function Wire() {
  return (
    <>
      <rect width="100" height="100" className="fill-ink" />
      <circle cx="50" cy="56" r="26" className="fill-none stroke-accent-1" strokeWidth="1.5" />
      <ellipse
        cx="50"
        cy="56"
        rx="10"
        ry="26"
        className="fill-none stroke-accent-1/60"
        strokeWidth="1.2"
      />
      <ellipse
        cx="50"
        cy="56"
        rx="18"
        ry="26"
        className="fill-none stroke-accent-1/60"
        strokeWidth="1.2"
      />
      <ellipse
        cx="50"
        cy="56"
        rx="26"
        ry="9"
        className="fill-none stroke-accent-1/60"
        strokeWidth="1.2"
      />
      <ellipse
        cx="50"
        cy="43"
        rx="22.5"
        ry="7.9"
        className="fill-none stroke-accent-1/60"
        strokeWidth="1.2"
      />
      <ellipse
        cx="50"
        cy="69"
        rx="22.5"
        ry="7.9"
        className="fill-none stroke-accent-1/60"
        strokeWidth="1.2"
      />
      <ellipse
        cx="50"
        cy="56"
        rx="40"
        ry="11"
        transform="rotate(-22 50 56)"
        className="fill-none stroke-paper/35"
        strokeWidth="1"
      />
      <circle cx="80" cy="38" r="3.5" className="fill-accent-3" />
    </>
  );
}

/** Video: towers that are film strips, with the sprocket holes cut out of them, under a moon. */
const TOWERS = [34, 48, 40, 56, 30, 44].map((h, i) => ({ x: 7 + i * 16, h }));

function Video() {
  return (
    <>
      <rect width="100" height="100" className="fill-accent-3" />
      <circle cx="78" cy="28" r="9" className="fill-paper" />
      {TOWERS.map(({ x, h }) => (
        <g key={x}>
          <rect x={x} y={100 - h} width="14" height={h} className="fill-ink/85" />
          <path
            d={`M${x + 3} ${104 - h}V96M${x + 11} ${104 - h}V96`}
            className="fill-none stroke-accent-3"
            strokeWidth="2.5"
            strokeDasharray="3 4"
          />
        </g>
      ))}
    </>
  );
}

// The four scenes below are the fallback for categories without a scene of their own.

function Sea() {
  return (
    <>
      <rect width="100" height="100" className="fill-accent-2" />
      <circle cx="68" cy="27" r="12" className="fill-paper" />
      <path d="M0 62C18 52 38 52 56 60S88 66 100 50V100H0Z" className="fill-ink/35" />
      <path d="M0 76C20 66 42 68 62 76S90 80 100 70V100H0Z" className="fill-ink/55" />
      <path d="M0 90C24 82 50 86 76 91S92 90 100 86V100H0Z" className="fill-ink/75" />
    </>
  );
}

// Position of each lit window in the city: x then y.
const WINDOWS = [
  [22, 46],
  [22, 58],
  [58, 38],
  [63, 50],
  [90, 44],
  [90, 56],
];

function City() {
  return (
    <>
      <rect width="100" height="100" className="fill-accent-2" />
      <rect width="100" height="100" className="fill-ink/65" />
      <circle cx="74" cy="20" r="8" className="fill-accent-1" />
      <rect x="0" y="52" width="14" height="48" className="fill-ink/70" />
      <rect x="18" y="38" width="14" height="62" className="fill-ink/85" />
      <rect x="32" y="48" width="22" height="52" className="fill-ink/70" />
      <rect x="54" y="30" width="14" height="70" className="fill-ink/85" />
      <rect x="72" y="46" width="14" height="54" className="fill-ink/70" />
      <rect x="86" y="36" width="14" height="64" className="fill-ink/85" />
      {WINDOWS.map(([x, y]) => (
        <rect key={`${x}-${y}`} x={x} y={y} width="3" height="3" className="fill-accent-1" />
      ))}
    </>
  );
}

function Sunset() {
  return (
    <>
      <rect width="100" height="100" className="fill-accent-3" />
      <circle cx="50" cy="58" r="15" className="fill-paper" />
      <rect y="58" width="100" height="42" className="fill-accent-2" />
      <rect x="40" y="63" width="20" height="3" rx="1.5" className="fill-paper" />
      <rect x="45" y="69" width="10" height="3" rx="1.5" className="fill-paper" />
      <rect x="18" y="77" width="46" height="3" rx="1.5" className="fill-paper/25" />
      <rect x="32" y="84" width="52" height="3" rx="1.5" className="fill-paper/25" />
      <rect x="44" y="91" width="42" height="3" rx="1.5" className="fill-paper/25" />
    </>
  );
}

function Shapes() {
  return (
    <>
      <rect width="100" height="100" className="fill-paper" />
      <circle cx="36" cy="38" r="23" className="fill-accent-1" />
      <circle cx="74" cy="25" r="7" className="fill-accent-2" />
      <path d="M50 100V82a20 20 0 0 1 40 0v18Z" className="fill-accent-3" />
    </>
  );
}

type Scene = {
  Art: ComponentType;
  /** Text color of the corner label, chosen to read on this scene's top-left corner. */
  label: string;
};

const SCENES = {
  music: { Art: Music, label: "text-ink" },
  voice: { Art: Voice, label: "text-paper" },
  novel: { Art: Novel, label: "text-paper" },
  wire: { Art: Wire, label: "text-paper" },
  video: { Art: Video, label: "text-ink" },
  sea: { Art: Sea, label: "text-paper" },
  city: { Art: City, label: "text-paper" },
  sunset: { Art: Sunset, label: "text-ink" },
  shapes: { Art: Shapes, label: "text-ink" },
} satisfies Record<string, Scene>;

type SceneName = keyof typeof SCENES;

// Which scene each category icon gets. The icon is how the schema stores a category's look.
const SCENE_BY_ICON = new Map<string, SceneName>([
  ["music", "music"],
  ["headphones", "music"],
  ["microphone", "voice"],
  ["book", "novel"],
  ["pen", "novel"],
  ["cube", "wire"],
  ["video", "video"],
  ["clapper", "video"],
  ["image", "shapes"],
]);

// For the star and any unknown icon: the four fallback scenes in turn, by card position.
const FALLBACK: SceneName[] = ["sea", "city", "sunset", "shapes"];

function pickScene(icon: string | null | undefined, index: number): Scene {
  const name = SCENE_BY_ICON.get(icon ?? "") ?? FALLBACK[index % FALLBACK.length];
  return SCENES[name];
}

/** The text color class for the corner label on this card's scene. */
export function workLabelTone(icon: string | null | undefined, index: number): string {
  return pickScene(icon, index).label;
}

/**
 * The film grain: one noise filter, defined once on the page and used by every scene. Render it once,
 * next to the cards. It is invisible and takes no space.
 */
export function GrainDefs() {
  return (
    <svg aria-hidden="true" focusable="false" className="absolute size-0">
      <defs>
        <filter id="work-grain" x="0" y="0" width="100%" height="100%">
          <feTurbulence
            type="fractalNoise"
            baseFrequency="1.1"
            numOctaves="2"
            stitchTiles="stitch"
          />
          <feColorMatrix type="saturate" values="0" />
        </filter>
      </defs>
    </svg>
  );
}

/** The default picture for a card without a cover image, with a light film grain over it. */
export function WorkArt({ icon, index }: { icon?: string | null; index: number }) {
  const { Art } = pickScene(icon, index);

  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 100 100"
      preserveAspectRatio="xMidYMid slice"
      className="absolute inset-0 size-full"
    >
      <Art />
      <rect
        width="100"
        height="100"
        filter="url(#work-grain)"
        className="opacity-30 mix-blend-overlay"
      />
    </svg>
  );
}
