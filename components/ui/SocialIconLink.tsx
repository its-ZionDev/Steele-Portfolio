import { Icon, platformIconName } from "@/components/ui/Icon";
import { cn } from "@/lib/cn";

const NAME: Record<string, string> = {
  youtube: "YouTube",
  instagram: "Instagram",
  x: "X",
  tiktok: "TikTok",
  discord: "Discord",
};

const SIZE = {
  md: "size-(--layout-social-button-size) border-ink focus-ring",
  sm: "size-(--layout-social-button-size-sm) border-paper focus-ring-paper",
} as const;

type SocialIconLinkProps = {
  /** The platform value stored in Sanity. Unknown values show the generic link icon. */
  platform?: string | null;
  url: string;
  /** md for the tablet and desktop header, sm for the mobile status bar. */
  size?: keyof typeof SIZE;
  className?: string;
};

/** A round icon button that links to a social profile. Used in the header and, later, the footer. */
export function SocialIconLink({ platform, url, size = "md", className }: SocialIconLinkProps) {
  const label = NAME[platform ?? ""] ?? "Link";

  return (
    <a
      href={url}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`${label} (opens in a new tab)`}
      className={cn(
        "relative inline-flex shrink-0 items-center justify-center rounded-full before:absolute before:-inset-1",
        SIZE[size],
        "border-(length:--border-width-base) bg-accent-3 text-paper",
        className,
      )}
    >
      <Icon name={platformIconName(platform)} size="sm" />
    </a>
  );
}
