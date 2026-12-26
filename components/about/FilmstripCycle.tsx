"use client";

import {
  useEffect,
  useId,
  useRef,
  useState,
  type CSSProperties,
  type KeyboardEvent,
  type ReactNode,
} from "react";

import { cn } from "@/lib/cn";
import { cssNumber } from "@/lib/cssToken";
import { prefersReducedMotion } from "@/lib/reducedMotion";
import { pad } from "@/lib/timecode";

export type FilmFrame = {
  key: string;
  /** Plain text for screen readers, without Studio's editing marks. */
  label: string;
  title: string;
  description: string | null;
  /** The linked category and the Works filter it opens, when the frame has one. */
  category: string | null;
  href: string | null;
  /** The picture or the drawn placeholder, built on the server. */
  visual: ReactNode;
};

export function FilmstripCycle({ frames }: { frames: FilmFrame[] }) {
  const baseId = useId();
  const root = useRef<HTMLDivElement>(null);
  const scroller = useRef<HTMLDivElement>(null);
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);
  const shown = useRef(0);
  const [active, setActive] = useState(0);
  const [stopped, setStopped] = useState(false); // the visitor chose a frame or touched the strip: no more automatic changes
  const [hovered, setHovered] = useState(false);
  const [focused, setFocused] = useState(false);
  const [inView, setInView] = useState(false);
  const count = frames.length;

  useEffect(() => {
    const el = root.current;
    if (!el) return;
    const observer = new IntersectionObserver((entries) =>
      setInView(entries.at(-1)?.isIntersecting ?? false),
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (count < 2 || stopped || hovered || focused || !inView) return;
    if (prefersReducedMotion()) return;
    // The length of one frame is a token, read here so the number lives only in tokens.ts
    const seconds = cssNumber("--layout-about-film-seconds");
    if (!Number.isFinite(seconds)) return;
    const timer = window.setTimeout(() => setActive((i) => (i + 1) % count), seconds * 1000);
    return () => window.clearTimeout(timer);
  }, [active, count, stopped, hovered, focused, inView]);

  // Scrolls the strip, and only the strip, so the selected frame sits in the middle. The strip is
  // position: relative, which makes it the offsetParent that tab.offsetLeft is measured from.
  useEffect(() => {
    if (shown.current === active) return;
    shown.current = active;
    const strip = scroller.current;
    const tab = tabs.current[active];
    if (!strip || !tab) return;
    const reduced = prefersReducedMotion();
    strip.scrollTo({
      left: tab.offsetLeft - (strip.clientWidth - tab.offsetWidth) / 2,
      behavior: reduced ? "auto" : "smooth",
    });
  }, [active]);

  function choose(index: number) {
    setActive(index);
    setStopped(true);
  }

  // Only Left and Right belong to a sideways strip. Up and Down keep scrolling the page.
  function onKeyDown(event: KeyboardEvent, index: number) {
    let next: number | null = null;
    if (event.key === "ArrowRight") next = (index + 1) % count;
    if (event.key === "ArrowLeft") next = (index - 1 + count) % count;
    if (event.key === "Home") next = 0;
    if (event.key === "End") next = count - 1;
    if (next === null) return;
    event.preventDefault();
    choose(next);
    tabs.current[next]?.focus({ preventScroll: true });
  }

  return (
    <div
      ref={root}
      onPointerEnter={(e) => e.pointerType === "mouse" && setHovered(true)}
      onPointerLeave={(e) => e.pointerType === "mouse" && setHovered(false)}
      onPointerDown={(e) => e.pointerType !== "mouse" && setStopped(true)}
      onFocus={() => setFocused(true)}
      onBlur={() => setFocused(false)}
      className="flex flex-col gap-4"
    >
      <div className="overflow-hidden rounded-bar bg-ink py-3">
        <div
          ref={scroller}
          className="film-fade no-scrollbar relative snap-x snap-proximity overflow-x-auto overscroll-x-contain"
        >
          <div className="flex w-max min-w-full flex-col gap-3">
            <div aria-hidden className="sprocket-row mx-(--layout-about-film-edge)" />
            <div
              role="tablist"
              aria-label="Choose a frame"
              className="flex gap-3 self-center px-(--layout-about-film-edge)"
            >
              {frames.map((frame, i) => {
                const isActive = i === active;
                return (
                  <button
                    key={frame.key}
                    ref={(node) => {
                      tabs.current[i] = node;
                    }}
                    type="button"
                    role="tab"
                    id={`${baseId}-tab-${i}`}
                    aria-selected={isActive}
                    aria-controls={`${baseId}-panel-${i}`}
                    aria-label={frame.label ? `${i + 1}: ${frame.label}` : `Frame ${i + 1}`}
                    tabIndex={isActive ? 0 : -1}
                    onClick={() => choose(i)}
                    onKeyDown={(event) => onKeyDown(event, i)}
                    className={cn(
                      "w-(--layout-about-frame) shrink-0 snap-center rounded-md border-(length:--border-width-thick) p-1 focus-ring-paper motion-safe:transition-colors duration-(--duration-fast)",
                      isActive ? "border-accent-1" : "border-transparent",
                    )}
                  >
                    <span className="relative block aspect-(--layout-about-frame-ratio) w-full overflow-hidden rounded-sm bg-ink-soft">
                      {frame.visual}
                      <span
                        aria-hidden
                        className="pointer-events-none absolute inset-0 rounded-sm border-(length:--layout-panel-line) border-paper/15"
                      />
                    </span>
                  </button>
                );
              })}
            </div>
            <div aria-hidden className="sprocket-row mx-(--layout-about-film-edge)" />
          </div>
        </div>
      </div>

      {count > 1 ? (
        <div aria-hidden className="relative flex h-(--layout-panel-tab-line) items-center">
          <span className="h-(--layout-panel-line) w-full bg-border" />
          <span
            className="progress-fill absolute top-0 left-0 bg-ink"
            style={{ "--at": (active + 1) / count } as CSSProperties}
          />
        </div>
      ) : null}

      {/* All titles share one grid cell, so the area is as tall as the tallest one and never jumps. */}
      <div className="grid">
        {frames.map((frame, i) => {
          const isActive = i === active;
          return (
            <div
              key={frame.key}
              id={`${baseId}-panel-${i}`}
              role="tabpanel"
              aria-labelledby={`${baseId}-tab-${i}`}
              inert={!isActive}
              className={cn(
                "col-start-1 row-start-1 flex flex-col gap-1 tablet:flex-row tablet:items-baseline tablet:gap-6 motion-safe:transition-opacity duration-(--duration-base)",
                isActive ? "opacity-100" : "opacity-0",
              )}
            >
              {count > 1 ? (
                <p
                  aria-hidden
                  className="text-about-counter shrink-0 tabular-nums tablet:w-(--layout-about-counter)"
                >
                  {pad(i + 1)} / {pad(count)}
                </p>
              ) : null}
              <div className="min-w-0">
                <h3 className="text-lg font-bold wrap-break-word text-accent-3">{frame.title}</h3>
                {frame.description ? (
                  <p className="text-sm wrap-break-word">{frame.description}</p>
                ) : null}
                {frame.href ? (
                  <a href={frame.href} className="focus-ring text-sm font-bold underline">
                    See {frame.category} work
                  </a>
                ) : null}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
