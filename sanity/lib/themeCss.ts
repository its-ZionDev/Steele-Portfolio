import { deriveBase } from "../../styles/derive";
import { DEFAULT_PALETTE, PALETTE } from "./palette";

const HEX = /^#[0-9a-fA-F]{6}$/;

/**
 * Turns the stored palette into one CSS rule overriding the color variables.
 * Anything missing or not a valid hex falls back to the default, so a bad value
 * can never break the page or inject CSS. Ink, paper and on-accent are recomputed
 * from the colors in use; the other derived tones are CSS mixes and follow by themselves.
 */
export function buildThemeCss(theme: Record<string, string | null | undefined> | null): string {
  const colors = {} as Record<(typeof PALETTE)[number]["token"], string>;
  const declarations = PALETTE.map(({ field, token }) => {
    const value = theme?.[field];
    const safe = typeof value === "string" && HEX.test(value) ? value : DEFAULT_PALETTE[field];
    colors[token] = safe;
    return `--color-${token}:${safe};`;
  });
  const derived = Object.entries(deriveBase(colors)).map(
    ([name, value]) => `--color-${name}:${value};`,
  );
  return `:root{${[...declarations, ...derived].join("")}}`;
}
