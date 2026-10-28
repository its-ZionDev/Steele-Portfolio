import { stegaClean } from "next-sanity";

import { urlFor } from "@/sanity/lib/image";

import { FramedImage } from "./FramedImage";
import { ImagePlaceholder } from "./ImagePlaceholder";

/** The shape Sanity returns for an image when the query expands the asset (see the query note below). */
export type SanityImageData = {
  asset?: {
    _id?: string | null;
    metadata?: {
      lqip?: string | null;
      dimensions?: { width?: number | null; height?: number | null } | null;
    } | null;
  } | null;
  hotspot?: { x?: number | null; y?: number | null } | null;
  crop?: unknown;
} | null;

type SanityImageProps = {
  image: SanityImageData | undefined;
  alt?: string | null;
  /** True for pure decoration, which gets empty alt text. */
  decorative?: boolean | null;
  ratio?: "cover" | "auto";
  sizes?: string;
  priority?: boolean;
  /** What to do when there is no image: show the placeholder, or render nothing. */
  whenMissing?: "placeholder" | "hide";
  className?: string;
};

export function SanityImage({
  image,
  alt,
  decorative,
  ratio = "cover",
  sizes,
  priority,
  whenMissing = "placeholder",
  className,
}: SanityImageProps) {
  const assetId = image?.asset?._id ? stegaClean(image.asset._id) : null;

  if (!image || !assetId) {
    return whenMissing === "hide" ? null : <ImagePlaceholder className={className} />;
  }

  // urlFor applies the crop rectangle from Studio. Hotspot becomes the focal point in the frame.
  const cleaned = { ...image, asset: { ...image.asset, _id: assetId } };
  const src = urlFor(cleaned as Parameters<typeof urlFor>[0]).url();

  const lqip = image.asset?.metadata?.lqip ? stegaClean(image.asset.metadata.lqip) : undefined;
  const dimensions = image.asset?.metadata?.dimensions;
  const focalPoint =
    typeof image.hotspot?.x === "number" && typeof image.hotspot?.y === "number"
      ? { x: image.hotspot.x, y: image.hotspot.y }
      : undefined;

  return (
    <FramedImage
      src={src}
      alt={decorative ? "" : stegaClean(alt ?? "")}
      blurDataURL={lqip}
      focalPoint={focalPoint}
      ratio={ratio}
      width={dimensions?.width ?? undefined}
      height={dimensions?.height ?? undefined}
      sizes={sizes}
      priority={priority}
      className={className}
    />
  );
}
