"use client";

import Image, { type ImageLoaderProps } from "next/image";
import { useState } from "react";

import { cn } from "@/lib/cn";

import { ImagePlaceholder } from "./ImagePlaceholder";

function sanityLoader({ src, width, quality }: ImageLoaderProps): string {
  const url = new URL(src);
  url.searchParams.set("w", String(width));
  url.searchParams.set("q", String(quality ?? 80));
  url.searchParams.set("auto", "format");
  return url.toString();
}

type FramedImageProps = {
  src: string;
  alt: string;
  /** Tiny blur preview shown while the real image loads. */
  blurDataURL?: string;
  /** Focal point from the hotspot, each between 0 and 1. */
  focalPoint?: { x: number; y: number };
  /** "cover" is the fixed 4:3 frame. "auto" keeps the image's own shape (needs width and height). */
  ratio?: "cover" | "auto";
  width?: number;
  height?: number;
  sizes?: string;
  /** Use for the one image at the very top of a page, so it loads first. */
  priority?: boolean;
  className?: string;
};

export function FramedImage({
  src,
  alt,
  blurDataURL,
  focalPoint,
  ratio = "cover",
  width,
  height,
  sizes = "100vw",
  priority,
  className,
}: FramedImageProps) {
  const [failed, setFailed] = useState(false);
  const placeholder = blurDataURL ? "blur" : "empty";

  if (ratio === "auto" && width && height) {
    if (failed) return <ImagePlaceholder className={className} />;
    return (
      <Image
        src={src}
        alt={alt}
        width={width}
        height={height}
        sizes={sizes}
        priority={priority}
        loader={sanityLoader}
        placeholder={placeholder}
        blurDataURL={blurDataURL}
        onError={() => setFailed(true)}
        className={cn("h-auto w-full", className)}
      />
    );
  }

  // Fixed 4:3 frame. The focal point is data from Studio, so it is the one inline style we allow.
  return (
    <div
      className={cn(
        "relative aspect-(--layout-cover-ratio) overflow-hidden bg-surface-alt",
        className,
      )}
    >
      {failed ? (
        <ImagePlaceholder ratio="fill" />
      ) : (
        <Image
          src={src}
          alt={alt}
          fill
          sizes={sizes}
          priority={priority}
          loader={sanityLoader}
          placeholder={placeholder}
          blurDataURL={blurDataURL}
          onError={() => setFailed(true)}
          className="object-cover"
          style={
            focalPoint
              ? { objectPosition: `${focalPoint.x * 100}% ${focalPoint.y * 100}%` }
              : undefined
          }
        />
      )}
    </div>
  );
}
