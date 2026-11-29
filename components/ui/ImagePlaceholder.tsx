import { Icon } from "@/components/ui/Icon";
import { cn } from "@/lib/cn";

type ImagePlaceholderProps = {
  /** "cover" gives it the 4:3 shape. "fill" makes it stretch to whatever frame contains it. */
  ratio?: "cover" | "fill";
  label?: string;
  className?: string;
};

/** Shown in place of an image that is missing or failed to load. Drawn in palette colors only. */
export function ImagePlaceholder({
  ratio = "cover",
  label = "Image unavailable",
  className,
}: ImagePlaceholderProps) {
  return (
    <div
      role="img"
      aria-label={label}
      className={cn(
        "flex w-full items-center justify-center border-(length:--border-width-base) border-dashed border-border bg-surface-alt text-text-muted",
        ratio === "cover" ? "aspect-(--layout-cover-ratio)" : "absolute inset-0",
        className,
      )}
    >
      <Icon name="image" size="lg" />
    </div>
  );
}
