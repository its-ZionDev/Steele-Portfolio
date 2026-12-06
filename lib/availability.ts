import type { AvailabilityStatus } from "@/components/ui/AvailabilityBadge";

type AvailabilitySettings = {
  availabilityStatus?: string | null;
  availableText?: string | null;
  busyText?: string | null;
  bookedText?: string | null;
};

/** The status from siteSettings. Anything unknown counts as available. */
export function availabilityStatusFor(
  settings: AvailabilitySettings | null | undefined,
): AvailabilityStatus {
  if (settings?.availabilityStatus === "booked") return "booked";
  if (settings?.availabilityStatus === "busy") return "busy";
  return "available";
}

/** Picks the badge status and its matching text from siteSettings. Returns null when there is no text to show. */
export function availabilityFor(
  settings: AvailabilitySettings | null | undefined,
): { status: AvailabilityStatus; text: string } | null {
  if (!settings) return null;

  const status = availabilityStatusFor(settings);
  const text =
    status === "booked"
      ? settings.bookedText
      : status === "busy"
        ? settings.busyText
        : settings.availableText;

  return text ? { status, text } : null;
}
