export const pad = (n: number) => String(n).padStart(2, "0");

/** Formats milliseconds as hours:minutes:seconds:frames at the given frame rate. With showFrames off, the frames stay at 00. */
export function formatTimecode(ms: number, fps: number, showFrames = true): string {
  const totalSeconds = Math.floor(ms / 1000);
  const frames = showFrames ? Math.floor(((ms % 1000) / 1000) * fps) : 0;
  const hours = Math.floor(totalSeconds / 3600);
  const minutes = Math.floor((totalSeconds % 3600) / 60);
  const seconds = totalSeconds % 60;
  return `${pad(hours)}:${pad(minutes)}:${pad(seconds)}:${pad(frames)}`;
}

/** Formats milliseconds as seconds:hundredths, for example 03:51. With showFraction off, the hundredths stay at 00. */
export function formatSeconds(ms: number, showFraction = true): string {
  const seconds = Math.floor(ms / 1000) % 100;
  const hundredths = showFraction ? Math.floor((ms % 1000) / 10) : 0;
  return `${pad(seconds)}:${pad(hundredths)}`;
}
