import type { ReactNode } from "react";

import { cn } from "@/lib/cn";

type SectionProps = {
  /** Anchor for links such as #works. */
  id?: string;
  /** The id of the heading that names this section, for screen readers. */
  labelledBy?: string;
  /** Applied to the full-width band, for example a background color. */
  className?: string;
  children: ReactNode;
};

/** A full-width band of the page with a centered, padded content column. All sizes come from tokens. */
export function Section({ id, labelledBy, className, children }: SectionProps) {
  return (
    <section
      id={id}
      aria-labelledby={labelledBy}
      className={cn("py-(--layout-section-padding-y)", className)}
    >
      <div className="mx-auto w-full max-w-(--layout-container-max) px-(--layout-gutter)">
        {children}
      </div>
    </section>
  );
}
