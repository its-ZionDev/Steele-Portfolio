import { stegaClean } from "next-sanity";

import { TicketCycle, type TicketSlide } from "@/components/ticket/TicketCycle";
import { SanityImage } from "@/components/ui/SanityImage";
import { cn } from "@/lib/cn";
import { IMAGE_SIZES } from "@/lib/imageSizes";
import type { HeaderHeroQueryResult } from "@/sanity.types";

type Tickets = NonNullable<HeaderHeroQueryResult["hero"]>["tickets"];

/** The gold ticket band under the hero panel. Hidden when there are no tickets. */
export function TicketSection({ tickets }: { tickets: Tickets | null | undefined }) {
  const slides: TicketSlide[] = (tickets ?? [])
    .filter((ticket) => ticket.heading && ticket.body)
    .slice(0, 4)
    .map((ticket, index) => {
      const image = ticket.media?.image;
      // Only the first ticket shows a blur preview.
      const lean =
        index === 0 || !image?.asset?.metadata
          ? image
          : {
              ...image,
              asset: { ...image.asset, metadata: { ...image.asset.metadata, lqip: null } },
            };
      return {
        key: ticket._key,
        label: stegaClean(ticket.heading ?? ""),
        heading: ticket.heading ?? "",
        body: ticket.body ?? "",
        media: (
          <SanityImage
            image={lean}
            alt={ticket.media?.alt}
            decorative={ticket.media?.decorative}
            ratio="fill"
            sizes={IMAGE_SIZES.ticketMedia}
          />
        ),
      };
    });

  if (slides.length === 0) return null;
  const notched = slides.length > 1;
  return (
    <section aria-label="Tickets" className="bg-paper pb-(--layout-ticket-outer-pad)">
      <div aria-hidden="true" className="h-(--layout-ticket-outer-pad) bg-ink" />
      <div className="ticket-band overflow-x-clip py-(--layout-ticket-band-pad)">
        <span aria-hidden="true" className="ticket-pattern pointer-events-none absolute inset-0" />
        <div className="relative mx-auto w-full max-w-(--layout-container-max) px-(--layout-gutter)">
          <div className="relative isolate">
            <span
              aria-hidden="true"
              className={cn(
                "ticket-behind-teal absolute inset-0 -z-10 rounded-lg bg-accent-2",
                notched && "ticket-notches-phone tablet:ticket-notches-tablet",
              )}
            />
            <span
              aria-hidden="true"
              className={cn(
                "ticket-behind-coral absolute inset-0 -z-10 rounded-lg bg-accent-3",
                notched && "ticket-notches-phone tablet:ticket-notches-tablet",
              )}
            />
            <TicketCycle slides={slides} />
          </div>
        </div>
      </div>
    </section>
  );
}
