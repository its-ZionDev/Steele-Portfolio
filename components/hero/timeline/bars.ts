import { seeded } from "@/lib/seeded";

/**
 * Bar heights for the Voice Actor's waveform, as whole percentages of the bar slot: speech, with loud
 * stretches (40 to 80%) and quiet gaps (22 to 32%). Quiet stretches stay visible. Decoration only.
 */
export function makeBars(seed: number, count: number): number[] {
  const next = seeded(seed);
  return Array.from({ length: count }, (_, i) => {
    const noise = next();
    const gate = Math.sin(i * 0.21) + Math.sin(i * 0.047 + 1);
    const level = gate < -0.6 ? 0.22 + 0.1 * noise : 0.4 + 0.4 * noise;
    return Math.round(level * 100);
  });
}
