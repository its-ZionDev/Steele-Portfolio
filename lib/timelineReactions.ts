import { seeded } from "@/lib/seeded";
import { prefersReducedMotion } from "@/lib/reducedMotion";
import { cssNumber, cssToken } from "@/lib/cssToken";
import {
  ECHO_REACH,
  GREETING_WINDOW,
  NAME_WINDOW,
  echoPose,
  greetingPose,
  namePose,
} from "@/lib/nameMotion";
import { getPlaying, subscribePlaying } from "@/lib/timelineTransport";

type BarItem = { kind: "bar"; el: HTMLElement; x: number; rest: number };
type KeyItem = { kind: "key"; el: HTMLElement; x: number };
type Item = BarItem | KeyItem;

/** What each bar is currently aiming for, and when it picks a new random height. */
type BarState = { target: number; next: number };

/** A frame of the Editor clip, with the lane position of its middle. */
type FrameItem = { el: HTMLElement; x: number; index: number };

/** An Editor clip, with the lane positions of its left and right edges. */
type EditorItem = { el: HTMLElement; left: number; right: number };

/** A Writer title, with the lane positions of its left edge and width, and of the right edge of its clip. */
type TitleItem = { el: HTMLElement; left: number; width: number; right: number };

/** A letter of the name: the lane position of its middle, the highest it may hop (a share of its height) and how much of the echo's drift fits beside it (0 to 1). */
type LetterItem = { el: HTMLElement; x: number; hop: number; echo: number };

/** The greeting of the name clip, with the lane position of its middle. */
type GreetingItem = { el: HTMLElement; x: number };

const LIVE = "--live";
const REACT = "--react";
const CUT = "--cut";
const DRAW = "--draw";
const SHOW = "--show";
const LETTER_VARS = ["--hop-y", "--hop-sx", "--hop-sy", "--echo-o", "--echo-x", "--echo-y"];
const GREETING_VARS = ["--g-sx", "--g-sy"];

/** The heights a bar can jump to in the zone around the line, as a percentage of its slot. */
const BAR_MIN = 20;
const BAR_MAX = 100;

/** How long a bar holds a random height before picking another one, in milliseconds: the base plus a random extra up to the spread. */
const BAR_HOLD = 450;
const BAR_HOLD_SPREAD = 650;

/** The part of the zone, from the line outwards, where bars move at full strength. Past it they blend back to rest. */
const PLATEAU = 0.7;

/** How much of the room above a letter it may use for its hop. The rest is a margin. */
const HOP_ROOM = 0.9;

const round = (n: number) => Math.round(n * 1000) / 1000;
const smooth = (t: number) => t * t * (3 - 2 * t);
const clamp01 = (n: number) => Math.min(1, Math.max(0, n));

/** A token written in rem, as pixels. */
function remPx(token: string): number {
  const rem = parseFloat(getComputedStyle(document.documentElement).fontSize) || 16;
  return parseFloat(token) * rem;
}

/** The index of the first item at or after x. The items are sorted by x. */
function lowerBound(items: Item[], x: number): number {
  let lo = 0;
  let hi = items.length;
  while (lo < hi) {
    const mid = (lo + hi) >> 1;
    const item = items[mid];
    if (item && item.x < x) lo = mid + 1;
    else hi = mid;
  }
  return lo;
}

/** Which frame splits on a given lap: a fixed random choice per lap, never the same frame twice in a row. */
function pickFrame(lap: number, count: number): number {
  const roll = (n: number) => Math.floor(seeded(n * 7919 + 101)() * count);
  const picked = roll(lap);
  return lap > 0 && picked === roll(lap - 1) ? (picked + 1) % count : picked;
}

/**
 * Makes the clips inside a timeline react to the playhead.
 * Waveform bars: every bar within the reach of the line picks its own random height every fraction of a
 * second, so they jump independently and never form a wave. Bars at the edge of the reach blend back to rest.
 * Keyboard keys: a key presses (turns its color and shortens) as the line reaches it and releases over a
 * short trail behind it. Keys are given a --react value (0 to 1); bars are given --live and --react.
 * Editor clip: one frame per lap (chosen at random) splits in two when the line passes its middle, by
 * setting --cut on it, and the clip's data-state says whether the line is over it and whether the
 * timeline is playing, which drives the play button.
 * Writer clip: the squiggle under the title is drawn (--draw, 0 to 1) as the line crosses the title and is
 * shown (--show) while the line is between the title's left edge and the clip's right edge.
 * Name clip: each letter hops with squash and stretch and an outlined echo when the line crosses its middle,
 * and the greeting does a small horizontal squash and stretch (see nameMotion). A letter's hop is capped to
 * the room above it, so it never reaches the greeting or the clip's top edge, and the echo's drift is capped
 * to the room beside the first letter. These effects are skipped under reduced motion.
 * Positions are measured when the timeline mounts and whenever it or a clip resizes, never per frame, and
 * each frame only touches the few items near the line. Call update with the playhead position (0 to 1)
 * and the number of the lap the clock is in.
 */
export function createReactions(scope: HTMLElement) {
  // Read from the CSS variable tokens.css generates, so the tokens file stays out of the browser bundle
  const lapMs = cssNumber("--layout-timeline-seconds") * 1000;
  const states = new WeakMap<HTMLElement, BarState>();
  let items: Item[] = [];
  let frames: FrameItem[] = [];
  let editors: EditorItem[] = [];
  let titles: TitleItem[] = [];
  let letters: LetterItem[] = [];
  let greeting: GreetingItem | null = null;
  let active = new Set<HTMLElement>();
  let activeLetters = new Set<HTMLElement>();
  let greetingActive = false;
  let laneWidth = 0;
  let reach = 0;
  let lead = 0;
  let trail = 0;
  let lastAt = 0;
  let lastLap = 0;
  let playing = getPlaying();
  let ready = false;
  let destroyed = false;

  const reduced = prefersReducedMotion();

  const write = (el: HTMLElement, name: string, value: string) => {
    if (el.style.getPropertyValue(name) === value) return;
    el.style.setProperty(name, value);
  };

  const clear = (el: HTMLElement) => {
    el.style.removeProperty(LIVE);
    el.style.removeProperty(REACT);
  };

  const clearAll = (el: HTMLElement, names: string[]) => {
    for (const name of names) el.style.removeProperty(name);
  };

  function measure() {
    const lane = scope.getBoundingClientRect();
    laneWidth = lane.width;
    reach = remPx(cssToken("--layout-timeline-react-reach"));
    lead = remPx(cssToken("--layout-timeline-key-lead"));
    trail = remPx(cssToken("--layout-timeline-key-trail"));

    const found: Item[] = [];
    for (const el of scope.querySelectorAll<HTMLElement>("[data-bar-slot]")) {
      const bar = el.firstElementChild;
      if (!(bar instanceof HTMLElement)) continue;
      const box = el.getBoundingClientRect();
      const rest = Number(bar.dataset.restHeight) || BAR_MIN;
      found.push({ kind: "bar", el: bar, x: box.left - lane.left + box.width / 2, rest });
    }
    for (const el of scope.querySelectorAll<HTMLElement>("[data-key]")) {
      const box = el.getBoundingClientRect();
      found.push({ kind: "key", el, x: box.left - lane.left + box.width / 2 });
    }
    items = found.sort((a, b) => a.x - b.x);

    // A frame that is hidden at this screen size has no width and takes no part. Hidden frames must be
    // the last ones, so the indexes of the shown ones stay 0, 1, 2.
    frames = [];
    for (const el of scope.querySelectorAll<HTMLElement>("[data-frame]")) {
      const box = el.getBoundingClientRect();
      if (box.width === 0) continue;
      frames.push({ el, x: box.left - lane.left + box.width / 2, index: Number(el.dataset.frame) });
    }

    editors = Array.from(scope.querySelectorAll<HTMLElement>("[data-editor-clip]"), (el) => {
      const box = el.getBoundingClientRect();
      return { el, left: box.left - lane.left, right: box.right - lane.left };
    });

    titles = Array.from(scope.querySelectorAll<HTMLElement>("[data-squiggle]"), (el) => {
      const box = el.getBoundingClientRect();
      const clip = el.parentElement?.getBoundingClientRect();
      const left = box.left - lane.left;
      return {
        el,
        left,
        width: box.width,
        right: clip ? clip.right - lane.left : left + box.width,
      };
    });

    // The name clip. Offsets (not bounding boxes) are used so a letter caught mid-hop measures the same as at rest.
    letters = [];
    greeting = null;
    const clip = scope.querySelector<HTMLElement>("[data-name-clip]");
    if (clip) {
      const clipLeft = clip.getBoundingClientRect().left - lane.left;
      const hello = clip.querySelector<HTMLElement>("[data-greeting]");
      const hopMax = cssNumber("--layout-timeline-hop-height");

      for (const el of clip.querySelectorAll<HTMLElement>("[data-letter]")) {
        const { offsetLeft: left, offsetTop: top, offsetWidth: width, offsetHeight: height } = el;
        let room = top;
        if (hello) {
          const overlaps =
            left < hello.offsetLeft + hello.offsetWidth && left + width > hello.offsetLeft;
          const below = hello.offsetTop + hello.offsetHeight;
          if (overlaps && below <= top) room = Math.min(room, top - below);
        }
        const fontSize = parseFloat(getComputedStyle(el).fontSize) || 16;
        letters.push({
          el,
          x: clipLeft + left + width / 2,
          hop: height > 0 ? Math.min(hopMax, (Math.max(0, room) * HOP_ROOM) / height) : 0,
          echo: clamp01(left / fontSize / ECHO_REACH),
        });
      }

      if (hello) {
        greeting = { el: hello, x: clipLeft + hello.offsetLeft + hello.offsetWidth / 2 };
      }
    }
  }

  function update(at: number, lap: number = lastLap) {
    lastAt = at;
    lastLap = lap;
    if (!ready) return;

    const lineX = at * laneWidth;
    const span = Math.max(reach, lead, trail);
    const now = performance.now();
    const next = new Set<HTMLElement>();

    for (let i = lowerBound(items, lineX - span); i < items.length; i += 1) {
      const item = items[i];
      if (!item || item.x > lineX + span) break;

      if (item.kind === "bar") {
        const distance = reach > 0 ? Math.abs(item.x - lineX) / reach : 1;
        if (distance >= 1) continue;
        const edge = distance <= PLATEAU ? 1 : smooth((1 - distance) / (1 - PLATEAU));

        let state = states.get(item.el);
        if (!state) {
          state = { target: item.rest, next: 0 };
          states.set(item.el, state);
        }
        if (now >= state.next) {
          state.target = BAR_MIN + Math.random() * (BAR_MAX - BAR_MIN);
          state.next = now + BAR_HOLD + Math.random() * BAR_HOLD_SPREAD;
        }

        const height = item.rest + (state.target - item.rest) * edge;
        write(item.el, LIVE, `${Math.round(height)}%`);
        write(item.el, REACT, String(round(edge)));
        next.add(item.el);
      } else {
        const offset = lineX - item.x;
        let strength = 0;
        if (offset >= -lead && offset < 0) strength = smooth((offset + lead) / lead);
        else if (offset >= 0 && offset < trail) strength = smooth(1 - offset / trail);
        if (strength <= 0) continue;
        write(item.el, REACT, String(round(strength)));
        next.add(item.el);
      }
    }

    for (const el of active) {
      if (!next.has(el)) clear(el);
    }
    active = next;

    if (frames.length > 0) {
      const chosen = pickFrame(lap, frames.length);
      for (const frame of frames) {
        write(frame.el, CUT, frame.index === chosen && lineX >= frame.x ? "1" : "0");
      }
    }

    for (const editor of editors) {
      const over = lineX >= editor.left && lineX <= editor.right;
      const state = !over ? "off" : playing ? "on" : "paused";
      if (editor.el.dataset.state !== state) editor.el.dataset.state = state;
    }

    for (const title of titles) {
      const drawn = title.width > 0 ? clamp01((lineX - title.left) / title.width) : 0;
      write(title.el, DRAW, String(round(drawn)));
      write(title.el, SHOW, lineX >= title.left && lineX <= title.right ? "1" : "0");
    }

    if (!reduced && laneWidth > 0) {
      const msPerPx = lapMs / laneWidth;
      const lineMs = lineX * msPerPx;

      const nextLetters = new Set<HTMLElement>();
      for (const letter of letters) {
        const dt = lineMs - letter.x * msPerPx;
        if (dt < 0 || dt >= NAME_WINDOW) continue;
        const pose = namePose(dt, letter.hop);
        const echo = echoPose(dt);
        write(letter.el, "--hop-y", String(round(pose.y)));
        write(letter.el, "--hop-sx", String(round(pose.sx)));
        write(letter.el, "--hop-sy", String(round(pose.sy)));
        write(letter.el, "--echo-o", String(round(echo.opacity)));
        write(letter.el, "--echo-x", String(round(echo.x * letter.echo)));
        write(letter.el, "--echo-y", String(round(echo.y)));
        nextLetters.add(letter.el);
      }
      for (const el of activeLetters) {
        if (!nextLetters.has(el)) clearAll(el, LETTER_VARS);
      }
      activeLetters = nextLetters;

      if (greeting) {
        const dt = lineMs - greeting.x * msPerPx;
        if (dt >= 0 && dt < GREETING_WINDOW) {
          const pose = greetingPose(dt);
          write(greeting.el, "--g-sx", String(round(pose.sx)));
          write(greeting.el, "--g-sy", String(round(pose.sy)));
          greetingActive = true;
        } else if (greetingActive) {
          clearAll(greeting.el, GREETING_VARS);
          greetingActive = false;
        }
      }
    }
  }

  const refresh = () => {
    if (destroyed) return;
    measure();
    ready = true;
    update(lastAt, lastLap);
  };

  const stopPlaying = subscribePlaying(() => {
    playing = getPlaying();
    update(lastAt, lastLap);
  });

  const observer = new ResizeObserver(refresh);
  observer.observe(scope);
  for (const el of scope.querySelectorAll(
    "[data-wave], [data-keys], [data-editor-clip], [data-squiggle], [data-name-clip]",
  )) {
    observer.observe(el);
  }
  void document.fonts.ready.then(refresh);

  return {
    update,
    destroy() {
      destroyed = true;
      stopPlaying();
      observer.disconnect();
    },
  };
}
