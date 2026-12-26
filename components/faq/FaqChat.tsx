"use client";

import { useCallback, useEffect, useRef, useState, type ReactNode } from "react";

import { VoiceNote } from "@/components/faq/VoiceNote";
import { TriangleArrow } from "@/components/ui/TriangleArrow";
import { cn } from "@/lib/cn";
import { cssMs } from "@/lib/cssToken";
import { prefersReducedMotion } from "@/lib/reducedMotion";
import { pad } from "@/lib/timecode";

export type FaqItem = {
  key: string;
  question: string;
  answer: string;
  /** The address of the optional voice note, or null. */
  voiceUrl: string | null;
};

export type FaqChatProps = {
  items: FaqItem[];
  name: string;
  /** The first letter of the name, shown in the avatar when there is no picture. */
  initial: string;
  status: string | null;
  /** The status dot, built on the server from the availability setting. */
  statusDot: ReactNode;
  /** The rendered picture, or null for the coral circle with the initial. */
  avatar: ReactNode;
  prompt: string;
  listLabel: string;
  /** Drawn on the server from components/ui/Icon, because client components do not import it. */
  icons: { reset: ReactNode; seen: ReactNode; asked: ReactNode; play: ReactNode; pause: ReactNode };
};

type Message =
  | { id: string; from: "visitor"; text: string; seen: boolean }
  | { id: string; from: "steele"; text: string; voiceUrl: string | null; time: string };

const nowTime = () => new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });

function Avatar({
  avatar,
  initial,
  className,
}: {
  avatar: ReactNode;
  initial?: string;
  className?: string;
}) {
  return (
    <span
      aria-hidden
      className={cn(
        "relative grid shrink-0 place-items-center overflow-hidden rounded-full bg-accent-3 text-paper",
        className,
      )}
    >
      {avatar ? (
        <span className="absolute inset-0 block">{avatar}</span>
      ) : initial ? (
        <span className="text-faq-initial text-trim">{initial}</span>
      ) : null}
    </span>
  );
}

/** The chat card: chat on the left (above, on tablet and phone), the list of questions on the right (below). Nothing is stored. */
export function FaqChat({
  items,
  name,
  initial,
  status,
  statusDot,
  avatar,
  prompt,
  listLabel,
  icons,
}: FaqChatProps) {
  const [messages, setMessages] = useState<Message[]>([]);
  const [asked, setAsked] = useState<string[]>([]);
  const [typing, setTyping] = useState(0);
  const [activeVoice, setActiveVoice] = useState<string | null>(null);

  const timers = useRef<number[]>([]);
  const logRef = useRef<HTMLDivElement>(null);
  const stripRef = useRef<HTMLOListElement>(null);
  const rowRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const resetRef = useRef<HTMLButtonElement>(null);
  const focusFrom = useRef<number | null>(null);

  const clearTimers = useCallback(() => {
    timers.current.forEach((id) => window.clearTimeout(id));
    timers.current = [];
  }, []);
  useEffect(() => clearTimers, [clearTimers]);

  const later = (fn: () => void, ms: number) => {
    timers.current.push(window.setTimeout(fn, ms));
  };

  const ask = (item: FaqItem, index: number) => {
    if (asked.includes(item.key)) return;
    focusFrom.current = index;
    const reduced = prefersReducedMotion();
    const visitorId = `q-${item.key}`;
    const reply = () =>
      setMessages((list) => [
        ...list,
        {
          id: `a-${item.key}`,
          from: "steele",
          text: item.answer,
          voiceUrl: item.voiceUrl,
          time: nowTime(),
        },
      ]);

    setAsked((list) => [...list, item.key]);
    setMessages((list) => [
      ...list,
      { id: visitorId, from: "visitor", text: item.question, seen: reduced },
    ]);

    if (reduced) {
      reply();
      return;
    }
    const seenAfter = cssMs("--duration-faq-seen");
    const typingFor = cssMs("--duration-faq-typing");
    later(() => {
      setMessages((list) =>
        list.map((m) => (m.id === visitorId && m.from === "visitor" ? { ...m, seen: true } : m)),
      );
      setTyping((n) => n + 1);
    }, seenAfter);
    later(() => {
      setTyping((n) => Math.max(0, n - 1));
      reply();
    }, seenAfter + typingFor);
  };

  const reset = () => {
    clearTimers();
    focusFrom.current = -1;
    setMessages([]);
    setAsked([]);
    setTyping(0);
    setActiveVoice(null);
  };

  // A tapped row becomes disabled, so focus moves to the next open row (or the reset button when none is left)
  useEffect(() => {
    const from = focusFrom.current;
    if (from === null) return;
    focusFrom.current = null;
    const open = (i: number) => !asked.includes(items[i].key);
    let target = -1;
    for (let i = from + 1; i < items.length && target === -1; i++) if (open(i)) target = i;
    for (let i = from - 1; i >= 0 && target === -1; i--) if (open(i)) target = i;
    const row = target >= 0 ? rowRefs.current[target] : null;
    if (row) {
      row.focus({ preventScroll: true });
      // On phones, slide the strip (and only the strip) so the next open question is centered
      const strip = stripRef.current;
      const card = row.parentElement;
      if (strip && card && strip.scrollWidth > strip.clientWidth) {
        strip.scrollTo({
          left: card.offsetLeft - (strip.clientWidth - card.offsetWidth) / 2,
          behavior: prefersReducedMotion() ? "auto" : "smooth",
        });
      }
    } else {
      resetRef.current?.focus();
    }
  }, [asked, items]);

  // Scroll the chat area, never the page, to the newest message
  useEffect(() => {
    const log = logRef.current;
    if (!log) return;
    log.scrollTo({ top: log.scrollHeight, behavior: prefersReducedMotion() ? "auto" : "smooth" });
  }, [messages, typing]);

  const allAsked = asked.length >= items.length;

  return (
    <div className="w-full overflow-hidden rounded-(--layout-faq-card-radius) bg-(--layout-faq-card-bg) text-left desktop:grid desktop:grid-cols-(--layout-faq-cols)">
      {/* Chat */}
      <div className="flex min-w-0 flex-col">
        <div className="flex items-center gap-4 px-(--layout-faq-card-pad) py-4">
          <span className="relative shrink-0">
            <span className="block rounded-full border-(length:--border-width-base) border-paper p-1">
              <Avatar avatar={avatar} initial={initial} className="size-(--layout-faq-avatar)" />
            </span>
            <span className="absolute right-0 bottom-0 rounded-full border-(length:--border-width-thick) border-(color:--layout-faq-card-bg)">
              {statusDot}
            </span>
          </span>
          <div className="min-w-0 flex-1">
            <p className="text-faq-name truncate text-paper">{name}</p>
            {status ? <p className="text-faq-status truncate text-paper/60">{status}</p> : null}
          </div>
          <button
            ref={resetRef}
            type="button"
            onClick={reset}
            disabled={messages.length === 0}
            aria-label="Reset the chat"
            className="focus-ring-paper flex size-(--layout-tap-target) shrink-0 items-center justify-center rounded-full text-paper disabled:opacity-40"
          >
            <span className="flex size-(--layout-faq-reset) items-center justify-center rounded-full border-(length:--border-width-base) border-(color:--layout-faq-pill-line)">
              {icons.reset}
            </span>
          </button>
        </div>

        <div className="relative">
          <span aria-hidden className="dotted-h absolute inset-x-0 top-0" />
          <div
            ref={logRef}
            role="log"
            aria-label={`Chat with ${name}`}
            aria-live="polite"
            aria-relevant="additions"
            tabIndex={0}
            className="focus-ring-paper faq-grid faq-scroll flex h-(--layout-faq-chat-height-phone) flex-col gap-3 overflow-y-auto px-(--layout-faq-card-pad) py-5 tablet:h-(--layout-faq-chat-height)"
          >
            {messages.length > 0 ? (
              <span className="text-faq-label mx-auto rounded-full bg-(--layout-faq-bubble-dark) px-4 py-1 text-paper/60 uppercase">
                Today
              </span>
            ) : null}
            {messages.map((message) =>
              message.from === "visitor" ? (
                <div key={message.id} className="faq-in flex flex-col items-end gap-1">
                  <p className="text-faq-ask max-w-(--layout-faq-bubble-max) rounded-(--layout-faq-bubble-radius) rounded-br-(--layout-faq-bubble-tail) bg-accent-3 px-(--layout-faq-bubble-pad-x) py-(--layout-faq-bubble-pad-y) text-paper">
                    <span className="sr-only">You asked: </span>
                    {message.text}
                  </p>
                  {message.seen ? (
                    <span
                      aria-hidden
                      className="text-faq-seen flex items-center gap-1 text-(color:--layout-faq-teal)"
                    >
                      {icons.seen}
                      Seen
                    </span>
                  ) : null}
                </div>
              ) : (
                <div key={message.id} className="faq-in flex items-end gap-2">
                  <Avatar
                    avatar={avatar}
                    className="size-(--layout-faq-reply-avatar) border-(length:--border-width-base) border-accent-2"
                  />
                  <div className="flex min-w-0 max-w-(--layout-faq-bubble-max) flex-col gap-1">
                    <div
                      className={cn(
                        "flex flex-col gap-3 rounded-(--layout-faq-bubble-radius) rounded-bl-(--layout-faq-bubble-tail) bg-paper px-(--layout-faq-bubble-pad-x) py-(--layout-faq-bubble-pad-y) text-ink",
                        message.voiceUrl && "min-w-(--layout-faq-voice-min)",
                      )}
                    >
                      {message.voiceUrl ? (
                        <VoiceNote
                          id={message.id}
                          src={message.voiceUrl}
                          label={`Voice note from ${name}`}
                          activeId={activeVoice}
                          onActivate={setActiveVoice}
                          icons={icons}
                        />
                      ) : null}
                      <p className="text-faq-reply whitespace-pre-line">
                        <span className="sr-only">{name} replied: </span>
                        {message.text}
                      </p>
                    </div>
                    <span aria-hidden className="text-faq-seen text-paper/60">
                      {message.time}
                    </span>
                  </div>
                </div>
              ),
            )}
            {typing > 0 ? (
              <div aria-hidden className="faq-in flex items-end gap-2">
                <Avatar
                  avatar={avatar}
                  className="size-(--layout-faq-reply-avatar) border-(length:--border-width-base) border-accent-2"
                />
                <span className="flex items-center gap-(--layout-faq-dot-gap) rounded-(--layout-faq-bubble-radius) rounded-bl-(--layout-faq-bubble-tail) bg-(--layout-faq-bubble-dark) px-(--layout-faq-bubble-pad-x) py-(--layout-faq-bubble-pad-y) text-paper">
                  {[0, 1, 2].map((dot) => (
                    <span
                      key={dot}
                      className="faq-dot block size-(--layout-faq-dot) rounded-full bg-current"
                    />
                  ))}
                </span>
              </div>
            ) : null}
          </div>
        </div>

        <div className="relative px-(--layout-faq-card-pad) py-5">
          <span aria-hidden className="dotted-h absolute inset-x-0 top-0" />
          <p className="text-faq-status text-paper/60">
            {allAsked ? "That was every question. Use reset to start again." : prompt}
          </p>
        </div>
      </div>

      {/* Questions: a swipeable strip on phones, a list from tablet width up */}
      <div className="relative min-w-0">
        <span
          aria-hidden
          className="dotted-h absolute inset-x-(--layout-ticket-line-inset) top-0 desktop:hidden"
        />
        <span
          aria-hidden
          className="dotted-v absolute inset-y-(--layout-ticket-line-inset) left-0 hidden desktop:block"
        />

        <div className="faq-scroll flex flex-col desktop:absolute desktop:inset-0 desktop:overflow-y-auto">
          <div className="text-faq-label flex items-center justify-between gap-4 px-(--layout-faq-card-pad) py-5 text-paper/60 uppercase">
            <h3>{listLabel}</h3>
            <span aria-hidden className="tabular-nums">
              {pad(asked.length)} / {pad(items.length)}
            </span>
          </div>

          <div className="relative">
            <ol
              ref={stripRef}
              className="faq-scroll relative flex snap-x snap-mandatory scroll-px-(--layout-faq-card-pad) gap-(--layout-faq-strip-gap) overflow-x-auto px-(--layout-faq-card-pad) pb-5 tablet:snap-none tablet:flex-col tablet:gap-0 tablet:overflow-visible tablet:p-0"
            >
              {items.map((item, index) => {
                const done = asked.includes(item.key);
                return (
                  <li
                    key={item.key}
                    className="relative flex w-(--layout-faq-strip-card) shrink-0 snap-start tablet:block tablet:w-auto tablet:shrink"
                  >
                    <span aria-hidden className="absolute inset-x-0 top-0 hidden tablet:block">
                      <span className="dotted-h absolute inset-x-0 top-0" />
                    </span>
                    <button
                      ref={(node) => {
                        rowRefs.current[index] = node;
                      }}
                      type="button"
                      disabled={done}
                      onClick={() => ask(item, index)}
                      className={cn(
                        "focus-ring-paper flex min-h-(--layout-tap-target) w-full flex-wrap content-start items-center gap-x-4 gap-y-3 rounded-lg border-(length:--border-width-thin) border-(color:--layout-faq-pill-line) p-4 text-left transition-colors duration-(--duration-fast) ease-standard",
                        "tablet:flex-nowrap tablet:content-normal tablet:gap-y-0 tablet:rounded-none tablet:border-0 tablet:px-(--layout-faq-card-pad) tablet:py-5",
                        done ? "text-paper/50" : "text-paper hover:bg-paper/5",
                      )}
                    >
                      <span
                        className={cn(
                          "text-faq-label order-1 shrink-0 tablet:w-8",
                          done ? "text-paper/40" : "text-accent-3",
                        )}
                      >
                        {pad(index + 1)}
                      </span>
                      <span className="text-faq-row order-3 w-full min-w-0 wrap-break-word tablet:order-2 tablet:w-auto tablet:flex-1">
                        {item.question}
                      </span>
                      {done ? (
                        <span className="order-2 ml-auto shrink-0 text-(color:--layout-faq-teal) tablet:order-3 tablet:ml-0">
                          {icons.asked}
                          <span className="sr-only">Asked</span>
                        </span>
                      ) : (
                        <TriangleArrow className="order-2 ml-auto shrink-0 -rotate-90 text-accent-3 tablet:order-3 tablet:ml-0" />
                      )}
                    </button>
                  </li>
                );
              })}
            </ol>
            <span
              aria-hidden
              className="faq-fade-right pointer-events-none absolute inset-y-0 right-0 w-(--layout-faq-fade) tablet:hidden"
            />
          </div>
        </div>

        {/* Ticket-style cutouts where the divider meets the card edge */}
        <span
          aria-hidden
          className="absolute top-0 left-0 size-(--layout-faq-notch) -translate-x-1/2 -translate-y-1/2 rounded-full bg-ink"
        />
        <span
          aria-hidden
          className="absolute top-0 right-0 size-(--layout-faq-notch) translate-x-1/2 -translate-y-1/2 rounded-full bg-ink desktop:top-auto desktop:right-auto desktop:bottom-0 desktop:left-0 desktop:-translate-x-1/2 desktop:translate-y-1/2"
        />
      </div>
    </div>
  );
}
