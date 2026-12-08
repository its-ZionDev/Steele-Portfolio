"use client";

import { useEffect, useId, useRef, useState, type KeyboardEvent, type ReactNode } from "react";

import { cn } from "@/lib/cn";
import { cssNumber } from "@/lib/cssToken";
import { prefersReducedMotion } from "@/lib/reducedMotion";

export type TicketSlide = {
  key: string;
  /** Plain text for screen readers, without Studio's editing marks. */
  label: string;
  heading: string;
  body: string;
  /** The picture or GIF, built on the server. Only mounted for the active ticket and its neighbours. */
  media: ReactNode;
};

export function TicketCycle({ slides }: { slides: TicketSlide[] }) {
  const baseId = useId();
  const root = useRef<HTMLDivElement>(null);
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);
  const [active, setActive] = useState(0);
  const [stopped, setStopped] = useState(false); // the visitor chose a ticket: no more automatic changes
  const [hovered, setHovered] = useState(false);
  const [focused, setFocused] = useState(false);
  const [inView, setInView] = useState(false);
  const count = slides.length;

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
    const el = root.current;
    if (!el || count < 2 || stopped || hovered || focused || !inView) return;
    if (prefersReducedMotion()) return;
    // The length of one ticket is a token, read here so the number lives only in tokens.ts
    const seconds = cssNumber("--layout-ticket-seconds");
    if (!Number.isFinite(seconds)) return;
    const timer = window.setTimeout(() => setActive((i) => (i + 1) % count), seconds * 1000);
    return () => window.clearTimeout(timer);
  }, [active, count, stopped, hovered, focused, inView]);

  function choose(index: number) {
    setActive(index);
    setStopped(true);
  }

  function onKeyDown(event: KeyboardEvent, index: number) {
    let next: number | null = null;
    if (event.key === "ArrowRight" || event.key === "ArrowDown") next = (index + 1) % count;
    if (event.key === "ArrowLeft" || event.key === "ArrowUp") next = (index - 1 + count) % count;
    if (event.key === "Home") next = 0;
    if (event.key === "End") next = count - 1;
    if (next === null) return;
    event.preventDefault();
    choose(next);
    tabs.current[next]?.focus();
  }

  return (
    <div
      ref={root}
      onPointerEnter={(e) => e.pointerType === "mouse" && setHovered(true)}
      onPointerLeave={(e) => e.pointerType === "mouse" && setHovered(false)}
      onFocus={() => setFocused(true)}
      onBlur={() => setFocused(false)}
      className={cn(
        "relative flex flex-col rounded-lg bg-surface tablet:flex-row",
        // The notches are cut out of the card edge where the dotted line meets it. With one ticket there is no number column, so no notches.
        count > 1 && "ticket-notches-phone tablet:ticket-notches-tablet",
      )}
    >
      {/* All tickets share one grid cell, so the card is as tall as the tallest one and never jumps. */}
      <div className="grid grow p-4 pb-8">
        {slides.map((slide, i) => {
          const isActive = i === active;
          const near = isActive || i === (active + 1) % count || i === (active - 1 + count) % count;
          return (
            <div
              key={slide.key}
              id={`${baseId}-panel-${i}`}
              role="tabpanel"
              aria-labelledby={`${baseId}-tab-${i}`}
              inert={!isActive}
              className={cn(
                "col-start-1 row-start-1 flex flex-col items-start justify-end gap-3 text-left motion-safe:transition-opacity duration-(--duration-base)",
                isActive ? "opacity-100" : "opacity-0",
              )}
            >
              <div className="ticket-scallop-mask relative mb-3 aspect-(--layout-ticket-media-ratio-phone) w-full overflow-hidden rounded-t-(--layout-ticket-arch) tablet:aspect-(--layout-ticket-media-ratio)">
                {near ? slide.media : null}
              </div>
              <h2 className="text-lg font-bold text-accent-3">{slide.heading}</h2>
              <p className="text-sm text-ink">{slide.body}</p>
            </div>
          );
        })}
      </div>

      {count > 1 ? (
        <div className="relative h-(--layout-ticket-rail-phone) shrink-0 tablet:h-auto tablet:w-(--layout-ticket-rail)">
          {/* The dotted line: sideways on a phone, down from tablet width */}
          <span
            aria-hidden="true"
            className="dotted-h absolute inset-x-(--layout-ticket-line-inset) top-0 tablet:hidden"
          />
          <span
            aria-hidden="true"
            className="dotted-v absolute inset-y-(--layout-ticket-line-inset) left-0 hidden -translate-x-1/2 tablet:block"
          />

          <div
            role="tablist"
            aria-label="Choose a ticket"
            className="flex size-full items-center justify-center gap-(--layout-ticket-box-gap) tablet:flex-col"
          >
            {slides.map((slide, i) => {
              const isActive = i === active;
              return (
                <button
                  key={slide.key}
                  ref={(node) => {
                    tabs.current[i] = node;
                  }}
                  type="button"
                  role="tab"
                  id={`${baseId}-tab-${i}`}
                  aria-selected={isActive}
                  aria-controls={`${baseId}-panel-${i}`}
                  aria-label={`${i + 1}: ${slide.label}`}
                  tabIndex={isActive ? 0 : -1}
                  onClick={() => choose(i)}
                  onKeyDown={(event) => onKeyDown(event, i)}
                  className={cn(
                    "grid size-(--layout-ticket-box) place-items-center rounded-md border-(length:--layout-panel-line) border-ink text-lg font-bold motion-safe:transition-colors duration-(--duration-fast)",
                    isActive ? "bg-ink text-paper" : "text-ink",
                  )}
                >
                  <span className="text-trim leading-none">{i + 1}</span>
                </button>
              );
            })}
          </div>
        </div>
      ) : null}
    </div>
  );
}
