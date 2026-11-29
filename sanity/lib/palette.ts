import { tokens } from "../../styles/tokens";

/** The nine editable colors. `field` is the Sanity field name, `token` the key in tokens.ts. */
export const PALETTE = [
  { field: "bg", token: "bg", title: "Page background", help: "The main page background." },
  { field: "surface", token: "surface", title: "Surface", help: "Cards and panels." },
  {
    field: "surfaceAlt",
    token: "surface-alt",
    title: "Surface (alternate)",
    help: "Secondary panels and tracks.",
  },
  { field: "text", token: "text", title: "Text", help: "Primary text." },
  { field: "textMuted", token: "text-muted", title: "Text (muted)", help: "Secondary text." },
  {
    field: "accent1",
    token: "accent-1",
    title: "Accent 1",
    help: "Primary accent (gold in the current design).",
  },
  {
    field: "accent2",
    token: "accent-2",
    title: "Accent 2",
    help: "Secondary accent (teal in the current design).",
  },
  {
    field: "accent3",
    token: "accent-3",
    title: "Accent 3",
    help: "Third accent (coral in the current design).",
  },
  { field: "border", token: "border", title: "Border", help: "Lines and dividers." },
] as const;

export type PaletteField = (typeof PALETTE)[number]["field"];
export type Palette = Record<PaletteField, string>;

/** The default palette lives in code (tokens.ts) and is never stored in Sanity. */
export const DEFAULT_PALETTE = Object.fromEntries(
  PALETTE.map(({ field, token }) => [field, tokens.color[token]]),
) as Palette;

type Preset = { _key: string; name: string } & Palette;

/** The starter colors of the two editable presets. Steele can rename and change them in Studio. */
export const STARTER_PRESETS: Preset[] = [
  {
    _key: "preset1",
    name: "Midnight",
    bg: "#14161f",
    surface: "#1d2030",
    surfaceAlt: "#272b40",
    text: "#f3efe6",
    textMuted: "#a9a7b8",
    accent1: "#f2b632",
    accent2: "#3cc4b3",
    accent3: "#f27d5e",
    border: "#3a3f5c",
  },
  {
    _key: "preset2",
    name: "Sage",
    bg: "#eef2e9",
    surface: "#fbfdf7",
    surfaceAlt: "#dfe7d6",
    text: "#1d261c",
    textMuted: "#55634f",
    accent1: "#b8841c",
    accent2: "#2f7f6f",
    accent3: "#d0643f",
    border: "#c5d1b8",
  },
];

/** True when two objects hold the same nine colors (case-insensitive). */
export function samePalette(
  a: Record<string, unknown> | undefined,
  b: Record<string, unknown> | undefined,
): boolean {
  if (!a || !b) return false;
  return PALETTE.every(({ field }) => {
    const x = a[field];
    const y = b[field];
    return typeof x === "string" && typeof y === "string" && x.toLowerCase() === y.toLowerCase();
  });
}
