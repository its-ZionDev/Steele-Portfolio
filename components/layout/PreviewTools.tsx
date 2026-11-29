"use client";

import dynamic from "next/dynamic";

// Loaded only when an editor is previewing, so visitors never download this code.
const VisualEditing = dynamic(
  () => import("next-sanity/visual-editing").then((m) => m.VisualEditing),
  { ssr: false },
);
const PreviewBanner = dynamic(
  () => import("@/components/layout/PreviewBanner").then((m) => m.PreviewBanner),
  { ssr: false },
);

/** The editor-only tools: click-to-edit overlays and the preview banner. Render it only while Draft Mode is on. */
export function PreviewTools() {
  return (
    <>
      <VisualEditing />
      <PreviewBanner />
    </>
  );
}
