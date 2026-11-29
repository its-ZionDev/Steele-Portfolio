import { stegaClean } from "next-sanity";

import { FramedImage } from "@/components/ui/FramedImage";
import { ImagePlaceholder } from "@/components/ui/ImagePlaceholder";
import { urlFor } from "@/sanity/lib/image";

/** The shape Sanity returns for an image when the query expands the asset (see the queries in sanity/lib/queries.ts). */
type SanityImageData = {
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
  ratio?: "cover" | "square" | "auto" | "fill";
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
    return whenMissing === "hide" ? null : (
      <ImagePlaceholder ratio={ratio === "fill" ? "fill" : "cover"} className={className} />
    );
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

  // Built here, on the server, so the icon set is not part of the browser bundle (see FramedImage).
  // It matches the two cases FramedImage draws: an image with its own shape, or a frame.
  const fallback =
    ratio === "auto" && dimensions?.width && dimensions?.height ? (
      <ImagePlaceholder className={className} />
    ) : (
      <ImagePlaceholder ratio="fill" />
    );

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
      fallback={fallback}
    />
  );
}
