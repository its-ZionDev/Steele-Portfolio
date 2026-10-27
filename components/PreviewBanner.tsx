"use client";

import { useIsPresentationTool } from "next-sanity/hooks";

/** Shown to the editor whenever Draft Mode is on, so it is clear this is unpublished content. */
export function PreviewBanner() {
  const insideStudio = useIsPresentationTool();

  // Inside the Studio's own preview pane it is already obvious, and the Studio controls the mode.
  if (insideStudio) return null;

  return (
    <div
      role="status"
      className="fixed bottom-4 left-4 z-(--z-overlay) flex items-center gap-3 rounded-full bg-ink px-5 py-2 text-sm font-bold text-paper shadow-hard-sm"
    >
      <span>Preview mode: you are seeing unpublished content</span>
      <a
        href="/api/draft-mode/disable"
        className="rounded-full bg-accent-1 px-3 py-1 text-on-accent-1 hover:bg-accent-1-hover"
      >
        Exit preview
      </a>
    </div>
  );
}
