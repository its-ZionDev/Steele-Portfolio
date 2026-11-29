import { cssMs, cssNumber } from "@/lib/cssToken";
import { easeOut } from "@/lib/easing";
import { getElapsed, seek, setPaused } from "@/lib/heroClock";

/** Read when needed, in the browser, from the CSS variables tokens.css generates (see lib/cssToken). */
const timelineSeconds = () => cssNumber("--layout-timeline-seconds");
const stepDuration = () => cssMs("--duration-playhead-step");

/** Pause reasons on the hero clock. */
const IDLE = "timeline-idle";
const SEEKING = "timeline-seeking";

let playing = false;
let users = 0;
let glide: number | null = null;
let glideEnd = 0;

const listeners = new Set<() => void>();

function emit() {
  for (const listener of listeners) listener();
}

function stopGlide() {
  if (glide !== null) {
    cancelAnimationFrame(glide);
    glide = null;
  }
  setPaused(SEEKING, false);
}

/**
 * Called by every mounted playhead. While at least one exists, the hero clock rests until Play is pressed,
 * so nothing moves on page load. When the last one goes away the clock is released again, so the old hero
 * and anything else that reads the clock behave as before.
 */
export function attachTransport(): () => void {
  users += 1;
  if (users === 1) setPaused(IDLE, !playing);
  return () => {
    users -= 1;
    if (users === 0) {
      stopGlide();
      setPaused(IDLE, false);
    }
  };
}

/** Subscribes to play and pause changes. Returns an unsubscribe function. */
export function subscribePlaying(listener: () => void): () => void {
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
  };
}

export function getPlaying(): boolean {
  return playing;
}

/** Starts the playhead from where it is, or pauses it where it is. */
export function togglePlaying() {
  playing = !playing;
  if (users > 0) setPaused(IDLE, !playing);
  emit();
}

function prefersReducedMotion(): boolean {
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

function glideTo(to: number) {
  stopGlide();
  setPaused(SEEKING, true);
  glideEnd = to;
  const from = getElapsed();
  const start = performance.now();
  const duration = stepDuration();

  const tick = (now: number) => {
    const t = Math.min(1, Math.max(0, (now - start) / duration));
    const eased = easeOut(t);
    seek(from + (to - from) * eased);
    if (t < 1) {
      glide = requestAnimationFrame(tick);
    } else {
      glide = null;
      setPaused(SEEKING, false);
    }
  };
  glide = requestAnimationFrame(tick);
}

/**
 * Moves the playhead to the next (1) or previous (-1) whole second, wrapping at the ends of the lap.
 * A normal step glides, a wrap and any step under reduced motion jump. Several quick presses keep going
 * from where the last glide is heading.
 */
export function step(direction: 1 | -1) {
  const seconds = timelineSeconds();
  const lapMs = seconds * 1000;
  const from = glide !== null ? glideEnd : getElapsed();
  const lapIndex = Math.floor(from / lapMs);
  const lap = from - lapIndex * lapMs;

  let second = direction === 1 ? Math.floor(lap / 1000) + 1 : Math.ceil(lap / 1000) - 1;
  const wrapped = second >= seconds || second < 0;
  second = (second + seconds) % seconds;

  const target = lapIndex * lapMs + second * 1000;

  if (wrapped || prefersReducedMotion()) {
    stopGlide();
    seek(target);
  } else {
    glideTo(target);
  }
}
