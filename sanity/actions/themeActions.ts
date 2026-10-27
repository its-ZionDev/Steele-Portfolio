import { useState } from "react";
import {
  useDocumentOperation,
  type DocumentActionComponent,
  type DocumentActionProps,
} from "sanity";

import { DEFAULT_PALETTE, PALETTE, type Palette } from "../lib/palette";

type Slot = "preset1" | "preset2";
type Doc = Record<string, unknown> & { presets?: Array<Record<string, unknown>> };

const currentDoc = (props: DocumentActionProps): Doc =>
  ((props.draft ?? props.published) as Doc | null) ?? {};

const presetOf = (doc: Doc, slot: Slot) => doc.presets?.find((p) => p._key === slot);

const presetName = (doc: Doc, slot: Slot) =>
  (presetOf(doc, slot)?.name as string | undefined) ??
  (slot === "preset1" ? "Preset 1" : "Preset 2");

/** The nine colors of a palette-shaped object, or null if any is missing. */
function readPalette(source: Record<string, unknown> | undefined): Palette | null {
  if (!source) return null;
  const colors = {} as Palette;
  for (const { field } of PALETTE) {
    const value = source[field];
    if (typeof value !== "string") return null;
    colors[field] = value;
  }
  return colors;
}

/** Copies the default palette (from code) into the nine fields. This is the one-click reset. */
export const ResetToDefaultAction: DocumentActionComponent = (props) => {
  const { patch } = useDocumentOperation(props.id, props.type);
  return {
    label: "Reset to default palette",
    tone: "caution",
    disabled: Boolean(patch.disabled),
    onHandle: () => {
      patch.execute([{ set: DEFAULT_PALETTE }]);
      props.onComplete();
    },
  };
};

function createUsePresetAction(slot: Slot): DocumentActionComponent {
  const Action: DocumentActionComponent = (props) => {
    const { patch } = useDocumentOperation(props.id, props.type);
    const doc = currentDoc(props);
    const colors = readPalette(presetOf(doc, slot));
    return {
      label: `Use "${presetName(doc, slot)}" palette`,
      disabled: Boolean(patch.disabled) || !colors,
      onHandle: () => {
        if (colors) patch.execute([{ set: colors }]);
        props.onComplete();
      },
    };
  };
  return Action;
}

function createSavePresetAction(slot: Slot): DocumentActionComponent {
  const Action: DocumentActionComponent = (props) => {
    const { patch } = useDocumentOperation(props.id, props.type);
    const [confirming, setConfirming] = useState(false);
    const doc = currentDoc(props);
    const name = presetName(doc, slot);

    return {
      label: `Save current colors into "${name}"`,
      disabled: Boolean(patch.disabled),
      onHandle: () => setConfirming(true),
      dialog: confirming && {
        type: "confirm",
        tone: "caution",
        message: `This replaces the colors saved in "${name}" with the colors currently in use.`,
        onCancel: () => {
          setConfirming(false);
          props.onComplete();
        },
        onConfirm: () => {
          const colors = readPalette(doc);
          if (colors) {
            const set = Object.fromEntries(
              PALETTE.map(({ field }) => [`presets[_key=="${slot}"].${field}`, colors[field]]),
            );
            patch.execute([{ set }]);
          }
          setConfirming(false);
          props.onComplete();
        },
      },
    };
  };
  return Action;
}

export const themeActions: DocumentActionComponent[] = [
  ResetToDefaultAction,
  createUsePresetAction("preset1"),
  createUsePresetAction("preset2"),
  createSavePresetAction("preset1"),
  createSavePresetAction("preset2"),
];
