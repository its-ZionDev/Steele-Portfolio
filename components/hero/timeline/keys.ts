import { seeded } from "@/lib/seeded";

/** The color a key turns when the playhead presses it. */
type Press = "accent-1" | "accent-3";

export type WhiteKey = { index: number; press: Press | null };

/** A black key sits on the line after white key `after`, so its position number is after + 1. */
export type BlackKey = { after: number };

/** In every run of seven white keys, a black key follows the 1st, 2nd, 4th, 5th and 6th. */
const BLACK_AFTER = new Set([0, 1, 3, 4, 5]);

export function makeKeys(
  seed: number,
  whiteCount: number,
): { whites: WhiteKey[]; blacks: BlackKey[] } {
  const next = seeded(seed);
  const whites: WhiteKey[] = [];
  const blacks: BlackKey[] = [];

  for (let index = 0; index < whiteCount; index += 1) {
    const pressed = next() < 0.4;
    const press: Press | null = pressed ? (next() < 0.7 ? "accent-1" : "accent-3") : null;
    whites.push({ index, press });
    if (BLACK_AFTER.has(index % 7) && index < whiteCount - 1) blacks.push({ after: index });
  }

  return { whites, blacks };
}
