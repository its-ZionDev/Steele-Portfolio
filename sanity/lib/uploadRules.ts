import type { CustomValidator } from "sanity";

import { apiVersion } from "../env";

const MB = 1024 * 1024;

type Context = Parameters<CustomValidator>[1];
type AssetInfo = { size?: number; mimeType?: string } | null;

export const IMAGE = {
  warn: 5,
  block: 15,
  fix: "Resize it to about 2400 px wide and export it as JPEG or WebP at quality 80.",
};
export const AUDIO = {
  warn: 10,
  block: 25,
  fix: "Export music at 192 kbps MP3, or speech at 128 kbps.",
};
export const CV = {
  warn: 5,
  fix: "Export the PDF again with image compression turned on.",
};

async function readAsset(value: unknown, context: Context): Promise<AssetInfo> {
  const ref = (value as { asset?: { _ref?: string } } | undefined)?.asset?._ref;
  if (!ref) return null;
  return context
    .getClient({ apiVersion })
    .fetch<AssetInfo>("*[_id == $ref][0]{size, mimeType}", { ref });
}

const toMb = (bytes: number) => `${(bytes / MB).toFixed(1)} MB`;

/** Use with .error(): blocks publishing when the file is bigger than `mb`. */
export function blockOver(mb: number, fix: string): CustomValidator {
  return async (value, context) => {
    const asset = await readAsset(value, context);
    if (asset?.size && asset.size > mb * MB) {
      return `This file is ${toMb(asset.size)}, over the ${mb} MB maximum. ${fix}`;
    }
    return true;
  };
}

/** Use with .warning(): shows a warning when the file is bigger than `mb`. */
export function warnOver(mb: number, fix: string): CustomValidator {
  return async (value, context) => {
    const asset = await readAsset(value, context);
    if (asset?.size && asset.size > mb * MB) {
      return `This file is ${toMb(asset.size)}. Files over ${mb} MB slow the site down. ${fix}`;
    }
    return true;
  };
}

/** Use with .error(): the file must be a PDF. */
export function onlyPdf(): CustomValidator {
  return async (value, context) => {
    const asset = await readAsset(value, context);
    if (asset?.mimeType && asset.mimeType !== "application/pdf") {
      return "This must be a PDF file.";
    }
    return true;
  };
}
