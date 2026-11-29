/** Starts fast and slows to a stop. `t` runs from 0 to 1. */
export function easeOut(t: number): number {
  return 1 - (1 - t) ** 3;
}
