"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";

import { pad } from "@/lib/timecode";

const WAVE_STROKE = 2;
/** One long, gentle wave across a 320 by 24 box. It is stretched to whatever width it is given. */
const WAVE_PATH =
  "M0 12Q10 0 20 12" + Array.from({ length: 15 }, (_, i) => `T${40 + i * 20} 12`).join("");

const clock = (seconds: number) => `${Math.floor(seconds / 60)}:${pad(Math.floor(seconds % 60))}`;

function Wave({ className }: { className?: string }) {
  return (
    <svg
      aria-hidden
      viewBox="0 0 320 24"
      preserveAspectRatio="none"
      fill="none"
      stroke="currentColor"
      strokeWidth={WAVE_STROKE}
      strokeLinecap="round"
      className={className}
    >
      <path d={WAVE_PATH} vectorEffect="non-scaling-stroke" />
    </svg>
  );
}

export type VoiceNoteProps = {
  id: string;
  src: string;
  /** Spoken name of the whole player, for screen readers. */
  label: string;
  /** The id of the voice note that is allowed to play. Starting another one stops this one. */
  activeId: string | null;
  onActivate: (id: string) => void;
  /** Drawn on the server from components/ui/Icon, because client components do not import it. */
  icons: { play: ReactNode; pause: ReactNode };
};

/** A voice note on a cream reply bubble: play button, a wavy line that fills as it plays, and the time left. */
export function VoiceNote({ id, src, label, activeId, onActivate, icons }: VoiceNoteProps) {
  const audioRef = useRef<HTMLAudioElement>(null);
  const fillRef = useRef<HTMLSpanElement>(null);
  const [playing, setPlaying] = useState(false);
  const [duration, setDuration] = useState(0);
  const [elapsed, setElapsed] = useState(0);
  const [failed, setFailed] = useState(false);

  // Paint the played part of the line on every frame while the note plays
  useEffect(() => {
    if (!playing) return;
    const audio = audioRef.current;
    const fill = fillRef.current;
    if (!audio || !fill) return;
    let frame = 0;
    const paint = () => {
      const share =
        Number.isFinite(audio.duration) && audio.duration > 0
          ? audio.currentTime / audio.duration
          : 0;
      fill.style.setProperty("--faq-voice-progress", `${share * 100}%`);
      setElapsed(Math.floor(audio.currentTime));
      frame = requestAnimationFrame(paint);
    };
    frame = requestAnimationFrame(paint);
    return () => cancelAnimationFrame(frame);
  }, [playing]);

  // Another voice note started: stop this one
  useEffect(() => {
    if (activeId !== id) audioRef.current?.pause();
  }, [activeId, id]);

  // Never keep playing after the note leaves the page (for example after a reset)
  useEffect(() => {
    const audio = audioRef.current;
    return () => audio?.pause();
  }, []);

  const toggle = () => {
    const audio = audioRef.current;
    if (!audio) return;
    if (audio.paused) {
      onActivate(id);
      audio.play().catch((error: unknown) => {
        if (!(error instanceof DOMException && error.name === "AbortError")) setFailed(true);
      });
    } else {
      audio.pause();
    }
  };

  const finish = () => {
    const audio = audioRef.current;
    if (audio) audio.currentTime = 0;
    fillRef.current?.style.setProperty("--faq-voice-progress", "0%");
    setElapsed(0);
    setPlaying(false);
  };

  const retry = () => {
    setFailed(false);
    audioRef.current?.load();
  };

  const shown = playing || elapsed > 0 ? Math.max(0, duration - elapsed) : duration;

  return (
    <div role="group" aria-label={label} className="flex items-center gap-3">
      <audio
        ref={audioRef}
        src={src}
        preload="metadata"
        onLoadedMetadata={(event) => {
          const length = event.currentTarget.duration;
          setDuration(Number.isFinite(length) ? length : 0);
        }}
        onPlay={() => setPlaying(true)}
        onPause={() => setPlaying(false)}
        onEnded={finish}
        onError={() => setFailed(true)}
      />
      {failed ? (
        <>
          <span className="text-faq-seen min-w-0 flex-1 text-ink/70">Voice note unavailable.</span>
          <button
            type="button"
            onClick={retry}
            className="focus-ring text-faq-seen shrink-0 text-ink underline"
          >
            Retry
          </button>
        </>
      ) : (
        <>
          <button
            type="button"
            onClick={toggle}
            aria-label={playing ? "Pause voice note" : "Play voice note"}
            className="focus-ring grid size-(--layout-faq-voice-button) shrink-0 place-items-center rounded-full bg-accent-3 text-paper"
          >
            {playing ? icons.pause : icons.play}
          </button>
          <div className="relative h-(--layout-faq-voice-wave) min-w-0 flex-1">
            <Wave className="absolute inset-0 size-full text-ink/25" />
            <span ref={fillRef} className="faq-voice-fill absolute inset-0 block">
              <Wave className="size-full text-accent-3" />
            </span>
          </div>
          <span aria-hidden className="text-faq-seen shrink-0 text-ink/60 tabular-nums">
            {clock(shown)}
          </span>
        </>
      )}
    </div>
  );
}
