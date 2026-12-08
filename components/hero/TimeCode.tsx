"use client";

import { useEffect, useRef } from "react";

import { cssNumber } from "@/lib/cssToken";
import { subscribe } from "@/lib/heroClock";
import { prefersReducedMotion } from "@/lib/reducedMotion";
import { formatTimecode } from "@/lib/timecode";

export function Timecode({ className }: { className?: string }) {
  const ref = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const node = ref.current;
    if (!node) return;

    const reduced = prefersReducedMotion();
    // Frames per second come from the CSS variable tokens.css generates (see lib/cssToken)
    const fps = cssNumber("--layout-timecode-fps");
    let last = "";

    return subscribe((elapsed) => {
      const text = formatTimecode(elapsed, fps, !reduced);
      if (text !== last) {
        node.textContent = text;
        last = text;
      }
    });
  }, []);

  return (
    <span ref={ref} aria-hidden="true" className={className}>
      00:00:00:00
    </span>
  );
}
