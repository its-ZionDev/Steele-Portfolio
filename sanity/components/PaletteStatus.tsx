"use client";

import { Text } from "@sanity/ui";
import { useFormValue } from "sanity";

import { DEFAULT_PALETTE, samePalette } from "../lib/palette";

type ThemeValues = Record<string, unknown> & { presets?: Array<Record<string, unknown>> };

/** Read-only line that says where the colors in use came from, worked out from the colors. */
export function PaletteStatus() {
  const doc = useFormValue([]) as ThemeValues | undefined;

  let label = "Custom colors (not saved in any palette)";
  if (samePalette(doc, DEFAULT_PALETTE)) {
    label = "Default palette";
  } else {
    const match = doc?.presets?.find((preset) => samePalette(doc, preset));
    if (match) label = `Saved palette "${String(match.name)}"`;
  }

  return (
    <Text size={2} weight="semibold">
      {label}
    </Text>
  );
}
