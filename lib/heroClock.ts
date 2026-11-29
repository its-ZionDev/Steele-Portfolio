/**
 * One clock for the whole hero: the REC timecode and the playhead both read it, so they can never
 * disagree. It counts only the time it is actually running, and it stops whenever something asks it to
 * pause (a hidden tab, or the hero scrolled out of view).
 * It lives at module level on purpose, so it survives client-side navigation and restarts only on a fresh page load.
 * It can also be moved to a given time with seek, which the timeline buttons use.
 */

type TimeListener = (elapsedMs: number) => void;

const listeners = new Set<TimeListener>();
const pauseReasons = new Set<string>();

let elapsed = 0;
let lastTick: number | null = null;
let frame: number | null = null;
let watchingVisibility = false;

function loop(now: number) {
  if (lastTick !== null) elapsed += now - lastTick;
  lastTick = now;
  for (const listener of listeners) listener(elapsed);
  frame = requestAnimationFrame(loop);
}

function sync() {
  const running = listeners.size > 0 && pauseReasons.size === 0;

  if (running && frame === null) {
    lastTick = null; // the first frame after a pause adds nothing, so there is no jump
    frame = requestAnimationFrame(loop);
  } else if (!running && frame !== null) {
    cancelAnimationFrame(frame);
    frame = null;
    lastTick = null;
  }
}

function watchVisibility() {
  if (watchingVisibility) return;
  watchingVisibility = true;
  const update = () => setPaused("hidden", document.hidden);
  document.addEventListener("visibilitychange", update);
  update();
}

/** Asks the clock to pause (or resume) for a named reason. It runs only when no reason is active. */
export function setPaused(reason: string, paused: boolean) {
  if (paused) pauseReasons.add(reason);
  else pauseReasons.delete(reason);
  sync();
}

/** Calls the listener every frame while the clock runs, with the milliseconds counted so far. Returns an unsubscribe function. */
export function subscribe(listener: TimeListener): () => void {
  listeners.add(listener);
  watchVisibility();
  listener(elapsed);
  sync();
  return () => {
    listeners.delete(listener);
    sync();
  };
}

/** The milliseconds counted so far. */
export function getElapsed(): number {
  return elapsed;
}

/** Moves the clock to a given time and tells every listener at once, even while the clock is paused. */
export function seek(ms: number) {
  elapsed = Number.isFinite(ms) ? Math.max(0, ms) : 0;
  for (const listener of listeners) listener(elapsed);
}
