import { cn } from "@/lib/cn";

/** The small triangle used for the education arrows and the FAQ rows. Points down. Rotate it with a class. */
export function TriangleArrow({ className }: { className?: string }) {
  return (
    <svg aria-hidden viewBox="0 0 12 10" className={cn("w-3 fill-current", className)}>
      <path d="M0 0H12L6 10Z" />
    </svg>
  );
}
