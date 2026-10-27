/** Color math shared by the tokens generator, the server-side theme injection and Studio. */

function channel(value: number): number {
  const s = value / 255;
  return s <= 0.03928 ? s / 12.92 : ((s + 0.055) / 1.055) ** 2.4;
}

function luminance(hex: string): number {
  const n = parseInt(hex.slice(1), 16);
  return (
    0.2126 * channel((n >> 16) & 255) + 0.7152 * channel((n >> 8) & 255) + 0.0722 * channel(n & 255)
  );
}

/** WCAG contrast ratio between two six-digit hex colors, from 1 to 21. */
export function contrastRatio(a: string, b: string): number {
  const la = luminance(a);
  const lb = luminance(b);
  const [hi, lo] = la >= lb ? [la, lb] : [lb, la];
  return (hi + 0.05) / (lo + 0.05);
}

type Base = Record<"bg" | "text" | "accent-1" | "accent-2" | "accent-3", string>;

/** Ink (the darker of bg and text), paper (the lighter), and the readable text color on each accent. */
export function deriveBase(c: Base): Record<string, string> {
  const bgIsDarker = luminance(c.bg) <= luminance(c.text);
  const ink = bgIsDarker ? c.bg : c.text;
  const paper = bgIsDarker ? c.text : c.bg;
  const onAccent = (accent: string) =>
    contrastRatio(accent, ink) >= contrastRatio(accent, paper) ? ink : paper;

  return {
    ink,
    paper,
    "on-accent-1": onAccent(c["accent-1"]),
    "on-accent-2": onAccent(c["accent-2"]),
    "on-accent-3": onAccent(c["accent-3"]),
  };
}
