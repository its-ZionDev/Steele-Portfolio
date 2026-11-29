/**
 * The motion of the name clip, as pure functions of time. Every time is in milliseconds since the playhead
 * crossed the middle of the letter (or of the greeting). Before that, and after the window ends, the
 * element is at rest. Because the pose depends only on that time, it can be played, paused, stepped and
 * rewound along with the playhead.
 */
import { easeOut } from "@/lib/easing";

export type Pose = { y: number; sx: number; sy: number };
export type EchoPose = { opacity: number; x: number; y: number };
export type GreetingPose = { sx: number; sy: number };

/** How long a letter's hop and its slow settle last. */
export const NAME_WINDOW = 1400;

/** How long the greeting's reaction lasts. */
export const GREETING_WINDOW = 1300;

/** The furthest the echo drifts left, in em. The first letter gets less when the clip's edge is close. */
export const ECHO_REACH = 0.15;

/** The hop: a quick squash, a fast rise, a fast fall and a landing squash. Then the slow settle begins. */
const T_SQUASH = 70;
const T_PEAK = 240;
const T_LAND = 410;

/** The settle after landing: a damped wobble. Bigger numbers settle more slowly. */
const SETTLE_DECAY = 280;
const SETTLE_PERIOD = 360;

const lerp = (a: number, b: number, t: number) => a + (b - a) * t;
const easeIn = (t: number) => t * t;

/** The pose of one letter. `hop` is the highest it jumps, as a share of its own height. */
export function namePose(dt: number, hop: number): Pose {
  if (dt < T_SQUASH) {
    const k = easeOut(Math.max(0, dt) / T_SQUASH);
    return { y: 0, sx: lerp(1, 1.07, k), sy: lerp(1, 0.9, k) };
  }
  if (dt < T_PEAK) {
    const k = easeOut((dt - T_SQUASH) / (T_PEAK - T_SQUASH));
    return { y: hop * k, sx: lerp(1.07, 0.95, k), sy: lerp(0.9, 1.1, k) };
  }
  if (dt < T_LAND) {
    const k = easeIn((dt - T_PEAK) / (T_LAND - T_PEAK));
    return { y: hop * (1 - k), sx: lerp(0.95, 1.1, k), sy: lerp(1.1, 0.88, k) };
  }
  const s = dt - T_LAND;
  const wave = Math.exp(-s / SETTLE_DECAY) * Math.cos((2 * Math.PI * s) / SETTLE_PERIOD);
  return { y: 0, sx: 1 + 0.1 * wave, sy: 1 - 0.12 * wave };
}

/** The outlined echo behind a hopping letter: it fades in fast, then drifts left and down while it fades out. */
export function echoPose(dt: number): EchoPose {
  if (dt <= 0 || dt >= 840) return { opacity: 0, x: 0, y: 0 };
  if (dt < 210) {
    const k = dt / 210;
    return { opacity: 0.9 * k, x: -0.05 * k, y: 0.02 * k };
  }
  const k = (dt - 210) / 630;
  return { opacity: 0.9 * (1 - k), x: lerp(-0.05, -ECHO_REACH, k), y: lerp(0.02, 0.04, k) };
}

/** The greeting: a small scale-up with a horizontal squash and stretch, then the same slow settle. No echo. */
export function greetingPose(dt: number): GreetingPose {
  if (dt < 60) {
    const k = easeOut(Math.max(0, dt) / 60);
    return { sx: lerp(1, 0.95, k), sy: lerp(1, 1.02, k) };
  }
  if (dt < 170) {
    const k = easeOut((dt - 60) / 110);
    return { sx: lerp(0.95, 1.13, k), sy: lerp(1.02, 1.05, k) };
  }
  const s = dt - 170;
  const wave = Math.exp(-s / 240) * Math.cos((2 * Math.PI * s) / 340);
  return { sx: 1 + 0.13 * wave, sy: 1 + 0.05 * wave };
}
