"use client";

import { useEffect, useRef } from "react";

import { cssNumber } from "@/lib/cssToken";
import { setPaused, subscribe } from "@/lib/heroClock";
import { prefersReducedMotion } from "@/lib/reducedMotion";
import { formatSeconds } from "@/lib/timecode";
import type { createReactions } from "@/lib/timelineReactions";
import { attachTransport } from "@/lib/timelineTransport";

const OFFSCREEN = "timeline-offscreen";

/**
 * Which playheads exist and which are on screen. The clock pauses only when no playhead is visible,
 * so several timelines on one page (the preview page) do not pause each other.
 */
const mounted = new Set<Element>();
const visible = new Set<Element>();

function refreshPause() {
  setPaused(OFFSCREEN, mounted.size > 0 && visible.size === 0);
}

export function TimelinePlayhead() {
  const rootRef = useRef<HTMLDivElement>(null);
  const pillRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const root = rootRef.current;
    const pill = pillRef.current;
    if (!root || !pill) return;

    const reduced = prefersReducedMotion();
    // The lap length comes from the CSS variable tokens.css generates, so the tokens file stays out of the browser bundle
    const lapMs = cssNumber("--layout-timeline-seconds") * 1000;
    let lastAt = -1;
    let lastLap = 0;
    let lastText = "";

    const release = attachTransport();
    let reactions: ReturnType<typeof createReactions> | null = null;
    let closed = false;
    void import("@/lib/timelineReactions").then((module) => {
      if (closed || !root.parentElement) return;
      reactions = module.createReactions(root.parentElement);
      if (lastAt >= 0) reactions.update(lastAt, lastLap);
    });

    const stop = subscribe((elapsed) => {
      const lap = elapsed % lapMs;
      const shown = reduced ? Math.floor(lap / 1000) * 1000 : lap;
      const at = shown / lapMs;
      if (at !== lastAt) {
        root.style.setProperty("--at", String(at));
        lastAt = at;
        lastLap = Math.floor(elapsed / lapMs);
        reactions?.update(at, lastLap);
      }
      const text = formatSeconds(shown, !reduced);
      if (text !== lastText) {
        pill.textContent = text;
        lastText = text;
      }
    });

    mounted.add(root);
    const observer = new IntersectionObserver((entries) => {
      const entry = entries.at(-1);
      if (entry?.isIntersecting) visible.add(root);
      else visible.delete(root);
      refreshPause();
    });
    observer.observe(root);
    return () => {
      closed = true;
      stop();
      release();
      reactions?.destroy();
      observer.disconnect();
      mounted.delete(root);
      visible.delete(root);
      refreshPause();
    };
  }, []);

  return (
    <div ref={rootRef} aria-hidden="true" className="pointer-events-none absolute inset-0">
      <span className="at-x inset-y-0 w-(--layout-timeline-playhead-width) -translate-x-1/2 bg-paper" />
      <span
        ref={pillRef}
        className="at-x text-timeline-pill text-trim top-0 flex h-(--layout-timeline-pill-height) w-(--layout-timeline-pill-width) -translate-x-1/2 items-center justify-center rounded-full bg-paper text-ink tabular-nums"
      >
        00:00
      </span>
    </div>
  );
}
